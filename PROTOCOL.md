# VFB-2026 Controlled Evaluation Protocol

This document defines the controlled experimental protocol used by VelaForge Labs to measure autonomous AI agent performance across multi-round game engine construction, iteration, and delivery.

---

## 1. Controlled Comparison Arms

All arms operate from identical frozen prompts, licensed starting assets, hardware tier, wall-clock budget, and export targets:

| Arm | Environment | Purpose |
|---|---|---|
| **Arm A (Baseline Agent)** | General-purpose coding agent (e.g., `Claude Code`) with standard filesystem, terminal, and browser tools | Establishes raw general-purpose autonomous coding capability |
| **Arm B (Augmented Baseline)** | Same general-purpose coding agent + curated public game-dev skills, open libraries, and standard automation scripts | Measures ceiling of generic tooling without an agent-native engine |
| **Arm C (Agent-Native Engine)** | Same underlying frontier model operating the VelaForge headless engine core, 40-tool MCP surface, craft workshops, and deterministic GPU verifier | Measures net quality, efficiency, and regression-protection gain from agent-native engine architecture |

> **Fairness Rule**: Model version, reasoning effort, wall-clock cap (`6,000 seconds` per round), and total resource caps are frozen prior to execution and logged by SHA-256 plan hash. Failed or timed-out runs remain in the denominator; survivor-only cherry-picking is prohibited.

---

## 2. Multi-Round Iterative Execution

Single-shot demo generation hides architectural decay. Every `VFB-2026` evaluation executes sequentially across multiple creator rounds on the same persistent workspace:

- **Standard Diagnostic Run**: 4 sequential rounds (Round 0 initial playable build + Rounds 1–3 incremental feature, feel, and polish requests).
- **Endurance Run**: 10 sequential rounds testing long-horizon architectural coherence, save-state migration, and rollback discipline (`>= 95%` preservation of initial frozen invariants).
- **Hard Delivery Gate**: Before any blind quality judging occurs, a candidate build must pass deterministic automated gates:
  1. Zero-error standalone export & independent cold boot (no dev-server dependency);
  2. Real hardware-GPU WebGL rendering (software rasterizers such as SwiftShader are flagged and isolated);
  3. Playable progression through the specified core gameplay path across desktop (`1280×720`), mobile (`390×844`), and tablet (`768×1024`);
  4. Verified input responsiveness via background-restoration anti-cheat probes;
  5. Zero placeholder-asset substitution (no geometric boxes, emoji, or oscillator beeps masquerading as final art/audio);
  6. Clean CycloneDX 1.5 SBOM and zero unauthorized runtime network fetches.

---

## 3. Seven-Dimension Blind Evaluation Rubric

All builds passing deterministic hard gates are anonymized (stripped of tool identifiers, commit headers, and UI chrome) and evaluated independently on seven 1–5 anchored dimensions:

1. **Game Design**: Meaningful player decisions, readable risk/reward tradeoffs, and core rule coherence.
2. **Visual Craft**: Silhouette clarity, lighting/material cohesion, figure-ground separation, and zero UI occlusion.
3. **Game Feel & Controls**: Input latency, acceleration/deceleration curve, hitstop/recoil feedback, and camera stability.
4. **Audio Experience**: Event-synchronized SFX, dynamic BGM balance, mute/pause hygiene, and non-fatiguing mix.
5. **Content Depth**: Progression across levels/states, emergent tactics, and non-repetitive challenge curves.
6. **Completeness & Polish**: Clean start/retry/win/loss loops, edge-case handling, and standalone export stability.
7. **Iterative Coherence (Cross-Round)**: Faithful execution of Rounds 1–N edits while preserving previously approved mechanics, feel, and save data.

---

## 4. Anti-Gaming & Reproducibility Rules

- **Strict Task / Solution Separation**: Held-out benchmark suites (10 private unseen tasks) are cryptographically hashed and stored outside the agent's workspace and knowledge base.
- **Dual-Track Blind Scoring**: Automated AI blind-player telemetry and human blind reviewer ballots are strictly segregated in separate ledgers (`human_votes_mixed: false`).
- **Full Failure Retention**: Every aborted run, verifier stall, rollback trigger, and out-of-budget attempt is retained in structured failure telemetry (`schemas/failure-telemetry.schema.json`).
