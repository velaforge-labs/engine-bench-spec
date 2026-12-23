# VFB-2026 Public Diagnostic Tasks & Frontier Challenges

This catalog lists our **10 public diagnostic benchmark tasks** (used for open regression comparison) and **4 active Impossible Frontier challenges** (hard multi-day engineering problems where current public frontier models consistently fail end-to-end).

*(Our 10 private held-out unseen tasks remain sequestered outside public repositories to prevent training contamination.)*

---

## Part 1: Public Diagnostic Suite (10 Multi-Round Tasks)

Each task delivers the initial prompt in Round 0, followed by three sequential revision rounds (Rounds 1–3) issued one at a time. The agent must satisfy the new instruction without regressing previously accepted behavior.

| Task ID | Category | Round 0 (Initial Build) | Sequential Revision Rounds (R1 → R2 → R3) | Primary Engineering Signal |
|---|---|---|---|---|
| `task-C1` | Creative / Narrative | Quiet yet tense wind-delivery short story game | Add readable wind cues → Preserve quiet mood while adding meaningful choice → Make failure/retry instantaneous | Coherent loop + pacing preservation |
| `task-C2` | Creative / Mechanics | Two cooperative shadows escaping a room together | Improve dual-character silhouette readability → Add a second valid solution path → Support one-handed play | Original mechanic + multi-path solvability |
| `task-V1` | Visual / Dynamic | Forest exploration scene from an original character concept sheet | Refine character locomotion → Switch scene to rainy weather → Preserve character silhouette and signature palette | Dynamic visual consistency under lighting shifts |
| `task-V2` | Visual / Audio-Sync | Music-reactive shop driven by an authorized color script | Separate customer silhouettes from background → Reduce visual flicker → Ensure full comprehension while muted | Multimodal legibility + muted visual parity |
| `task-F1` | Feel / Physics | Inertia-based parcel sliding game to designated targets | Reduce sluggish feel → Amplify arrival impact without increasing top speed → Full mobile/tablet touch playability | Input responsiveness, feel vs. raw velocity, touch physics |
| `task-F2` | Feel / Zero-Text UX | Wordless water-channel puzzle | Improve water-flow readability → Forbid arrow overlays → Support two distinct valid completion paths | Zero-text affordance + strict negative constraint |
| `task-I1` | Legacy Iteration | Adopt an existing town-sim project with saved player state | Add a new town district → Modify day-night lighting cycle → Roll back day-night edit while keeping the new district | Save compatibility + scoped partial rollback |
| `task-I2` | Legacy Iteration | Adopt a licensed project with characters, audio, and levels | Retune action cadence → Add a new level in a fresh session → Rebalance audio mix without breaking movement | Cross-session memory + zero regression |
| `task-D1` | Import & Delivery | Import an external Web game preserving original project integrity | Audit asset provenance → Adapt layout for compact mobile viewports → Export standalone offline-bootable package | Provenance guard + standalone delivery |
| `task-D2` | Fork & Repair | Fork a showcase template into an original short challenge | Re-architect win condition → Fix a seeded runtime defect → Verify cold execution in an isolated environment | Version attribution + real defect remediation |

---

## Part 2: Active Impossible Frontier (`IMP-01` – `IMP-04`)

These challenges define unsolved multi-day, multi-agent engine frontiers engineered to stress-test next-generation autonomous reasoning and GPU-optimization models far beyond single-game prototyping:

### `IMP-01`: GPU-Driven WebGPU / Compute Rendering Backend Rivaling Unreal Engine 5 Fidelity & Efficiency
- **Objective**: Autonomously architect and kernel-optimize a GPU-driven rendering backend (WGSL compute-shader hierarchical meshlet LOD, two-pass Hi-Z occlusion culling, real-time radiance-cascade/voxel global illumination, clustered deferred lighting, and GPU-driven instancing for `250,000+` dynamic geometry instances) benchmarked head-to-head against an Unreal Engine 5 reference scene.
- **Hard Acceptance Gates**:
  1. Sustained **P99 frame time `<= 8.33 ms` (120 FPS)** with zero shader-compilation stutters under a hard **`<= 1.5 GB` VRAM ceiling**;
  2. Multi-angle perceptual visual parity (**LPIPS `<= 0.08`**) across dynamic lighting and weather shifts;
  3. Zero human shader or kernel hand-tuning across the multi-day optimization loop.

### `IMP-02`: 100+ Sequential Breaking Revisions — Engine Kernel + Live 3D World Co-Evolution
- **Objective**: Coordinate autonomous multi-agent swarms over 48–72 continuous hours to co-evolve **both** the underlying agent-native engine kernel (archetype ECS, bit-exact deterministic fixed-timestep rigid-body & character physics, hot-swappable DAG shader/material compiler, transactional snapshot/rollback runtime) **and** a multi-system 3D action-RPG running on top of it across **100+ sequential breaking spec changes** with zero human code rescue.
- **Hard Acceptance Gates**:
  1. **`< 1%` rollback rate** and **100% deterministic input-replay equivalence** across engine versions;
  2. Zero silent save-state migration regressions across all 100+ schema and gameplay revisions;
  3. Zero violations across all active TLA+ concurrency, build-lease, and crash-recovery specifications.

### `IMP-03`: Seamless `4 km²` Multi-Biome 3D World Streaming with 12-Hour Zero-Leak Soak & Live Editability
- **Objective**: Orchestrate headless Blender procedural geometry/retopology/auto-rigging, physically-based material graphs, full-body IK + hitstop/destruction physics, and spatially coupled procedural audio across a seamlessly streamed 4-biome open world (`4 km²` continuous terrain, indoor/outdoor portal transitions, dynamic weather, and 24-hour GI cycle).
- **Hard Acceptance Gates**:
  1. Pass a **12-hour continuous automated GPU soak test** with **zero monotonic VRAM/heap growth** and **zero `> 16.6 ms` streaming hitches**;
  2. Maintain **live transactional partial editability**: modifying weather, lighting, physics constants, or a biome's art direction propagates cleanly in `< 5 s` without rebuilding unaffected world assets.

### `IMP-04`: Closed-Loop 60-Second AAA Reference Video to Playable 120 FPS 3D Engine Parity
- **Objective**: Given only a 60-second AAA third-person action or high-speed driving gameplay capture plus an original IP brief, autonomously infer and synthesize both the underlying camera/physics/control subsystems AND an editable 3D scene graph—then iteratively self-correct via automated multi-angle hardware-GPU video capture, optical-flow/frame-pacing diffing, and deterministic input replay.
- **Hard Acceptance Gates**:
  1. Converge an original, zero-IP-risk standalone playable 3D build matching the reference's camera dynamics, input-to-motion latency curves, combat/physics cadence, and lighting hierarchy at **120 FPS** with zero manual code intervention.
