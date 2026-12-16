# Frame One — Gate A: visual-experience rejection and source audit

**Date:** 2026-12-16 (Asia/Kolkata)  
**Status:** AUDITED — source/screenshot evidence; NOT approved redesign, not device acceptance  
**Current release decision:** VISUAL NO-GO. The Founder installed the Frame One 2.0 debug APK and rejected the presentation. Automated passes do not override this decision.

## 1. Verified baseline and evidence boundary

- Repository: \`rayadinaveen98-ship-it/frame-one\`.
- Source: PR [#91](https://github.com/rayadinaveen98-ship-it/frame-one/pull/91), draft, unmerged. Candidate commit \`4a903fd82cb9a31435a06990a73a2820eec2dd88\`; main \`830dd2390759fa18e33327d5647a2142dee9b01a\`.
- Browser evidence: [run 44104890830](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/44104890830), \`frame-one-browser-qa-screenshots\` artifact #14337244603, November 17.
- Android candidate: [run 44104892203](https://github.com/rayadinaveen98-ship-it/frame-one/actions/runs/44104892203), same source SHA; renewed debug APK on December 6. Founder physically used the APK and found the content presentation unsatisfactory; specific device video has **not** been supplied.
- Screenshots individually inspected: \`40-production-home-390px.png\`, \`real-foundations-journey-390px.png\`, \`real-storytelling-journey-390px.png\`, \`real-people-journey-390px.png\`, \`real-visual-observe-lighting-390px.png\`, \`real-firstfilm-observe-making-390px.png\`, \`real-foundations-knowledge-why-390px.png\`, \`real-production-labs-390px.png\`.
- Source paths inspected: \`src/components/OptionBReactScreens.tsx\`, \`src/components/OptionBFoundationMission.tsx\`, \`src/components/FrameOneV2Production.tsx\`, \`src/components/OptionBRealLabs.tsx\`, \`src/components/option-b-react-design.css\`, \`src/components/option-b-production.css\`; production React labs \`src/components/labs/{MakeLab,FrameLab,LightingLab,CutLab,SoundLab,ColourLab,ContinuityLab}.tsx\`.
- This is **not** a claim that all 33 lesson screens have been visually inspected, that physical device QA was performed here, or that browser screenshots alone explain all Founder feedback.

## 2. Evidence-based design defects

| ID | Priority | Screen/evidence | Observed issue | Acceptance test for correction |
|---|---|---|---|---|
| V-01 | P0 — release blocker | All 8 reviewed screens | Childlike pastel-cartoon landscape, large playful badges/rounded elements do not meet Founder-required premium filmmaking identity. | Founder accepts one consistent cinematic/editorial system on real mobile screens before rollout. |
| V-02 | P0 | \`real-visual-observe-lighting-390px.png\`; \`OptionBFoundationMission.tsx\` | Lighting lesson shows the same decorative street character with a colour-filter disclaimer, not a lighting-direction demonstration. | Actual lesson visual changes apparent illumination/shadows or uses an explicit accurate diagram; before/after states readable. |
| V-03 | P1 | \`real-firstfilm-observe-making-390px.png\`, \`real-visual-observe-lighting-390px.png\` | Same scene repeated for distinct learning goals, limiting concept specificity. | Different subjects receive concept-fit assets; same scene is reused deliberately only to isolate a variable. |
| V-04 | P1 | \`real-foundations-journey-390px.png\`, \`real-storytelling-journey-390px.png\`, \`real-people-journey-390px.png\` | Oversized illustrated winding route takes most of viewport; lessons require extensive scrolling. | Chapter title, progress, next lesson and multiple reachable lessons are clear without decorative scrolling. |
| V-05 | P1 | \`40-production-home-390px.png\`; \`OptionBReactScreens.tsx\` | Oversized cartoon hero pushes meaningful course progress and chapter choices below the initial viewport. | New learner sees value promise + next meaningful action; returner sees next incomplete lesson clearly. |
| V-06 | P1 | Journey screenshots / \`OptionBReactScreens.tsx\` | Engineering terms visible: “REAL FRAME ONE CURRICULUM” and “Back to design prototype”. | No pilot/prototype/engineering/status labels in production screens; standard Back destination. |
| V-07 | P1 | \`OptionBFoundationMission.tsx\` | Same Observe / Decide / Explore / Make visual shell applied to heterogeneous topics without equivalent discipline-specific interactions. | Each lesson's live demonstration supports its actual learning objective; educational variant registry. |
| V-08 | P1 | \`OptionBReactScreens.tsx\`, \`FrameOneV2Production.tsx\` | Two visible shell/header layers can increase navigation clutter and confuse return behavior. | Exactly one clear content hierarchy and working Back/return for each navigation transition. |
| V-09 | P1 | New 2.0 shell vs Classic Learn backup | Essential backup/restore remains discoverable mainly in Classic, even though new 2.0 is the default. | From 2.0, backup is discoverable in ≤3 intentional actions with no accidental data loss. |
| V-10 | P1 | All key routes | Prior screenshot QA emphasized reference parity, not independent learning clarity and actual founder acceptance. | Per-screen interaction evidence + mobile review + Founder proof-of-quality pass; no “CI green = design accepted”. |
| V-11 | P1 | Seven labs / \`src/components/labs/*\` | Labs retain real functionality but their surrounding visual grammar is not aligned to the new proposed editorial experience. | Every working control, save/export/playback and destructive confirmation remains operable under one studio shell. |
| V-12 | P2 | 320/390/tablet and large-text states | Existing 390px screenshots do not establish quality at all text sizes, physical display densities or TalkBack. | Run exact viewport matrix, screen reader and device testing before release. |
| V-13 | P2 | Classic/pilot boundaries | Optional Classic entry and old pilot styling risk exposing competing visual identities. | Clear Classic fallback and internal-only design pilot; no prototype chrome exposed by default. |
| V-14 | P1 | Main content and learning hierarchy | Decoration has higher visual weight than content/practice in several opening viewports. | First concept and live control visible in natural learning sequence; practical content not buried behind ornamental sections. |

Priority definitions: **P0** blocks design acceptance/release; **P1** blocks rollout of the affected screen family; **P2** must be assessed during certification. This is a product/design classification, not runtime-crash severity.

## 3. Real screen-family inventory and audit coverage

| Family | Source entry | In screenshots | Required new proof |
|---|---|---|---|
| Cold launch/return intro | \`LaunchExperience.tsx\` | Not in selected 8 | Preserve branding, skip and reduced-motion paths; verify Android. |
| Home: first visit/returner/complete | \`OptionBReactScreens.tsx\` \`RealCourseHome\` | First visit | 0/33, mid-course, 33/33; tap Continue/chapter/Create. |
| Six chapter journeys | \`FoundationJourney\` / \`StorytellingJourney\` / \`VisualJourney\` / \`SoundEditingJourney\` / \`PeopleJourney\` / \`FirstFilmJourney\` | 3 of 6 | All six, empty/in-progress/complete; no broken lesson nodes. |
| Lesson: 33 × four stages + completion | \`OptionBFoundationMission.tsx\` and six guided data modules | Three sample states | Scene, principle, choice, accurate interactive explore, quiz, practice, completion; check every lesson ID. |
| Seven real labs | \`OptionBRealLabs.tsx\` and \`src/components/labs/*.tsx\` | Hub only | Make, Frame, Light, Cut, Sound, Colour, Continuity; changed-state + save/return. |
| Course Progress | \`RealCourseProgress\` | Not in selected 8 | 0, mid, complete; chapter links; backup discovery. |
| Classic fallback | \`App.tsx\`, \`LearnView.tsx\`, \`CinemaLibraryHome.tsx\` | Not in selected 8 | Back from 2.0, no data loss, no pilot interference. |
| Backup/restore | \`LearnView.tsx\`, \`src/legacy/runtime.js\` | Not in selected 8 | Inspect/export/restore/cancel/invalid; data correctness. |
| Internal design pilot | \`OptionBExperience.tsx\`, \`public/option-b-v1.html\` | Exclude from release screenshots | Retain for history, isolate from production. |
| System states | Native Android, PWA update, offline, errors | Not in selected 8 | Android Back, offline, text scaling, storage errors, keyboard, accessibility. |

### 3.1 Regression-protected source of truth
- **33 lesson IDs, six chapters**: \`src/data/curriculum.v08b.json\`; each guided lesson module stays matched to canonical ID.
- **47 glossary terms, 9 roles, existing Telugu guidance** remain.
- **Real progress & notes**: \`frameone-progress-v01\` and legacy backup engine.
- **Make projects**: source keys and project schema, including 20-project engine cap, preserve create/open/switch/rename/delete-confirm, notes, export and Director Handoff.
- **Seven real labs**, not Option B demo counters; Web Audio must remain truly playable.
- **Offline/PWA + Android Capactitor shell** and Classic fallback must survive.
- No paid service, login, AI generation, cloud sync, runtime 3D or framework rewrite.

## 4. Evidence needed to actually close Gate A
- [x] Founder visual rejection recorded as a release blocker.
- [x] Exact latest branch SHA and CI artifact baseline checked.
- [x] Screenshot-led audit of eight representative production views.
- [x] Complete screen-family ownership map and prioritized visual defect register.
- [x] Source/data protection contract documented.
- [ ] 320px, tablet and landscape screenshot coverage on latest build re-inspected.
- [ ] Founder device video/screenshots documenting any additional platform-specific issues.
- [ ] Proposed visual language validated with a *functional* vertical slice on a physical device.
- [ ] Founder design acceptance recorded.

## 5. Scope guard and next work
The next proof-of-quality slice must include **Home → Chapter 03 → Lesson 14 Lighting: Observe / Decide / Explore / Make → Real Lighting Lab → Progress/return**, plus a brief independent editing comparison to demonstrate the new visual grammar scales beyond one discipline. This is a controlled design *candidate*, not approval to reskin all 33 lessons immediately.

**Do not merge, release, rename storage keys, remove Classic, or rebase unrelated feature branches during this work.**
