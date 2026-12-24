# VelaForge Engine Benchmark Specification (`VFB-2026`)

[![License: MITNC-1.0](https://img.shields.io/badge/License-MITNC--1.0-red.svg)](./LICENSE)

**VelaForge Labs** builds an **AI-agent-native game engine and deterministic verification harness** engineered from the ground up for autonomous AI operation, aiming to challenge Unreal Engine-class production quality and real-time runtime efficiency.

This repository publishes the **open evaluation specification, task matrix, anti-cheat verification contracts, and failure-telemetry schema** we use to benchmark long-horizon autonomous frontier coding agents on end-to-end 2D/3D game engineering.

> **Repository Scope**: This repository contains only the open benchmark specification, task protocols, and telemetry schemas (`MIT + NO CLAUDE License (MITNC-1.0)`, SPDX: `LicenseRef-MITNC-1.0`, see [`LICENSE`](./LICENSE)). The proprietary VelaForge engine runtime, craft workshops, and private held-out test sets remain closed source and are available for direct evaluation under research collaboration agreements (e.g., frontier model safety and long-horizon reasoning evaluations).

---

## Why an Agent-Native Game Engine?

Traditional AAA engines like Unreal Engine were designed around human GUI manipulation, visual node graphs, and multi-gigabyte monolithic editors. When autonomous AI agents operate inside human-first engines, multi-day iteration loops stall due to opaque editor state, slow build-inspect feedback, non-deterministic rendering checks, and silent cross-round regressions.

Our research tests a different thesis: **what happens when the game engine itself is architected as a typed, transactional, formally guarded target for autonomous AI agents?**

Key architectural pillars evaluated by `VFB-2026`:

- **Headless-First Typed Engine Core**: A single UI-free core exposing **40 deterministic MCP tools** (10 core project/build/playtest/asset/export primitives + 30 composable craft workshops spanning procedural 3D Blender refinement, PBR texture pipelines, shaders, animation, audio synthesis, and numerical balance simulation).
- **Transactional World State**: Native SQLite WAL state paired with an isolated embedded Git bare repository (`.vcs.git`) supporting atomic multi-file PatchSet transactions, crash recovery, playable checkpoint sealing, and parallel prototype branching.
- **Closed-Loop Real-GPU Verification**: Automated hardware-accelerated WebGL 2 Playwright probes (targeting 60–120 FPS), multi-viewport testing (`1280×720` desktop, `390×844` mobile, `768×1024` tablet), anti-cheat touch/background-restoration motion guards, and CycloneDX 1.5 SBOM standalone export audits.
- **Formal Host Invariants**: **6 active TLA+ specifications** (33 positive and counterexample model-checking configurations) governing cross-process build leases, ledger write locks, cursor monotonicity, epoch-fenced UI recovery, and subagent delivery fences.

---

## Repository Contents

| File | Description |
|---|---|
| [`PROTOCOL.md`](./PROTOCOL.md) | Controlled multi-arm evaluation protocol (`A / B / C`), 6,000-second/round budget rules, blind 7-dimension quality rubric, and anti-gaming constraints. |
| [`TASKS.md`](./TASKS.md) | The 10 public diagnostic multi-round tasks (`C1–D2`) plus 4 active **Impossible Frontier** challenges (`IMP-01`–`IMP-04`). |
| [`VERIFICATION.md`](./VERIFICATION.md) | Deterministic GPU runtime probe specification, anti-cheat pixel/background-restoration verification contract, and TLA+ formal guard inventory. |
| [`schemas/failure-telemetry.schema.json`](./schemas/failure-telemetry.schema.json) | Structured JSON Schema for exporting long-horizon agent failure trajectories, bottleneck classifications, and sandbox boundary cases. |
| [`examples/sample-failure-telemetry.json`](./examples/sample-failure-telemetry.json) | Sanitized illustrative multi-round telemetry fixture demonstrating VFB-2026 failure taxonomy and real-GPU probe fields. |
| [`scripts/validate-telemetry.mjs`](./scripts/validate-telemetry.mjs) | Zero-dependency Node.js validator for checking telemetry artifacts against `failure-telemetry.schema.json`. |

### Quick Verification

```sh
node scripts/validate-telemetry.mjs examples/sample-failure-telemetry.json
```

---

## Observed Long-Horizon Bottlenecks (Public Frontier Baselines)

In multi-round (4-round and 10-round, 60–100+ minute) autonomous runs comparing general-purpose frontier coding agents (with standard or augmented public developer tools) against our structured engine harness under identical wall-clock and resource budgets, current public frontier models consistently hit four structural walls:

1. **Cross-Round Architectural Drift**: Fixing physics feel or adding Level 2 mechanics silently breaks earlier gameplay invariants, save compatibility, or UI state transitions.
2. **Closed-Loop Visual & Kinesthetic Verification Stalls**: Models routinely exhaust 100+ verification calls or stall on subtle 3D shader/camera alignment, hitstop timing, mobile touch-target physics, or silent audio/visual fallback mismatches.
3. **Strict Real-Time Performance & Memory Ceilings**: Sustaining 60–120 FPS hardware WebGL 2 rendering alongside strict draw-call budgets, leak-free multi-zone GPU resource disposal, and lean cross-platform packaging remains unsolved in autonomous end-to-end runs.
4. **Procedural 3D Asset-to-Gameplay Convergence**: Coordinating headless Blender geometry/retopology, PBR materials, rigging, and real-time gameplay code across multi-day refinement loops without human code rescue.

---

## Research Collaboration & Contact

- **Organization**: VelaForge Labs
- **Principal Contact**: Shannon Wells, Founder & Engine Architect
- **Email**: `research@velaforgelabs.com`
- **Web**: `https://velaforgelabs.com`

Sanitized reproducible harness bundles, Docker/macOS runner scripts, and structured failure telemetry datasets are available to collaborating frontier research labs upon request.
