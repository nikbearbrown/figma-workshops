# Editorial feedback: Figma Workshops

**Reviewer:** Grok Bot, acting as editor  
**Date:** December 7, 2026 (America/New_York)  
**Scope:** Entire `nikbearbrown/figma-workshops` repo at `12d580c` on `main`. Feedback only. This file is the only change proposed here; nothing else was edited.

**How I reviewed:** Read every Markdown, HTML, CSS, JS, CSV, and JSON file, plus `workshops/_build/build.py`. Ran `python3 workshops/_build/build.py --check` (passed). Checked all unique HTTP links (HEAD, then GET on failures). Rechecked current Figma Help and Developer docs, O*NET Hot Technologies for Figma, and the Design Theater abstract against cited claims. Computed WCAG contrast for the deck palette.

**How to use this file:** Each item has an ID. Accept or reject them one at a time. For anything under `workshops/01-*`, `02-*`, or `03-*` that is generated (course `README.md`, `index.html`, `slides/`, `labs/*.html`, `handouts/`, `notes/facilitator.md`, `deck.css`, `deck.js`, and most `labs/*.md`), edit the **source** listed in the item, then rebuild with `python3 workshops/_build/build.py`. Do not hand-edit those generated copies or the next build will overwrite you. Hand-authored sources include the three `notes/overview.md` files, Workshop 3's `kit-return-lab.md` and `learning-facilitator.md`, everything under top-level `notes/`, `evidence-inventory.md`, `game-engine-handoff.md`, and the loose workshop exercises at `workshops/*.md`.

---

## Verdict

Use this kit as a **strong teaching draft**, not as a session you can run unchanged. The argument is clear, the evidence hygiene is unusually careful, and the 20-minute shared opener / 60-minute lab / 10-minute discussion structure is teachable. The MCP-versus-Make distinction is current, the Education-plan caveats are mostly right, and Workshop 3's refusal to overclaim "learning" from a single fresh case is exactly the right standard.

I would **not** put a live cohort in the room until the must-fix items are resolved. The highest-priority problems are a dead Figma Help link in the shared opener, a Workshop 3 answer-key link that can appear on a screenshared lab slide, a Workshop 3 five-minute contrast that lives only in a side note the presenter deck never cues, a split between "bring your own work" and "follow this fixed starter," and a Workshop 2 website prompt that names the real COE committee redesign after the repo itself forbids that.

Suggested order: accept or reject the must-fix items, then S1–S7 (run-of-show and missing teaching assets), then the rest.

| Priority | Count | IDs |
|---|---|---|
| Must-fix | 5 | M1–M5 |
| Should-fix | 16 | S1–S16 |
| Nice-to-have | 8 | N1–N8 |

---

## Must-fix

### M1. Dead "Figma MCP setup" link in the shared opener

- **Where:** `workshops/_build/source/shared-opening.md:33` (copied to `workshops/01-educators-and-students/notes/shared-opening.md:33`, `workshops/02-design-assistant/notes/shared-opening.md:33`, and `workshops/03-learning-experience-design/notes/shared-opening.md:33`).
- **Problem:** The "Figma MCP setup" URL uses article ID `39216419318551` and returns **404** ("The page you were looking for doesn't exist"). The same title exists and returns 200 at article ID `32132100833559`, which is already used correctly in `evidence-inventory.md:37` and `notes/note-01-evangelism.md:13`. This is in the "Links to show" list for the first 20 minutes of every workshop.
- **Proposed change:** In `workshops/_build/source/shared-opening.md` line 33, replace the setup URL with `https://help.figma.com/hc/en-us/articles/32132100833559-Get-started-with-the-Figma-MCP-server`, then rebuild so the three course copies update. Leave the write-to-canvas Help article as is (it returns 200).

### M2. Workshop 3 answer key is linked from the room-lead lab decks

