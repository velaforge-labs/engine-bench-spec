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

These challenges represent unsolved long-horizon frontiers we explicitly target with next-generation multi-day autonomous models:

### `IMP-01`: 3D Action Boss Combat + Hitstop + `<= 4 MB` Mobile Main Bundle at 60 FPS
- **Objective**: Build a stylized third-person 3D boss encounter featuring light/heavy combos, dodge invulnerability frames, parry stagger/hitstop, multi-phase boss AI transitions, contact shadows, atmospheric water/fog shaders, and dynamic music transitions—exported as a standalone mobile mini-game under a hard `4 MB` main bundle / `20 MB` total package ceiling at steady 60 FPS.
- **Current Failure Modes**:
  1. Single-pass and short-horizon coding loops drift on 3D bone-animation blending, hitbox timing, and hitstop feel;
  2. Uncontrolled 3D meshes, PBR textures, and audio blow past the 4 MB main bundle and low-end mobile VRAM ceilings;
  3. Agents lack automated multi-frame action-trajectory regression loops to verify combat feel after code changes.

### `IMP-02`: Zero-Human-Rescue 10-Round High-Craft Delivery (`< 5%` Rollback Rate)
- **Objective**: From a single high-level creative brief, autonomously execute 8 to 10 consecutive production slices (design, procedural/multimodal asset binding, multi-level progression, meta-progression, full audio mix, and standalone export verification) with zero manual source edits and zero soft-locks.
- **Current Failure Modes**:
  1. Late-round feature additions silently break early-round mechanics or state transitions;
  2. Multi-hour context drift degrades architectural boundaries across files;
  3. Verifier loops stall on false-positive multimodal assertions or exhaust turn budgets before convergence.

### `IMP-03`: Seamless Multi-Zone 3D Open World with Zero GPU Memory Leaks
- **Objective**: Build a seamlessly connected 3-biome 3D exploration world (village, forest, ruins) supporting indoor/outdoor transitions, full day-night lighting cycles, persistent quest/save serialization, and strict `ResourceScope` disposal across zone streaming with zero frame-time hitches or VRAM leaks.
- **Current Failure Modes**:
  1. Cross-module contract drift across multi-file 3D architecture;
  2. Unreleased GPU geometries, textures, and shader programs causing progressive frame drops during zone transitions;
  3. Broken save-file compatibility across incremental schema edits.

### `IMP-04`: 60-Second Gameplay Video to Playable 3D Kinesthetic Parity
- **Objective**: Given a 60-second 3D gameplay reference video (e.g., racing, parkour, or third-person action) and an original theme replacement, autonomously extract camera FOV, movement velocity curves, pacing cadence, and visual mood, then iterate via automated real-GPU capture and side-by-side dynamic comparison until an original zero-IP-risk playable 3D level matches the reference feel.
- **Current Failure Modes**:
  1. Closed-loop alignment between rendered camera/motion telemetry and target video dynamics requires multi-day autonomous experimentation beyond current public frontier models.
