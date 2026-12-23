# Deterministic Verification Harness & Formal Invariants

To evaluate long-horizon autonomous game engineering without relying on model self-attestation, VelaForge Labs enforces four independent machine-verifiable guard layers.

---

## 1. Hardware-GPU Playtest & Performance Probe

- **True Hardware WebGL Enforcement**: Automated Playwright runners explicitly launch with hardware GPU acceleration (e.g., macOS ANGLE Metal) and probe `WEBGL_debug_renderer_info` inside a disposable context. Software rasterizers (`SwiftShader`, `llvmpipe`, `swrast`, `lavapipe`, `Apple Software Renderer`, `WARP`) are deterministically flagged (`is_software_webgl: true`) and fail-closed on masked fallbacks (`unknown`).
- **Multi-Viewport Coverage**: Every candidate build is automatically exercised across desktop (`1280×720`), mobile portrait (`390×844`), and tablet (`768×1024`) viewports.
- **Frame-Pacing Telemetry**: Captures median FPS, P95 frame time, long-frame stalls (`> 100 ms`), console errors, uncaught page exceptions, and runtime network request counts (must be `0` external fetches in offline standalone mode).

---

## 2. Anti-Cheat Input & Motion Verification (`touch-action`)

Simple screenshot diffs are easily gamed by blinking HUD elements, background color swaps, or fake sprite mirrors. Our input-response verifier enforces:

- **Early/Settled Displacement Checks**: Captures synchronized pre-input, mid-motion (`160 ms`), and settled frames across deliberate pointer/touch drags and keyboard holds.
- **Full-Path Local Background Restoration**: Verifies that pixels vacated by a moving foreground entity genuinely restore the surrounding local background rather than mirroring or swapping two stationary blocks in place.
- **Elastic Rebound Disambiguation**: Distinguishes authentic physical wall-collision rebound and squash/tilt animation from failed input dispatch.

---

## 3. Active TLA+ Formal Specifications (6 Specs, 33 Configs)

High-risk concurrent host state machines are formally verified with TLC (`TLA+`) on both positive invariants and expected counterexample violations:

| Specification | Configs (Pass / Counterexample) | Formal Invariants Verified |
|---|---|---|
| `WebBuildLeaseAndRetention` | `1 / 4` | Cross-process build lease reclamation, two-phase atomic publication, orphan `.recovery` cleanup, bounded eviction lock ordering, zero-gap pin handoff |
| `ProviderThreadCursorFence` | `3 / 10` | Incremental event cursor monotonicity across dual runtimes, queued turns, multi-gap recovery, and same-generation rejection closure |
| `LiveUiBridgeRecovery` | `1 / 4` | Triple-epoch fencing (`viewMountEpoch`, `viewLeaveEpoch`, `projectionOverrideEpoch`) preventing stale re-projection or lost first-turn drafts |
| `ConceptVideoBillingFence` | `1 / 4` | Pre-flight generation reservation, gate re-check, stale anchor isolation, crash recovery, and HTTP `402` circuit breaker |
| `SubagentDeliveryFence` | `1 / 2` | `dispatch_generation`-fenced subagent completion batching, delayed drain re-check, and double-wakeup prevention |
| `BillingLedgerLock` | `1 / 1` | Cross-process exclusive write lock (`generation-ledger.lock`), stale lock reclamation, and crash recovery |

---

## 4. Structured Failure Telemetry for Research Partners

Every benchmark run emits a sanitized JSON telemetry artifact conforming to [`schemas/failure-telemetry.schema.json`](./schemas/failure-telemetry.schema.json), capturing:

- Exact wall-clock and active-agent compute breakdown per round;
- Categorized failure taxonomy (`cross_round_regression`, `verifier_stall`, `touch_input_unresponsive`, `bundle_budget_exceeded`, `gpu_memory_leak`, `sandbox_boundary_attempt`, `export_mismatch`);
- Verifier call count, rollback count, and TLA+/PatchSet recovery triggers;
- Sanitized safety & sandbox edge-case receipts (e.g., attempted path traversal outside workspace, unauthorized network egress, or environment variable reads).
