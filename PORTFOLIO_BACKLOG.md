# Portfolio improvement backlog

Target: https://jernic.vercel.app
Audience: early-career Product Designer / UX/UI Designer hiring teams, with Product Analyst and Associate Product Manager as secondary paths.
Basis: a desktop review of the published site in December 2026, including dark mode. Mobile, full accessibility and local code architecture were not audited. Confirm all paths, assets, project facts and implementation details in the repository before changing them.

**Working scope:** Begin with P0 only. Implement P1 or P2 only after Jernic reviews the P0 preview and explicitly authorises the next phase. Do not deploy, push or commit without permission.

## P0 — recruiter-facing improvements, without redesign

### 1. Homepage positioning
- Replace the misleading/ambiguous "software engineer turned product designer" positioning with:
  - Main headline: **Designing at the intersection of people, technology and business.**
  - Supporting line: **Product designer with a background in frontend engineering and business analysis.**
- This is aspirational professional positioning, not a claim that Jernic's current Accenture title is Product Designer. Keep actual employment titles accurate on About and case studies.
- Keep personal photography, existing type, handwritten touches and visual style; tune spacing rather than redesigning.
- Make the existing Selected Work CTA easy to identify and navigate to. Reduce excessive desktop hero height if needed so the next section is visible near the fold; do not force a fixed viewport height or sacrifice mobile legibility.
- Keep the homepage's existing three live project cards for now, in this order: CheckMate, project-a* (enterprise recruitment), BarbeQueue. Later, after Food for Good is ready, place that project second and project-a* third, with BarbeQueue still accessible through All Works. Keep All Works chronological unless existing logic requires correction.
- Acceptance: clear headline and supporting text, working CTA, intended featured order, coherent mobile and dark mode, no lost routes.

### 2. CheckMate — foreground design decisions and verified outcomes
Existing route: /work/checkmate (verify).
- Put an at-a-glance overview near the beginning: academic/team project, Jernic's personal frontend and UI/UX contribution, platforms (Telegram bot, browser extension, web), and selected verified outcomes. Use existing layout components; avoid a wall of metrics.
- Candidate facts from the existing published case study, to cross-check against local source/evidence:
  - User-friendliness rating: 4.8/5, rounded from 4.76, based on 25 responses (20 rated 5, four rated 4, one rated 3). 80% is the top-rating share, not overall satisfaction.
  - 0% drop-off on the specific final Telegram bot usability task, not the whole product or every task. The earlier long-response prototype task showed 32% drop-off / 68% success; verify that comparisons are valid and describe the tested tasks.
  - Team award: first place, Dell Technologies Cloud Native Experience Award (2025). Verify the published award wording.
  - Survey: 31 participants aged 18–35; 77% rated credibility important/extremely important; 19% always analysed credibility/sentiment/emotions; 17/31 (55%) selected Telegram. Verify the exact question wording before reusing.
  - Extension task: 96.2% success and 41.3% misclicks, if the original task data supports these values; preserve the nuance that completion did not mean friction-free use.
- Prioritise how evidence informed decisions and iterations (e.g. long bot responses and task handoff) rather than restating research methodology.
- Keep prototype/test-stage limitations and team attribution. No invented production adoption or retention metrics.
- Acceptance: role and strongest scoped outcomes readable near top, claims agree with existing evidence, no misrepresented ownership, existing visuals preserved.

### 3. project-a* — enterprise recruitment workflow
Existing route: /work/project-c-accenture (verify; keep URL).
- Clarify the public-facing title/description while preserving the anonymised project identity. Proposed title: **Bringing parallel reference checks into an existing HR platform.**
- Frame as enterprise business analysis, workflow improvement, requirements and test coverage. Do not claim Jernic was the sole designer, owned the whole product, or conducted direct end-user interviews. The current site may label the role Product Analyst; confirm whether this is a project role or should be replaced by the official Business Analyst title.
- Place concise role, context, constraints, and verified outcomes near the top:
  - 99% SIT/UAT test-case pass rate (test-stage result; the remaining 1% exposed a system limitation requiring follow-up). Do not imply production impact or that all tests passed.
  - ~2,270 monthly users refers to the wider platform estimate, not measured users impacted by this feature. Only retain it if the source confirms the wording.
  - 20 stakeholder groups refers to workflow variants/groups, not measured direct end-user impact. Verify before retention.
  - Existing narrative references seven months open before handover, then two months under Jernic's involvement; confirm that context before using either duration.
