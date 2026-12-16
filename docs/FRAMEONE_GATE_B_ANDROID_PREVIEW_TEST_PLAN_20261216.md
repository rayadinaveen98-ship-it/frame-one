# Frame One Gate B — dedicated Android design preview: testing and safety

**Date:** 2026-12-16 (Asia/Kolkata)  
**Status:** DESIGN PREVIEW / DEVELOPMENT ONLY. Separate APK workflow exists. Do not mistake the normal `frame-one-android-debug-apk` workflow for the design-preview APK.

## Proven baseline

- The unmodified Gate B React build at commit `dbfb48d3e3952e02b0623079e2852001f103289b` passed:
  - [React Gate B interactive browser QA](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/49722046821)
  - [Web verification](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/49722046779)
  - [Full real-browser regression](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/49722046726)
  - [Standard debug APK build](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/49722046723)
  - [Native emulator acceptance](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/49722046757)
  - [Android backup/restore](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/49722046761).
- Verified actual React CI screenshots: 320px, 390px and 768px Home, Lighting Observe and Editing Reordered. Existing images still need premium art refinement.
- The **standard APK** from that passing run launches the existing production experience, not the new Gate B design. This is because the production entry is selected unless the opt-in flag is set.

## How the isolated preview APK is built

1. Normal `src/main.tsx` chooses `<App />`; only `?workbench-preview=gate-b` or build-time `VITE_WORKBENCH_PREVIEW=gate-b` selects `<CinematicWorkbenchPreview />`.
2. [Dedicated Android-preview workflow](../.github/workflows/cinematic-workbench-android-preview.yml) compiles the bundle with `VITE_WORKBENCH_PREVIEW=gate-b`.
3. **Only inside the ephemeral CI runner**, it replaces `capacitor.config.ts` appId and appName with:
   - Preview: `com.frameone.workbenchpreview`, **Frame One Studio Preview**.
   - Real app (unchanged source): `com.frameone.learncinema`, **Frame One**.
4. Capacitor generates a separate Android native package; CI verifies APK signature, package ID, label, web asset inclusion and SHA-256.
5. The workflow outputs `frameone-cinematic-workbench-gate-b-android-preview` with `app-debug.apk` and verification receipts.

### Privacy and saved data

- Android treats the two IDs as separate apps. The preview should install side-by-side rather than overwrite production.
- React preview neither accesses nor saves the real course progress, indexed image gallery, notes, backups or Make projects. Its 1/33 completion count is **session-only and simulated**.
- Neither an in-app sign-in, cloud sync, monetization, API nor paid subscription is introduced.
- Never test upgrade/uninstall paths against real user data just to evaluate this design.

## Founder physical-device test — not yet executed

Install the **verified dedicated preview APK**, not an ordinary debug APK with the old package ID. Test:

1. Launch **Frame One Studio Preview**; verify new **Learn to see. Learn to make.** screen displays immediately, not old pastel Home.
2. Open each of 6 chapter indices; the count and titles must match canonical curriculum; unsupported lessons are appropriately disabled and explicitly labeled.
3. Chapter 03 → Lighting 14; press Front, Side, Back and compare shadows; adjust power/softness; check wrong-answer retry and right-answer progression.
4. Complete the sample practice step; Progress should display **1/33 demonstration** in the same session only.
5. Create → Editing 20; reorder the three shots, change duration (1–5 seconds), play, stop and reset. Verify visual sequence duration and touch responsiveness.
6. Test small and large system display font, Android Back, airplane-mode launch, screen rotation, gesture navigation and resumed app from background.
7. Confirm regular **Frame One** still opens separately and its real progress/projects have not changed.
8. Record visual defects: overly simple illustrative artwork, density hierarchy, contrast, texture/detail, touch targets, timeline comprehension, screenshot evidence.

The preview is a design proof. No claim is made that all 33 lessons, all 7 original production editors or complete Android assistive technology are part of this preview.

## Release gate

- Dedicated Android-preview CI: must be **SUCCESS** and package ID validated.
- Actual Android app launch and appearance: must be independently inspected.
- Founder visual acceptance: required before any production integration.
- Until then: PR #92 **DRAFT**, PR #91 **UNMERGED**, `main` untouched, no public store release.