- **Where:** Source: `workshops/_build/build.py:57`. Generated: `workshops/03-learning-experience-design/labs/feedback.html`, `labs/access.html`, and `labs/evaluation.html` (each file is one minified line; the setup slide includes the link text "Facilitator examples and scoring (do not reveal the key early)" pointing at `../notes/learning-facilitator.md`). The key itself is at `workshops/03-learning-experience-design/notes/learning-facilitator.md:22-32`, including the fresh-case answer "Tag present; latch intact; handle scuffed. → Shelf."
- **Problem:** The README correctly says "Do not show the key or fresh case early" (`workshops/03-learning-experience-design/README.md:31`). The generic facilitator guide even tells the lead not to reveal it. But the **lab deck the room lead is expected to screenshare** links to the key on the setup slide. One click, or a visible URL, leaks the fresh case. Participant handouts correctly omit this link; keep that behavior.
- **Proposed change:** Stop adding the facilitator-key link to lab HTML. In `build.py`, remove or gate the `if n=='03': supplemental+=...` line so it does not appear on slides. Point room leads to the key only from `README.md` and from `notes/facilitator.md`, with a line such as: "Open `notes/learning-facilitator.md` on a second device, not in the shared deck. The fresh-case row is for scoring after the learner commits." Rebuild.

### M3. Workshop 3's five-minute contrast is missing from the materials the presenter actually clicks through

- **Where:** Specified in `workshops/03-learning-experience-design/notes/overview.md:74` and `notes/learning-facilitator.md:3-8`. Absent from `workshops/03-learning-experience-design/slides/lecture.html` (source: `workshops/_build/build.py:38-47`, which builds one shared opener for all three workshops) and from the generic lab timing string at `build.py:55-56`.
- **Problem:** The 90-minute plan starts the unique Workshop 3 work at 0:20–0:30 with a five-minute predict-and-reveal contrast, then drafting. The lecture deck ends at "Go to your breakout lab." The lab decks start at "Open the handout and starter" and print a generic 0–8 / 8–30 / 30–45 timing that does not mention the contrast. A presenter who follows the slides will skip the only live demonstration of the workshop's thesis.
- **Proposed change:** Either (a) add a Workshop 3-only lecture slide after the shared opener, titled along the lines of "Who did the deciding?", with the practice case visible and the answer hidden, plus presenter notes that point to `learning-facilitator.md#five-minute-opening-example-after-the-shared-primer`; or (b) make that contrast the first slide of every Workshop 3 lab deck, with a 0:20–0:25 / 0:25–0:50 timing that matches the overview. Do not put the fresh-case facts on that slide.

### M4. Workshop 1 says "bring your own work," but the labs only run a fixed starter

- **Where:** Thesis and pre-work: `workshops/01-educators-and-students/notes/overview.md:5`, `:9`, `:13-15`, and `:50-51` ("Bring one thing you made this semester"). Packaged labs: `workshops/_build/workshops.json:9-48` and the generated handouts under `workshops/01-educators-and-students/handouts/`, which all say "Run this when the lead does" with one canned prompt. Course README: `workshops/01-educators-and-students/README.md:19` ("participants run the same prompts and make their own result").
- **Problem:** The evangelism case in the overview is that people improve something they already made and honestly compare it with their usual tool. The teachable kit instead has everyone follow the same fictional completion-rate or club-homepage starter. Both are defensible, but they are different workshops. As written, an instructor cannot tell whether to ask for student artifacts or to ignore the pre-work and use the handout.
- **Proposed change:** Pick a default and say it once in the course README and at the top of each handout. Suggested wording:

  > **Default in the room:** everyone uses the starter in this handout so the lead can pause on the same prompt. If a participant brought their own artifact, they may substitute it after the first shared draft, provided the source is public or fictional and every number still traces to that source. The compact 60-minute run uses the starter only.

  If the "own artifact" path is kept, add one sentence to the pre-work email (see N4) and a fallback starter for anyone who arrives empty-handed.

### M5. Workshop 2 website track names the real COE committee redesign

