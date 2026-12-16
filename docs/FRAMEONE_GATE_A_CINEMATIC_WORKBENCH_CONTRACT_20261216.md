# Frame One — Gate A: Cinematic Workbench candidate design & teaching-visual contract

**Date:** 2026-12-16  
**Status:** PROPOSED — Founder agreed to proceed with the recovery process; individual rendered design and visual language still require working-prototype acceptance.  
**Base:** verified Frame One 2.0 candidate \`4a903fd82cb9a31435a06990a73a2820eec2dd88\`.

## 1. Design north star

**Learn to see. Learn to tell. Learn to make.**

A beginner filmmaking studio where learners see what a particular camera, lighting, editorial or story choice *does*. Calm and cinematic like an editorial film journal, precise like a working production tool, accessible like an approachable first class. **Not** a cartoon game, generic dashboard, empty moodboard, fake video editor or a premium paywall.

The name **Cinematic Workbench** is an internal design-candidate label, not a new public product name. Public product remains **Frame One**.

### Explicit design qualities
- Film language before interface decoration. Every prominent image must illustrate an authored learning outcome.
- Studio-grade but not forbidding; legible, inviting and appropriate to adult beginners as well as teens.
- One strong hero moment and one primary action per viewport, not six competing oversized cards.
- Chapters are a course outline / contact sheet / editorial index, **not** winding fantasy landscapes.
- Lesson stages follow pedagogical purpose, not an identical gratuitous illustration for every subject.
- Real UI states, no inactive demo buttons, fictional video playback, exaggerated emotional absolutes or unsupported claims.

## 2. Candidate visual foundations (NOT LOCKED until working prototype review)

| Layer | Proposed token/behavior | Rationale |
|---|---|---|
| Canvas | warm off-white \`#F4F1EA\` | Comfortable reading and creative notes |
| Ink | cinema charcoal \`#161B1F\` | High hierarchy without pure-black fatigue |
| Stage | near-black \`#11161C\` | Immersive observation, lighting and cutting |
| Accent | restrained warm brass \`#C89155\` | Film craft identity and decisive action |
| Secondary | muted slate \`#53616C\` | Metadata and longer descriptions |
| Feedback | accessible success green \`#217252\` | Meaningful success states only |
| Rules | \`#D8D5CC\` | Fine editorial separators |
| Headings | high-quality system serif **candidate**, evaluated against Android font fallback | Editorial authority; no paid font dependencies |
| Body/controls | system sans / platform UI, minimum ~16px for instructional prose | Clarity across Android and browser |
| Labels | compact restrained uppercase only for semantic metadata | No repeated decorative “REAL…” callouts |
| Grid | 8pt spacing rhythm, with responsive 320/390/tablet layouts | Stable readable composition |
| Interactions | optical zoom/crop, actual diagram changes, meaningful comparison and honest playback | Teach the concept |
| Motion | <250ms state movement by default, explicit reduced-motion support | Fast and purposeful |

These are **exploration tokens**, not authority to update production CSS globally. Compare 2–3 coherent variants in the proof-of-quality slice and accept only the best based on rendered output and learning clarity.

## 3. Information architecture and page-level requirements

Navigation stays **Home / Journey / Create / Progress**, plus a discoverable optional Classic fallback.

### 3.1 Home
- First-time: title, one-sentence value proposition, *Begin Chapter 01*, 6 chapter index and Creative Lab entry.
- Returning: accurate *Continue lesson* with chapter/lesson title; visible 33-lesson count; same chapter index.
- Completed: 33/33 + revisit / Make Lab; no invented credentials or XP.
- Hero visual: elegant authored film contact-sheet/keyframe composition; must not push all substantive content below the first phone viewport.
- No “REAL COURSE”, “DESIGN PILOT”, demo points or misleading lesson-time guarantees.

### 3.2 Journey
- Six chapters, 33 unambiguous lesson labels, completion status, current selection and direct entry.
- Compact chapter hero followed by lessons in an editorial sequence or storyboard strip.
- Understandable chapter back/next; no decorative path occupying several screens of height.

### 3.3 Lesson
- **Scene**: 1 clear real concept question and meaningful before-state.
- **Principle**: 1 short explanation with focused terminology and optionally expanded deeper content.
- **Experiment**: change ONE variable where possible and see/HEAR the immediate result.
- **Trade-off**: compare honest outcomes and explain what changed, with no universal emotional claims.
- **Apply**: factual knowledge check, real-world exercise, optional note, persisted completion.
- Implementation can map onto existing Observe / Decide / Explore / Make four-stage bridge. Keep exact \`lesson.id\`, quiz \`answer\`, notes and completion persistence, user progress and backup schema.
- No learner-facing claims to record/capture footage; no copyrighted sample footage required.

### 3.4 Create
- Studio hub: seven genuine labs, Make prioritized as the place where decisions become project work.
- Shared top navigation, precise scene canvas and subject-specific controls; compact supporting panels.
- **Make:** multi-project library, project switching/renaming/delete confirmation, story questions, three beats, shot framings, scene note persistence, shot list export, Director Handoff safety.
- **Frame:** wide/medium/close, continuous crop, thirds guides, compare; no false lens/perspective model.
- **Lighting:** front/side/back, power, softness with accurate enough diagram of resulting shadow/visibility.
- **Cut:** three shots, reorder, duration 1–5 s, timed storyboard play/stop/reset.
- **Sound:** real synthesized Play/Stop, mode and ambience, audio lifecycle cleanup, accessible controls.
- **Colour:** neutral/warm/cool/strength, clear A/B illustration and contextual explanation.
- **Continuity:** matching vs moved prop, legible simultaneous comparison and accurate diagnosis.
- No seven separate “dashboard” themes.

### 3.5 Progress & essential data management
- One truthful 33-lesson denominator and six chapter totals.
- Clear resume/revisit; Create shortcut.
- Backup discovery from 2.0 in ≤3 actions; preserve inspect/download/share/confirm-import/cancel/error semantics.
- Keep photo gallery backup boundary explicit: learning JSON is NOT the private image gallery.

### 3.6 Classic and system
- Keep Classic navigation and 6 editorial shelves functional, the nine-role guide, 47 glossary entries, 6 practical missions and local gallery.
- Keep Android Back/gesture, PWA update, offline, missing lesson, no audio, invalid import, storage failure, empty/completed, accessibility and reduced-motion states.
- The old \`public/option-b-v1.html\` remains historical QA reference only and must not be removed impulsively.

## 4. Teaching visuals — exact 33-lesson asset plan

This is a **proposed original-asset treatment**, not fabricated existing assets. Use data-driven asset IDs and maintain educational accuracy. A single realistic studio scene may be deliberately shared **within** an A/B experiment, but do not use it across unrelated lessons by default.

| ID | Lesson | New primary visual & deliberate interaction |
|---|---|---|
| why | Why do we watch films? | A single human moment across three audience focus points; observe attention/inference, no fake emotion score |
| history | How did cinema begin? | Accurate illustrated chronology of early motion experiments and public exhibition, with source-check labels |
| units | Frame, shot, scene | Stepped contact-sheet: one frame → uninterrupted shot → multi-shot scene; move through cuts |
| genres | What kinds of films exist? | Same neutral situation with different written genre framing; distinguish documentary/fiction |
| india | How did cinema grow in India? | Carefully sourced multilingual timeline / regional map of filmmaking milestones; no one-city dominance |
| story | How stories create emotion | Character goal → obstacle → decision storyboard with consequence toggles |
| script | From idea to screenplay | Script action line → corresponding filmable 3-shot plan; distinguish unfilmable interior prose |
| acting | How performance tells a story | Same action with two deliberately timed performances; compare behavioral cues |
| character | Characters, wants and obstacles | Character objective card + obstacle options + consequence visible in beat sequence |
| dialogue | Dialogue: more than words | Same spoken line paired with alternate performance/context; make subtext legible |
| showdonttell | Show a feeling through action | Tell via explanatory line vs reveal via action; compare what viewer can infer |
| shot | What makes a shot good? | One subject in wide/medium/close, with what the viewer can see annotated |
| camera | Where should the camera go? | Same arrangement from eye/low/high positions; distinguish crop from changed viewpoint |
| lighting | What does lighting do? | **Anchor slice:** one face/object under front, side, back light; change source/power/softness, show shadow/visibility truthfully |
| composition | Arrange the frame | Same subject centered/off-center with negative space and thirds overlays |
| movement | When the camera moves | Pan vs tilt vs tracking via schematic paths with independent start/end |
| lenses | What do lenses change? | Controlled camera-distance and field-of-view diagram, accurate perspective comparison |
| colour | How colour guides attention | Identical setup with neutral/warm/cool overlay; annotate subject contrast, avoid mood guarantees |
| sound | Sound changes everything | One unchanged scene with opt-in playable synthesized ambience/music; caption each sound state |
| editing | Why do filmmakers cut? | **Second anchor:** 3-shot reorder/preview revealing clock vs face vs place information |
| ambience | Dialogue and the world of sound | Layered soundscape: dialogue vs room tone/environment; intelligibility demonstration |
| music | How music changes a scene | Diegetic/non-diegetic/no music in scene map plus optional real Sound Lab playback |
| continuity | Make separate shots feel connected | Object placement match vs mismatch; clear simultaneous view |
| rhythm | How editing creates rhythm | Same 3-shot sequence at different real playback durations with a time ruler |
| crew | Who actually makes a film? | Annotated film set: whose decision affects a chosen single frame |
| craft24 | What are the Indian 24 crafts? | Respectful occupation/category map with industry-specific qualification |
| teams | How departments plan one scene | Dinner-table scene annotated by writing, art, camera and sound |
| pipeline | From first idea to finished film | Five-stage production workflow with actual deliverables at each stage |
| making | From idea to first film | Feasible one-location story from idea card to shot board |
| shotlist | Plan shots before you shoot | Real editable 3-shot plan and textual export example |
| shootscene | Shoot a small scene with a phone | Safe phone-shoot setup checklist with shot, sound and playback review |
| editminute | Edit a short story from your shots | Footage-choice storyboard and timeline linked to real Cut Lab |
| review | Watch, learn and improve | First-cut review worksheet: objective, evidence, one chosen revision |

### Asset acceptance across the map
- Every concept needs **one unambiguous learning objective**, relevant original art, a response to the learner's action, and source-backed explanatory copy.
- Follow accessibility and motion guidelines; never include inaccessible text baked into art when real text can do the job.
- Use SVG/CSS first; original Blender render(s) only for higher-quality lighting/camera examples, generated offline and source-controlled.
- Don't use licensed movie frames, remote clips, actors' likenesses or fabricated video/audio controls.
- When a lesson has no genuine dynamic variable, use an accurate static film diagram with a meaningful reader action, not a fake “experiment”.

## 5. First proof-of-quality vertical slice

### Route contract
\`Home\` → \`Journey / Chapter 03\` → \`Lesson 14 Lighting\` → \`Observe\` → \`Decide\` → \`Explore\` → \`Make\` → \`Completed\` → \`Lighting Lab\` → return → \`Progress\` → return.

### Acceptance test cases
1. Cold/new and returning learners immediately understand what to tap.
2. One viewport contains useful film instruction; diagrams do not dominate without learning content.
3. Front/side/back setting produces visibly different, technically honest shadows/contrast.
4. Power and softness meaningfully affect the real diagram; no color-filter masquerading as relighting.
5. Wrong quiz answer has helpful retry; right answer enables completion; note and progress persist.
6. Real Lighting Lab controls remain active and returning does not reset unrelated saved work.
7. The editing demonstration uses a different visual idiom (timed editorial timeline), proving the system is not a single copied template.
8. Back, keyboard, screen reader labels, large type, reduced motion and 320/390/tablet layout reviewed.
9. Physical Android founder preview accepted **before** the style is rolled across 33 lessons / 7 labs.

### Proof package
- Working coded prototype plus real browser and Android screenshots.
- Design system proposal with selected typography and tokens after Founder sees the output.
- Exact commit, test logs, screenshots and defect register.
- Explicit decision record: rejected/adjusted/accepted; no unreviewed automatic rollout.

## 6. Production guardrails, tools and cost

Retain React 19 + TypeScript + Vite + Capacitor 8, existing data and GitHub workflows. Figma may hold the canonical approved component system once reviewed; Codex/GitHub perform source code, Playwright checks responsive behavior, Android Studio/ADB validates actual hardware. Use free tiers/open source first. No backend, account requirements, paid assets, cloud charges or new framework without explicit review.

## 7. Calendar, exit and current truth

- **Dec 16–17 Gate A:** source/screenshot audit, visual and content map, screen-state issues. **Status:** source artifacts authored; outstanding device-specific evidence and signoff.
- **Dec 18–20 Gate B:** coded visual vertical slice and Founder acceptance. **Status:** PENDING, not implemented.
- **Dec 21–25 Gate C:** reusable production rollout only after Gate B acceptance. **Status:** PENDING.
- **Dec 26–28 Gate D:** real-device, content, accessibility, offline, data and regression review. **Status:** PENDING.
- **Dec 29–30 Gate E:** actual signed release candidate or explicit NO-GO. **Status:** PENDING.

If independent design acceptance is not achieved, **do not release** merely to meet the calendar. The December 30 target is not permission to bypass quality.