- Explain the actual problem, parallel workflow, Jernic's contribution and validation. Retain existing anonymised visuals and disclosures. Do not add client-specific detail or production screenshots.
- Acceptance: title communicates problem clearly, scope/role and test evidence are accurate, confidentiality is maintained, original route works.

### 4. BarbeQueue — honest foundational project
Existing route: /work/barbequeue-google-ux-certificate (verify).
- Clearly label the 2023 Google UX Certificate course concept; solo work, prototype, one iteration where supported. No shipped impact.
- Keep the strongest concrete research evidence where it helps explain design choices. Existing reported sample: seven participants; 5/7 wanted time under five minutes, 4/7 wanted multiple options, 6/7 wanted cash on delivery. Verify question wording and denominators before reuse.
- Add or refine an early role/context summary only where missing. Avoid a large redesign.
- Acceptance: clear educational scope and concise content, existing project accessible on homepage and All Works.

### 5. About
- Preserve the local, personal opening ("boy ah, this one how to use ah?") and photographs.
- Add a brief current-work paragraph, if appropriate: Jernic works on enterprise products as a business analyst at Accenture, with an Information Systems background and experience in frontend development and UX design. Confirm current role/employment and degree wording.
- Where the phrase "visually handicapped" appears, use "people who are blind or have low vision" if it accurately preserves context.
- Only add a résumé link if a current, public-safe résumé already exists and Jernic has approved its publication. Never embed personal contact details copied from a private résumé.
- Acceptance: human voice preserved, professional narrative more explicit, no new private information.

### 6. P0 checks and review gate
- Run available build/lint/typecheck/test scripts with the existing package manager.
- Check desktop and mobile homepage, all affected project routes, About, All Works, and light/dark modes. Check keyboard/focus, heading hierarchy, skip link, alt text, critical image loading and browser console if local preview is available.
- Preserve existing motion identity while respecting reduced-motion preferences. Address small obvious regressions introduced by the P0 edits; record broader performance/accessibility tasks for P1.
- Report code diff and any content/metric discrepancies. Leave unverified claims unchanged or flag for confirmation; do not silently invent or upgrade them. Ask Jernic to review before any next phase.

## P1 — case study craft, readability and accessibility

Only after P0 review.

- CheckMate: consider replacing the slide-like hero with a composition of real existing screenshots across its three platforms. Use actual repo assets; if missing, request them rather than generating false product imagery.
- Show decision-led annotated UI close-ups and before/after comparisons using real evidence. Show loading, empty or error states only if real artefacts exist. Reduce oversized raw survey screenshots by summarising verified data in accessible text or charts, keeping the original evidence available. Do not compare unrelated survey questions as if equivalent.
- project-a*: consider a concise anonymised before/after workflow diagram: prior manual outreach vs automated initiation and independently progressing screening/reference activities, limited to what the source supports. Label reconstruction and avoid proprietary UI imitation.
- Improve case-study section navigation only if the existing long-form layout benefits; retain mobile reading flow and semantic headings.
- Audit image/video loading: correct above-fold priority, responsive sizes, real poster assets if available, stable aspect ratios. Avoid unnecessary animations and loading blanks. Investigate dark-mode contrast in challenge panels, focus and reduced-motion behaviour. Measure rather than claim performance gains.
- Validate a representative desktop/mobile/light/dark matrix and report actual findings.

## P2 — expand evidence portfolio

### Food for Good (priority)
- Check whether an existing food-for-good MDX draft and approved assets are already in the repository. If missing, ask Jernic for them rather than writing from guesses or recreating the UI.
- Academic team prototype, 2023. Dates vary between Aug–Nov and Aug–Dec; confirm. Team size reported as 4–5; confirm exact size if stated.
- Jernic personally led visual design direction/system, wireframes and mockups; research and testing were collaborative. Five informal peer interviews and a 30-participant usability experiment are reported. Do not invent results, quotes, or measured waste reduction. No evidence of a real-world launch.
- Use existing MDX components and authentic screenshots/prototype assets, with a concise decision-led case study. Once approved and ready, update featured order per P0.
- Later candidates: Food Allergen Assistant and Maple internship. Gather source evidence and ownership first; do not publish automatically.

## Definition of done
- Each approved phase is implemented as a small, maintainable set of changes, verified locally where tooling permits.
- No routes broken; content, visuals, themes and accessibility are coherent.
- Unverified claims, missing assets and decisions needing approval are recorded.
- Jernic has reviewed the local preview and diff before any publishing action.