- **Where:** `workshops/_build/workshops.json:58-59` ("Use the COE AI committee redesign case. Classroom wireframe links: AI guidance, Education accounts, Workshops, Contact."). Generated: `workshops/02-design-assistant/labs/website.md:3` and the matching lab/handout HTML.
- **Problem:** `evidence-inventory.md:8-9` says the original and redesigned COE Committee on AI boards are **not verified**, "Do not infer a visual change from a title, or publish the board links. The repo's demo uses a fictional substitute." `notes/committee-site.md:16` is titled "Fictional fixture: no actual Northeastern policy." The website starter reintroduces the real committee name without the fictional label, which is exactly the slip the inventory warns against.
- **Proposed change:** In `workshops.json`, replace the starter sentence with something like:

  > Use this fictional classroom committee homepage, not a live university site. Labels only: AI guidance, Education accounts, Workshops, Contact. Task: find where to start with a Figma Education account. Labels do not establish real eligibility or URLs.

  Rebuild so `labs/website.md`, `labs/website.html`, and `handouts/website.html` pick it up. If you want the fuller fixture, point the room lead to `notes/committee-site.md` and keep the word "fictional" in the participant-facing starter.

---

## Should-fix

### S1. Almost no starter files exist for the live Figma path

- **Where:** Compact agendas say "The facilitator prepares starting files in advance" (`workshops/01-educators-and-students/notes/overview.md:58`, and the same sentence in the Workshop 2 and 3 overviews). Shared opener: `workshops/_build/source/shared-opening.md:8,15,28` ("Show a slide with its point buried…", "Show a simple wireframe…", "Use pre-opened screenshots or an instructor-operated file"). The only data files in the repo are the two tiny CSVs under `workshops/completion-rates-*.csv` and `workshops/01-educators-and-students/starters/`. There are no `.fig` files, Community file links, or screenshots.
- **Problem:** A paper or text route is documented and is the right fallback. But a first pilot that hopes to show MCP or Make cannot be rehearsed from this repository alone. The lecture can limp along on the typographic before/after cards already in the HTML, and it should; the live path still needs a disposable file.
- **Proposed change:** Add a "Starter files" section to each course README with: (1) a Community or team-file link to a disposable duplicate, or a checked-in screenshot packet for the opener; (2) one starter frame per track; (3) the explicit label "not a live participant result." Until those exist, change "the facilitator prepares starting files in advance" to "starter Figma files are not in this repo yet; use the text or paper route, or a file the facilitator prepared separately."

### S2. Lab prompts never say where to paste them

- **Where:** Every handout "Draft prompt" / "Revision prompt" textarea, generated from `workshops/_build/workshops.json` and `build.py:63-65`. Example: `workshops/01-educators-and-students/handouts/slides.html` ("Draft one slide with a takeaway headline…").
- **Problem:** The prompt is a good instruction, but a first-time participant will not know whether it goes to Claude Code, Codex, Figma Make, the Figma agent, or a manual edit. Workshop 1 also promises "nothing to install" (`overview.md:9`) while the mechanism is "a design assistant working through the Figma MCP." The handout should name the intended path and the fallback in one line.
- **Proposed change:** Add a short preface above the draft prompt on every handout, generated from the build:

  > **Where to run this:** If the room lead is driving a connected assistant, paste the prompt into that client aimed at the duplicate file they named. If you have no connection, do the same steps on paper or in a blank Figma frame and label the route "manual." Do not spend Education AI credits on Make unless the lead says to.

### S3. Workshop 2's research note and its course kit disagree on how many tracks to run

- **Where:** `workshops/02-design-assistant/notes/overview.md:135` ("Run two or three lanes in the first pilot, not six… Website, app and dashboard cover the widest slice."). Course README and lecture offer all six: `workshops/02-design-assistant/README.md:21-27` and `slides/lecture.html`.
- **Problem:** This is good advice buried in the long research overview, while the student-facing kit presents six rooms as equally available. A producer reading only `index.html` or the README will try to staff all six.
- **Proposed change:** Put the constraint in the generated course README, just under the track table:

  > **First pilot:** staff Website, App or internal tool, and Dashboard only. Keep the other three tracks in the folder, but do not open those rooms until each toolchain has had a dry run.

### S4. Generic lab timings do not match the overview agendas

- **Where:** Same timing paragraph is injected into every lab and handout by `workshops/_build/build.py:55-56`: "Standard lab (60 min): 0–8 open starter… 8–30 build along; 30–45 peer test; 45–55 revise and rerun; 55–60 share and save." Contrast Workshop 3's own agenda at `overview.md:74-77` (10 minutes to align including the contrast, 20 to draft, 20 for the peer run, 10 to revise) and Workshop 2's judging block at `overview.md` (draft, partner walk, refine).
- **Problem:** The generic clock will cut Workshop 3's peer-run-and-fresh-case short and never schedules the contrast. Workshop 2's six-step judging routine also does not fit a 15-minute "peer test" box if taken literally.
- **Proposed change:** Keep a shared default for Workshops 1 and 2, but give Workshop 3 its own generated plan string that matches `overview.md`. Add one sentence to Workshop 2 handouts: "Use the judging card; you are not expected to finish all six checks."

