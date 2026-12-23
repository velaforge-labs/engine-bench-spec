#!/usr/bin/env node
/**
 * Zero-dependency validator for VFB-2026 failure telemetry artifacts
 * against schemas/failure-telemetry.schema.json.
 *
 * Usage:
 *   node scripts/validate-telemetry.mjs examples/sample-failure-telemetry.json
 */

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const schemaPath = path.resolve(__dirname, "../schemas/failure-telemetry.schema.json");
const targetArg = process.argv[2] || path.resolve(__dirname, "../examples/sample-failure-telemetry.json");

function validateAgainstSchema(value, schema, loc = "$", errors = []) {
  if (schema.const !== undefined && value !== schema.const) {
    errors.push(`${loc}: expected constant ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
    return errors;
  }

  if (schema.enum && !schema.enum.includes(value)) {
    errors.push(`${loc}: value ${JSON.stringify(value)} not in enum [${schema.enum.join(", ")}]`);
    return errors;
  }

  if (schema.type) {
    const actualType = Array.isArray(value) ? "array" : value === null ? "null" : typeof value;
    if (schema.type === "integer") {
      if (typeof value !== "number" || !Number.isInteger(value)) {
        errors.push(`${loc}: expected integer, got ${JSON.stringify(value)}`);
        return errors;
      }
    } else if (actualType !== schema.type) {
      errors.push(`${loc}: expected ${schema.type}, got ${actualType}`);
      return errors;
    }
  }

  if (typeof value === "string") {
    if (schema.pattern && !new RegExp(schema.pattern).test(value)) {
      errors.push(`${loc}: string ${JSON.stringify(value)} failed pattern ${schema.pattern}`);
    }
    if (schema.maxLength !== undefined && value.length > schema.maxLength) {
      errors.push(`${loc}: length ${value.length} exceeds maxLength ${schema.maxLength}`);
    }
  }

  if (typeof value === "number" && schema.minimum !== undefined && value < schema.minimum) {
    errors.push(`${loc}: value ${value} is below minimum ${schema.minimum}`);
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${loc}: array length ${value.length} is below minItems ${schema.minItems}`);
    }
    if (schema.items) {
      value.forEach((item, idx) => validateAgainstSchema(item, schema.items, `${loc}[${idx}]`, errors));
    }
  }

  if (value && typeof value === "object" && !Array.isArray(value)) {
    const props = schema.properties || {};
    for (const req of schema.required || []) {
      if (!(req in value)) {
        errors.push(`${loc}: missing required property "${req}"`);
      }
    }
    for (const [key, propVal] of Object.entries(value)) {
      if (props[key]) {
        validateAgainstSchema(propVal, props[key], `${loc}.${key}`, errors);
      } else if (schema.additionalProperties === false) {
        errors.push(`${loc}: unexpected property "${key}"`);
      }
    }
  }

  return errors;
}

const schema = JSON.parse(fs.readFileSync(schemaPath, "utf8"));
const payload = JSON.parse(fs.readFileSync(path.resolve(targetArg), "utf8"));
const errors = validateAgainstSchema(payload, schema);

if (errors.length > 0) {
  console.error(`FAIL: ${targetArg} has ${errors.length} schema violation(s):`);
  for (const err of errors) console.error(`  - ${err}`);
  process.exit(1);
}

const totalVerifierCalls = payload.rounds.reduce((sum, r) => sum + r.verifier_calls, 0);
const totalRollbacks = payload.rounds.reduce((sum, r) => sum + r.rollback_count, 0);
console.log(
  JSON.stringify(
    {
      status: "PASS",
      file: path.relative(path.resolve(__dirname, ".."), path.resolve(targetArg)),
      task_id: payload.task_id,
      arm: payload.arm,
      rounds: payload.rounds.length,
      total_verifier_calls: totalVerifierCalls,
      total_rollbacks: totalRollbacks,
      median_fps: payload.runtime_probe.median_fps,
      webgl_backend: payload.runtime_probe.webgl_backend,
      outcome: payload.outcome
    },
    null,
    2
  )
);
