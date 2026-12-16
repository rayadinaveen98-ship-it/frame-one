# Frame One — Gate B V2 interactive proof: browser QA receipt

**Date:** 2026-12-16 (Asia/Kolkata)  
**Status:** ISOLATED PROTOTYPE CREATED + LOCAL BROWSER CHECKS PASSED. **NOT** merged; **NOT** integrated into React/Capacitor; **NOT** approved by Founder; **NOT** certified on a physical Android device.

## What changed since Gate B V1

- Original V1 retained at \`prototypes/frameone-cinematic-workbench-gate-b-lighting-v1.html\`. V2 is at \`prototypes/frameone-cinematic-workbench-gate-b-v2.html\`.
- Course index now selects the **correct one of six chapter headings and canonical lesson lists** instead of routing every chapter to Chapter 03. Unimplemented lessons explicitly say “available in APK” and do **not** masquerade as functional new lessons.
- Chapter 03 → Lesson 14 Lighting remains a four-stage functional demonstration with source positions, brightness, edge softness, educational caveat, quiz gate and browser-only sample completion.
- Chapter 04 → Lesson 20 “Why do filmmakers cut?” now leads to an **original timed storyboard** exercise. Three original SVG shots show **the empty stop**, **the clock** and **the waiting person**.
- Users can reorder shots earlier/later, choose a **1–5-second hold for each shot**, play at real elapsed durations, stop and reset. The educational explanation updates based on which image is first. This is a **cut-order teaching model**, not a video editor.
- The Create tab exposes both experiments. Other 5 real production labs are acknowledged but **not simulated** in the proof.
- Navigation source recovery: Lighting / Editing lab return context and Chapter 03/04 back navigation are isolated; no production user storage or production lesson progress is touched.

## Source/data isolation

- File is a standalone \`prototypes/\` HTML design proof and is **not mounted** in \`src/\`, Android, or PWA routes.
- Namespaced storage uses only \`frameone-cinematic-workbench-demo-v1\`, not \`frameone-progress-v01\` or production Make project records.
- Real APK remains unchanged at \`4a903fd82cb9a31435a06990a73a2820eec2dd88\`; PR #91 stays draft.
- No new runtime dependencies, paid services, servers, accounts, external media or movie footage.

## Executed acceptance tests (local Chromium / 2026-12-16)

Verified using Python Playwright connected to the preinstalled Chromium executable \`/usr/bin/chromium\`, at **320×740**, **390×844**, **768×1024**. Script and screenshots are retained as chat-generated QA artifacts; they are not a GitHub CI result.

| Test | 320 | 390 | 768 |
|---|---|---|---|
| First-launch Home, initial course count and navigation | PASS | PASS | PASS |
| Six chapter destinations have independent selectable rows | PASS | PASS | PASS |
| Chapter 04 → editing proof / Chapter 03 → lighting proof | PASS | PASS | PASS |
| Editing: 3 original shots and meaningful first-image explanation | PASS | PASS | PASS |
| Move clock to shot 1; new first-shot explanation | PASS | PASS | PASS |
| Editing: change hold length; total runtime updates | PASS | PASS | PASS |
| Editing: start real timer, advance to shot 2, stop and reset | PASS | PASS | PASS |
| Lighting: front/side/back selector and SVG result | PASS | PASS | PASS |
| Lighting: correct quiz answer → completion → 1/33 **demo** record | PASS | PASS | PASS |
| No unhandled browser page errors / outer horizontal overflow | PASS | PASS | PASS |

Executed: \`python /mnt/data/frameone_gate_b_v2_smoke.py\` against the standalone HTML proof. The test checks real timer progression using a 1250ms pause after selecting the first frame's 1-second hold, not just button appearance.

## Visual QA and limitations

- Captured 320px, 390px and 768px screenshots for Home, Chapter 04, initial editing frame, reordered shot strip.
- Initial screenshot revealed **overlapping Editing lesson breadcrumbs**; the candidate CSS was corrected to use two clearly separated metadata lines. The screenshot was recaptured and inspected.
- The illustrations are original responsive SVG diagrams. **Not photorealistic cinema**, and they should not be treated as accepted final art. Lighting is educationally illustrative, not a physically accurate renderer.
- Timing tests use local Chromium only, not Android WebView behavior or assistive technology.
- Local browser QA is not a formal accessibility WCAG conformance audit or a user learning outcome study.
- The first slice is still one lighting lesson and one editing experiment, **not 33 redesigned lessons or seven production labs**.

## Gate B required before integration

- [x] Two disciplines demonstrate different meaningful behavior, lighting **and** editing.
- [x] Honest chapter navigation for all six chapter indices.
- [x] Working control/timing browser smoke at 320/390/768.
- [x] Screen-by-screen screenshot spot check, including fixed breadcrumb issue.
- [ ] Founder reviews **actual V2 interactive proof** and selects/adjusts the visual direction.
- [ ] Confirm typography, contrast, art maturity and content density on physical Android.
- [ ] Build same accepted vertical slice in actual React/Capacitor, with permanent data keys unchanged.
- [ ] Full regression/backup and Android acceptance.
- [ ] Only then authorize rollout to all 33 lessons and seven labs.

**Release posture: NO-GO pending Founder visual signoff and Android acceptance.**