### S5. The judging instruments are not on the handouts

- **Where:** Workshop 1 three-question check: `workshops/01-educators-and-students/notes/overview.md:67-73`. Workshop 2 judging routine: `workshops/02-design-assistant/notes/overview.md:164-172`, which also points at `workshops/frictional-evidence.md`. Workshop 3 ten checks: `workshops/03-learning-experience-design/notes/overview.md:48-60`. None of these appear in the generated handouts.
- **Problem:** Participants in the room will have the handout, not the research overview. The checks that make the workshops distinctive will be used only if the room lead remembers to read them aloud.
- **Proposed change:** Print the three-question check (Workshop 1), a shortened judging card (Workshop 2), and the reveal-gate / parity / bypass checks (Workshop 3) as a short list in section 3 of each handout. For Workshop 2, also copy `workshops/frictional-evidence.md` into that course folder, or link it relatively from the handout.

### S6. Course `index.html` links to Markdown that a browser will not render

- **Where:** Each course `index.html` links to `notes/facilitator.md` and `README.md`. Lab decks also link to `labs/*.md` worked examples and, for Workshop 3, to `notes/kit-return-lab.md`.
- **Problem:** The README says "open `index.html` in a browser. It links everything needed to run the workshop. No server is required." Clicking those links from `file://` usually downloads or shows raw Markdown. Facilitator notes and worked examples are then harder to use mid-session than the HTML decks.
- **Proposed change:** Either generate a simple `notes/facilitator.html` (and worked-example HTML is already partly covered by the lab decks), or change the sentence in the course README to: "Open `index.html` for the map and decks. Facilitator notes and research overviews are Markdown; open them in your editor or on GitHub."

### S7. The "standalone course folder" claim is only partly true

- **Where:** `workshops/README.md:12` ("Each folder is independently usable after downloading it."). Workshop 1 overview points at `workshops/evidence-first-slide.md` via a `blob/main` URL (`overview.md:42`). Workshop 2 overview points at `frictional-evidence.md` and `spec-edit-rehearsal.md` the same way. Those files, and the top-level `notes/`, are not inside the course folders.
- **Problem:** Someone who downloads only `workshops/01-educators-and-students/` loses the evidence-first exercise the overview calls "the right practice" for publication figures, and all links to Notes 1–4 go to GitHub `main` rather than to a local file.
- **Proposed change:** Either package the referenced exercises and a short "series notes" subset into each course folder, or soften the sentence to: "Each folder has the decks, handouts, and facilitator guide needed to run the timed session. Background notes and optional rehearsals live at the repo root and on GitHub."

### S8. Workshop 2 is named two different things

- **Where:** Official title everywhere in the course kit: "Figma as a design assistant for any job." In the comparison table at `workshops/01-educators-and-students/notes/overview.md:21`: "Workshop 2: AI readiness." Status line at `workshops/02-design-assistant/notes/overview.md:3`: "AI readiness for STEM and non-design work."
- **Problem:** "AI readiness" is the note's theme, not the workshop's public name. In a table meant to tell the three workshops apart, the wrong name is confusing.
- **Proposed change:** In the Workshop 1 comparison table, use "Workshop 2: Design assistant for any job" and, if useful, add "AI-readiness theme" in the audience row rather than in the title.

### S9. Workshops 1 and 2 carry Workshop 3-only facilitator instructions

- **Where:** `workshops/_build/build.py` facilitator template (the bullet appears at `workshops/01-educators-and-students/notes/facilitator.md:19`, and the same line in the other two copies): "Workshop 3: do not reveal the fresh case in the shared demo…"
- **Problem:** Harmless if read carefully, but it asks Workshop 1 and 2 leads to worry about a fresh-case key they do not have. It is a leftover of generating one facilitator file for all three courses.
- **Proposed change:** Keep the bullet only when building Workshop 3's `notes/facilitator.md`. For Workshops 1 and 2, omit it.

### S10. Stale Figma developer URL in the evidence inventory

- **Where:** `evidence-inventory.md:37`, link labeled "access and rate limits": `https://developers.figma.com/docs/figma-mcp-server/plans-access-and-permissions/`.
- **Problem:** That path is a client-side redirect to the canonical page `https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/`, which Workshop 2 already cites at `notes/overview.md:200`. The old URL still "works" in a browser but is the wrong citation to freeze.
- **Proposed change:** Update the inventory link to `…/rate-limits-access/` and keep the December 6, 2026 checked-on date, or add a "link updated" note.

### S11. Tighten the Design Theater wording

- **Where:** `workshops/02-design-assistant/notes/overview.md:31`.
- **Problem:** "Design Theater found that a quarter of tools' stated design rationales weren't implemented" is easy to read as "a quarter of the tools failed." The paper's abstract says: "On average, over 25% of user-facing design rationales are not implemented… Tools recognize roughly half of the UX principles embedded in prompts (mean = 0.54), with four of five tools implementing 6% or fewer functional principles." The "four of five… 6%" clause in the overview is fair; the "quarter of tools'" clause is ambiguous. I checked the abstract at `https://arxiv.org/abs/2607.22928` (title matches the citation). I did not re-read the PDF for the exact principle names "system-status, user-control and error-recovery."
- **Proposed change:**

  > Design Theater found that, on average, over 25% of user-facing design rationales were not implemented in the generated interface. Functional principles fared worst: four of five tools implemented 6% or fewer of the functional principles embedded in the tasks.

### S12. Explain `whoami` the first time it appears

- **Where:** `workshops/02-design-assistant/notes/overview.md:176`: "Every participant on a Full seat (check with `whoami`)."
- **Problem:** The tool is real — Figma's MCP docs list `whoami` as the account/plan/seat inspector, and the Help FAQ says to ask the agent to run it. A facilitator who has never used MCP will think this is a shell command.
- **Proposed change:** "Every participant needs a Full seat to write outside their drafts. In a connected MCP client, ask the assistant to run the Figma `whoami` tool; it reports the signed-in email, plans, and seats." Also note, as the same docs do, that a Dev seat can write in drafts only.

### S13. Skill names are inconsistent in Note 1

- **Where:** `notes/note-01-evangelism.md:21,25` uses "Figma Webdesigner" and "Figma Appdesigner." Root README and `workshops/_build/related-skills.md:5-6` use "Figma Web Designer" and "Figma App Designer."
- **Problem:** Small, but these are product names in a document meant for a Figma advocate.
- **Proposed change:** Use "Figma Web Designer" and "Figma App Designer" in Note 1, matching the README.

### S14. Two DOI links fail through `doi.org`'s HTTP redirects

- **Where:** `workshops/03-learning-experience-design/notes/overview.md:24` (`https://doi.org/10.3389/fpsyg.2017.00193`, Gramann et al.) and `:25` (`https://doi.org/10.1207/s1532690xci0201_3`, Sweller & Cooper).
- **Problem:** `doi.org` redirected both to **http** publisher URLs, which returned HTTP 500 from this environment. The Gramann paper loads at the HTTPS Frontiers URL `https://www.frontiersin.org/journals/psychology/articles/10.3389/fpsyg.2017.00193/full` (200, title matches). The Sweller link is probably fine in a browser but is fragile as a bare DOI. Other publisher DOIs (PNAS, Sage, ACM) were blocked by bot checks here; I am not calling those dead.
- **Proposed change:** Keep the DOI if you want a stable identifier, and add the working publisher URL next to Gramann. For Sweller, add the Taylor & Francis HTTPS URL as a second target if you confirm it in a browser.

### S15. Public teaching kit still has no license file

- **Where:** `README.md:34` already says "No reuse license has been assigned." The GitHub repo is public, `license: null`, and there is no `LICENSE` file.
- **Problem:** The disclosure is honest. For a kit you may hand to Figma or to other instructors, the absence will still block reuse. Workshop 2's own preflight (`overview.md:178`) makes the same point about the companion skill repos.
- **Proposed change:** Either add a `LICENSE` (and a short "you may" / "you may not" line in the root README), or leave the current sentence and add a `LICENSE` file that states "All rights reserved; no reuse license yet" so the legal fact is visible in the GitHub license slot. I am not recommending a specific license.

### S16. The Tuesday brief will be stale as of tomorrow

- **Where:** `notes/tuesday-brief.md:1` ("discussion brief for Tuesday, December 8"). Today is Monday, December 7, 2026.
- **Problem:** After the meeting, the file will read as if the conversation is always next Tuesday. It is otherwise a clear brief.
- **Proposed change:** After the meeting, retitle it "Discussion brief for December 8, 2026" and add a one-line status ("used in the advocate conversation" or "superseded"). No need to change the asks themselves in this pass.

---

## Nice-to-have

### N1. Prefetch or drop the live Google Fonts request

- **Where:** `workshops/_build/deck.css:1` (`@import url('https://fonts.googleapis.com/css2?family=Lato:…')`), copied into each course `deck.css`.
- **Problem:** Offline or font-blocked rooms fall back to Arial, which is acceptable. The import is a third-party network request on every local open. Contrast of the palette itself is fine (Northeastern red `#C8102E` on white is about 5.9:1; body text and links pass WCAG AA).
- **Proposed change:** Keep Lato, Arial, sans-serif as the stack, but self-host the woff2 files in the course folder, or write the `@import` so Arial is used first when the network is down. Not blocking.

### N2. One distinctive lecture beat for Workshop 3

- **Where:** `workshops/_build/build.py:38-47` builds the same nine-slide opener for all three workshops; only the title, intro line, and breakout list change.
- **Problem:** Intentional, and mostly right. For Workshop 3, though, the first 20 minutes never state "design for learning, not just for use." See also M3.
- **Proposed change:** If you accept M3's extra slide, that is enough. If not, change only the Workshop 3 title-slide intro and the 3–7 minute example to a predict-versus-reveal contrast, and leave Workshops 1 and 2 as they are.

### N3. GitHub Pages, or a clearer "you must download" note

- **Where:** The repo has `has_pages: false`. Root `README.md:15` already says to review outlines on GitHub and open `index.html` after cloning.
- **Problem:** Clicking a course folder on GitHub shows source files, not the deck. That is correctly described, but people will still click `index.html` on GitHub and get a raw file.
- **Proposed change:** Optional: enable GitHub Pages from `/workshops` or a `docs/` copy so `index.html` can be previewed. Otherwise add "GitHub's file view will not present the slides" to line 15.

### N4. Write the pre-work email Workshop 1 already promises

- **Where:** `workshops/01-educators-and-students/notes/overview.md:47-51` ("Pre-work (one email, a week ahead)").
- **Problem:** The bullets are right (verify Education early; bring one artifact) but there is no copy-paste email, and verification timing is the most likely opening failure.
- **Proposed change:** Add `notes/prework-email.md` with a short message: apply at the Education link, use `@northeastern.edu` rather than `@neu.edu` if you are at Northeastern, bring one artifact or expect to use the starter, and do not buy credits.

### N5. A five-line glossary for first-time Figma users

- **Where:** No glossary exists. Auto layout, components, variants, variables, and Dev Mode are almost unmentioned in the teaching kit (variables appear in the Godot handoff and in MCP write-ups, not in the opener).
- **Problem:** That matches the "start from the work, not a product tour" thesis, which I would keep. A participant who has never opened Figma may still need names for the objects on screen.
- **Proposed change:** One optional slide or a box in the shared opener: Frame, component/variant, auto layout, variables, prototype, Make, MCP, Education plan. No need to teach them as skills in Workshop 1.

### N6. Confirm or hedge Note 4's "text files up to 1MB" figure

- **Where:** `notes/note-04-figma-make-vs-mcp.md` table, "Book-scale context" row.
- **Problem:** I reconfirmed "up to 10 files per prompt," "Starter and Education plans: 30 attachments," and "PDFs have a maximum file size limit of 5MB" from [Figma's attach-files article](https://help.figma.com/hc/en-us/articles/31304529835671-Attach-files-to-a-prompt-in-the-Figma-agent-and-Figma-Make). I did not see "text files up to 1MB" in the excerpt I retrieved. Image limits are now 25MB (Starter) / 50MB (paid and the Figma agent), which the note does not mention.
- **Proposed change:** Re-read that Help article and cite the text-file cap only if it is still there; consider adding the image-size limits if instructors will attach screenshots.

### N7. Duplicate CSVs and leftover build names

- **Where:** Identical CSVs at `workshops/completion-rates-*.csv` and `workshops/01-educators-and-students/starters/`. Stale names in `workshops/_build/workshops.json:6,54,122` (`workshop-01-educators-and-students.md`, etc.) and temporary paths `workshop-03-kit-return-lab.md` / `workshop-03-facilitator.md` inside `build.py:52,57,126`.
- **Problem:** The build rewrites those temporary paths before writing course files, and `--check` passes. They will confuse the next person who edits the generator.
- **Proposed change:** Point `workshops.json`'s fourth field at the real `notes/overview.md` paths or drop the unused field. Use the final relative paths in `build.py` instead of rewrite rules. Keep one canonical CSV location if you like; this is cleanup, not a teaching bug.

### N8. Trim the related-skills list on Workshop 3

- **Where:** Generated into every course README from `workshops/_build/related-skills.md`, including `workshops/03-learning-experience-design/README.md:33-45`.
- **Problem:** Godot, infographics, and flowchart skills are a long walk from a kit-return practice sequence. The list is accurate and clearly labeled optional.
- **Proposed change:** In Workshop 3, keep a shorter pointer: "Companion Figma skills for the series live in the root README. This workshop can be run with paper cards."

---

## Per-file notes

Items already listed above are referenced by ID rather than repeated.

### `README.md`

Clear, short, and correctly labeled as a teaching draft. The format line (line 5) and the "not reports of participant outcomes" sentence (line 15) should stay. The related-skills list (lines 18-30) is useful at this level. Credits (line 34) already decline a Northeastern or Figma endorsement and decline a license; see S15. Consider a one-line pointer to `notes/README.md` and to `workshops/_build/` so a future editor knows where to change the kit.

### `workshops/README.md`

Fine as a map. Soften or qualify line 12 (S7).

### `workshops/_build/build.py`, `workshops.json`, `worked-examples.json`

This is the real source of the teaching kit, and it is more disciplined than it looks: one opener, 13 labs, 13 handouts, internal-link checks, and a `--check` mode. The clipboard fallback on `file://` (select-and-copy when the Clipboard API is blocked) is the right behavior. Fix M2, S4, S9, and N7 here. The in-memory combined `index.html` from the earlier single-kit layout is no longer written to disk; that is fine, but the stale `workshop-0X-*.md` paths in the JSON are leftover from that layout.

### `workshops/_build/source/shared-opening.md` and `shared-debrief.md`

The opener is the best short explanation of MCP versus Make in the repo. Keep the SheerID / `@northeastern.edu` caution; it is appropriately hedged. Fix M1 here. The debrief (10 minutes, no new work, unfinished work welcome) is right and should remain shared.

### `workshops/01-educators-and-students/`

The overview is the right length and the three-question check is the right weight for a first contact. The "don't build it on Figma AI credits" and "Education user can publish one Figma Sites file, with no custom domain" notes are consistent with current Help Center language (Education includes one published site; custom domains are documented for Professional, Organization, and Enterprise only). Address M4, S1, S2, S5, and N4. The evidence-first figure practice is the right instinct; package or qualify it (S7).

### `workshops/02-design-assistant/`

The overview is the intellectual center of the series, but it is also a research memo living next to a 90-minute lab. An instructor who needs the run of show can get lost before they reach the agenda. Consider a three-line "If you are teaching tomorrow, read this, the facilitator guide, and one handout" at the top, and leave sections 1–3 for pre-reading. The O*NET table (lines 53-67) matches the current [Hot Technologies: Figma](https://www.onetonline.org/search/hot_tech/example?e=Figma) page when rounded the same way (I rechecked the occupation percentages on December 7, 2026). Address M5, S3, S5, S8, S11, and S12. The "don't pick a fight with Make" positioning is the right tone for the advocate conversation.

### `workshops/03-learning-experience-design/`

The overview and `kit-return-lab.md` are the strongest pedagogical writing in the repo. The table of learning-science findings, with a "what not to infer" column, should be protected in any edit. `learning-facilitator.md` is the right place for the key; M2 is about how it is linked, not about the key existing. Address M2, M3, S4, and N2/N8. The three tracks (feedback, access, evaluation) are a good split, but they all use the same kit-return policy, so a room of three tracks is really three lenses on one case — say that out loud in the README so producers do not expect three unrelated labs.

### `workshops/evidence-first-slide.md`, `three-state-rehearsal.md`, `spec-edit-rehearsal.md`, `frictional-evidence.md`

These are careful, portable, and correctly labeled fictional or unverified-in-Figma. The evidence-first arithmetic is right (B goes from 24/40 = 60% to 24/48 = 50%; combined 42/68 ≈ 61.8%; do not average the two percentages). They are currently easier to miss than they should be (S7). The Spec rehearsal's Education-beta caveat and the "Markdown works offline" fallback are right.

### `notes/note-01-evangelism.md` through `note-04-figma-make-vs-mcp.md`, `tuesday-brief.md`, `use-case-matrix.md`, `committee-site.md`

Strong briefing set for the advocate conversation. Note 4's "two tools, two jobs" frame is the one I would lead with. The use-case matrix's "use the simpler tool when it wins" rule is already echoed in Workshop 1 and should stay. `committee-site.md` should be the named source for any committee example (M5). See S13 and S16. `claude-code-research-prompt.md` is clearly labeled as a research assignment, not a live-write permission; keep that label.

### `evidence-inventory.md` and `game-engine-handoff.md`

These do the unglamorous work of saying what was and was not actually checked. Keep them. Update the stale rate-limits URL (S10). The Godot / Unity / Unreal table is appropriately modest ("No such Unity/Unreal import has been tested"; Godot docs and Unity / Unreal documentation links resolve).

### Decks (`deck.css`, `deck.js`)

Keyboard navigation, skip-hidden slides, `prefers-reduced-motion`, print styles, and focus outlines are in good shape. I did not find a contrast failure in the core palette. See N1 for fonts. Generated HTML is minified to a single line, which is inconvenient in GitHub review (N7-adjacent); pretty-printing is optional.

---

## What I could not check

- **Live Figma UI, MCP writes, Make, or Education-plan enrollment.** I checked current documentation, not a signed-in Education seat or a live `use_figma` write. I cannot confirm the "some users saw [Education AI credits] cut on December 1" anecdote in Workshop 1's overview; the Help Center still says Education credits are assigned per person, reset monthly, and do not roll over, and that extra credits are a paid-plan purchase.
- **`https://www.figma.com/education/apply`.** Official apply URL, already paired with a working Help article. Requests from this environment got a 403 bot block. Please click it once in a browser before the session.
- **Paywalled or bot-walled papers.** ACM (CHI 2026), PNAS (Bastani et al.; Deslauriers et al.), Sage (Soderstrom & Bjork; Roediger & Karpicke), and Taylor & Francis (Sweller & Cooper) did not return readable full text here. I did not re-verify the Bastani "17% below control (relative, not percentage points)" figure against the PDF. The Design Theater abstract and the O*NET percentages did check out, with the wording caveat in S11.
- **Companion skill repos** (`figma-webdesigner`, `figma-appdesigner`, and the others). They exist and are public. I did not audit whether they are still "early," whether they require Python 3.10+, or whether only `figma-to-godot` has a license.
- **Projector and screen-reader runs** of the decks. Contrast math and code review only.
- **Teams and Zoom breakout behavior** on Northeastern's tenant. The two how-to links resolve to the right articles; the facilitator already says to rehearse with the actual account.

---

## Link-check summary

Internal Markdown and generated-HTML relative links in the course folders are intact (`build.py --check` passed; 130 Markdown relative links resolved). External links: one confirmed 404 (M1). One official URL blocked to bots (Education apply). Two DOI links fragile through HTTP redirects (S14). One developer docs URL that redirects to a new path (S10). The rest of the Help Center, developer, GitHub, O*NET, Microsoft, Zoom, Godot, Unity, Unreal, and open-access paper links returned 200, or 200 after a harmless redirect (Unity's UI Toolkit path has moved but still works).
