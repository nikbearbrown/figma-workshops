# Workshop 2: Figma as a design assistant for any job

**Status:** Rough draft, December 6, 2026. AI readiness for STEM and non-design work. Not yet run with participants.

**Summary:** Most tools are built by people who aren't designers, and a tool that works but can't be understood doesn't get used. In this workshop a non-designer brings a real system, gets several structurally different first drafts from rule-driven skills working through the Figma MCP, then does the part that can't be delegated: testing each draft against a real task, cutting what fails, refining one, and writing down why. Judgment is what's practiced and graded, not polish.

## Workshop description

Most tools are built by people who aren't designers, and a tool that works but can't be understood doesn't get used. In this workshop, participants bring their own system (data, a workflow, a schema, a site, an analysis) and use rule-driven skills with the Figma MCP to get several structurally different first drafts in minutes. The real work comes next: testing each draft against a task a real person must complete, checking what happens when things go wrong, rejecting what doesn't work, and refining one design with a written reason. Lanes cover websites, apps and internal tools, dashboards, system and agent diagrams, slides, and game UI. No design background is required. Judgment is what's practiced and assessed.

## The thesis

Every website, interface, dashboard and system diagram gets designed, either on purpose or by accident in the code. A rough first draft is now cheap. Give an agent your actual material (data, schema, workflow, existing site, users) and a rule-driven skill working through the Figma MCP turns it into several wireframes in minutes. Then the person tests each draft against a real task, throws out what doesn't work, refines what does, and writes down why.

Figma is the substrate: a canvas, components, variables, comments, and an MCP server that agents can read and write. The design expertise lives in the skills layered on top. Those skills encode pedagogy, heuristics and rulebooks, check their own output, and keep a decision trail. The human supplies judgment about this user, this task and this context.

## 1. Where the evidence supports this, and where it pushes back

### Many drafts is the right move, if they actually differ

Generating several drafts and choosing among them is the standard countermeasure to fixation. A CHI 2026 study comparing AI-assisted and manual UI design in Figma found that a single early AI draft could anchor participants and narrow what they explored. Several alternatives judged against a task is the fix.

The catch is that generators tend to converge. The Design Theater benchmark (Northeastern, 2026) found that different generative UI tools, given the same prompt, produced interfaces with narrow differences in visual appearance and layout. Five drafts that differ only in color is an illusion of choice.

So the skill has to force *structural* difference: different information architecture, different flows, different primary actions. figma-webdesigner's split between landing pages (one conversion goal) and hub homes (multi-audience routers) is this kind of forced divergence. Make it a rule across the family: no draft set ships unless the drafts differ in structure, and the skill says how.

### Non-designers need an instrument to judge with, not just permission

"The human looks at it and decides" is where the workshop succeeds or fails.

- Design Theater found that a quarter of tools' stated design rationales weren't implemented. Functional principles fared worst: four of five tools implemented 6% or fewer of the system-status, user-control and error-recovery principles embedded in the tasks. Non-expert reviewers are the least equipped to notice, because a missing error state is invisible in a picture.
- Niu and Wu (HCII 2026) found that non-design students used generative AI mainly to *produce* artifacts and much less for critique and decision-making.

The tools already carry part of the instrument: measured findings that cite rules (WCAG 2.2 and Nielsen in the web and app designers, indexed rulebooks in data-viz and slides, game UX rules in figma-to-godot), plus decision records. The workshop turns those into a short judging routine a chemist or a civil engineer can run (section 4).

### Don't tell Figma "Make can't do this"

Figma's own agent now takes custom skills and tools, and Figma's docs say skills package workflows without adding new capabilities. A Figma advocate will push back on "Make can't." They won't push back on this:

> Figma provides the canvas and a skills mechanism. What we bring is the domain layer: rulebooks, checks against those rules, write receipts, and decision trails, packaged for people who aren't designers.

That makes these tools a demonstration of Figma's architecture working as intended, a better position than competing with Make. [Note 4](https://github.com/nikbearbrown/figma-workshops/blob/main/notes/note-04-figma-make-vs-mcp.md) lays out where Make fits and what the skills add.

### What's missing: evidence that the expert layer helps

Nobody has shown yet that these skills produce more usable first drafts than Figma's agent alone, or than Claude with the bare MCP. A cheap test: take 6–8 briefs and generate drafts three ways (Figma agent alone; Claude + MCP without the skill; Claude + MCP + the skill). Score each draft on rule findings, functional states present, and whether a new person completes the task on the wireframe. The Design Theater tasks and scoring are a ready-made starting point, and the authors are at Northeastern. That's a demo for Figma and a paper.

## 2. Where Figma shows up in job postings

O\*NET's hot-technology data (Lightcast, US postings for calendar 2025) lists the share of each occupation's postings that mention Figma:

| Occupation | Postings mentioning Figma |
|---|---|
| Web and Digital Interface Designers | 37% |
| Art Directors | 24% |
| Special Effects Artists and Animators | 17% |
| Commercial and Industrial Designers | 15% |
| Graphic Designers | 11% |
| Web Developers | 4% |
| Writers and Authors | 1% |
| Marketing Managers | 1% |
| Software Developers | under 1% |

Employers ask designers for Figma. They almost never ask engineers for it, even though engineers ship interfaces, dashboards and diagrams constantly. That's the gap the workshop targets: design work happening without design assistance.

For Track 3 students, don't promise "employers want Figma." Promise "you'll ship things people can actually use." On a résumé the line is the outcome (task success, accessibility fixes, a decision you defended), with Figma as the means.

FigJam competes with Miro, Lucid and Excalidraw for diagrams in many engineering orgs. Figma's real advantage for engineers is that agents can read and write the same file through the MCP, in the same place as the interface. Teach that, not brand loyalty.

## 3. How each track would use Figma as a design assistant

Lanes refer to the tools in section 4. Centrality is a judgment of how often Figma would plausibly figure in the job, not a measurement. *Core* means daily, *regular* a recurring part of the work, *occasional* specific moments.

### Track 1: Creative

| Jobs | What they have to design | Design-assistant use | Lane | Figma centrality |
|---|---|---|---|---|
| Product, UX, UI, Interaction, Experience Designer; Design Systems Designer; DesignOps; Design Manager or Lead | Screens, flows, components, systems | Generate structurally different variants from real data and the design system, then audit them against rules before critique | Web, App | Core. For them the lesson is critiquing agent drafts, not learning Figma |
| AI Product Designer; Conversation Designer; Responsible AI Specialist | How an AI behaves: turns, disclosure, consent, uncertainty, handoff to a human, refusal | Draft conversation and escalation flows; draft the screens where a person reviews, overrides or appeals an AI decision | Flowchart, App | Regular. Occasional for Responsible AI |
| Content Designer or UX Writer; Information Architect; Technical Writer or Documentation Engineer | Navigation, labels, content models, doc structure, diagrams | Audit an existing site's IA; draft alternative structures; diagram a system for docs | Web, Flowchart | Regular. Occasional for technical writers |
| UX or User Researcher; Usability or Experience QA; Human Factors Engineer; HCI or Human-AI Interaction Researcher | Studies, test prototypes, synthesis | Turn findings into candidate redesigns fast; build testable wireframes for task walks | Web, App | Regular |
| Learning Experience Designer; Instructional Designer; Educational Technologist | Learning sequences, module screens, feedback points, slides | Draft a module sequence and its decision points; build decks to course style rules (see [Workshop 3](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/03-learning-experience-design/notes/overview.md)) | Slides, App, Flowchart | Regular |
| Civic Technologist or Digital Service Designer; Service Designer | Service blueprints, forms, public-facing sites under accessibility law | Audit a public site; draft task-first structures; map the service across channels | Web, Flowchart | Regular |
| Product Manager; AI Product Manager; Project or Program Manager; Design Strategist; Digital, Experience or Technology Consultant; Digital or Creative Producer | Concepts, roadmaps, journey maps, pitch decks | Get several concept wireframes to align a team before anyone builds; decks for stakeholders | App, Slides, Data viz | Regular for PMs; occasional for project and program managers |
| Visual, Brand or Graphic Designer; Creative or Art Director; Motion or Interactive Designer/Developer; Game UI/UX Designer or Artist | Visual systems, brand, motion, game UI | Generate layout and system variants within brand rules; game UI exported to the engine | Slides, Data viz, Godot | Core |
| No-Code or Low-Code Builder; Designer or Design Advocate | Sites and apps without code; teaching others | Draft, then publish via Sites or another builder; build demos | Web, App, Slides | Core for advocates |

### Track 2: Creative Engineer

| Jobs | What they have to design | Design-assistant use | Lane | Figma centrality |
|---|---|---|---|---|
| Design Engineer; UX Engineer; UI Engineer or Developer; Design Technologist; Prototyper; Interaction Engineer; Digital Experience Engineer; Design Systems Engineer | Components, states, tokens, and the bridge to code | Both directions through the MCP: generate drafts, hand approved ones to Claude Code or Codex, capture the running build back to canvas and compare | Web, App | Core |
| Creative Technologist; Creative Developer or Engineer; XR or Spatial Experience Designer/Developer | Interactive experiences, installations, spatial UI | Storyboard and UI layers; HUD and menu drafts exported to an engine | App, Godot | Regular |
| Technical Artist | Pipelines, shaders, tools for artists | Mostly lives in engine and DCC tools. Figma for UI theme handoff and tool mockups | Godot | Occasional |
| Webflow or CMS Developer | Sites in a builder | Audit and wireframe before building in the CMS | Web | Core |
| Accessibility Engineer or Specialist | Accessible states, focus order, contrast, announcements | Audit drafts against WCAG before code exists, when fixes are cheapest | Web, App | Regular |
| Prompt Engineer | Prompt chains, agent behavior | Diagram the chain and its failure paths. The title is shrinking in postings, so consider folding it into AI agent engineer | Flowchart | Occasional |
| AI, Developer or Product Evangelist | Demos, talks, explainers | Decks and diagrams that explain a product honestly | Slides, Flowchart | Regular |

### Track 3: Engineer

| Jobs | What they have to design | Design-assistant use | Lane | Figma centrality |
|---|---|---|---|---|
| Front-End Engineer or Developer; Web Developer; Product Engineer; Full-Stack Engineer; Front-End or UI Platform Engineer | Every screen they ship, often with no designer assigned | Generate first-draft UIs from the data model and user tasks; pick one by task test; hand off; compare build to design | App, Web | Regular. Today mostly as a consumer of others' files |
| Software Engineer (general) | Internal tools, admin screens, design-doc diagrams | Draft the admin UI nobody was going to design; diagram the system for a design review | App, Flowchart | Occasional |
| Growth Engineer or Marketing Technologist | Experiment variants, landing pages | Generate structurally different variants to test, with rule findings before launch | Web | Regular |
| UI Programmer for games | Menus, HUDs, themes | Figma frames to engine scenes, variables to themes, with an import report of what didn't carry | Godot | Regular |
| Design Tooling or Design Infrastructure | Plugins, MCP skills, design-to-code pipelines | Building the expert layer itself: this is what these tools are | All | Core |
| AI Engineer or Applied AI Engineer; AI Agent Engineer; LLM or Generative AI Application Developer; Automation or Workflow Engineer | Agent orchestration, permissions, human approval, review and override screens, error recovery | Diagram the agent system with implemented, inferred and planned edges; draft the human-in-the-loop screens and their failure states | Flowchart, App | Regular |
| AI Evaluation/Evals | Eval dashboards, error taxonomies | Draft dashboards with validated metrics and correct denominators | Data viz | Occasional to regular |
| Solutions Engineer or Architect; Forward Deployed Engineer; Customer or Implementation Engineer | Architecture with customers; integration and admin screens; proposals | Live FigJam architecture sessions; quick mockups of the customer's own workflow; proposal decks | Flowchart, App, Slides | Regular |
| Developer Advocate or Developer Relations | Talks, tutorials, demos | Decks and diagrams; demo apps with real UI | Slides, Flowchart | Regular |

Every job designs something, but only Track 1 and part of Track 2 are trained and hired for it. For everyone else, the design assistant is the difference between a tool that works and a tool that gets used.

## 4. The workshop

**Promise.** In 90 minutes, a non-designer brings a real system and leaves with one refined, task-tested design and a written record of why it beat the alternatives.

**What's graded.** Judgment, not polish. Generation takes minutes. Choosing, testing and refining is the workshop.

### Lanes

Participants pick the lane closest to their job.

| Lane | Tool | What they bring | What the skill drafts | The judgment test |
|---|---|---|---|---|
| Website | [figma-webdesigner](https://github.com/nikbearbrown/figma-webdesigner) | An existing site or a content inventory | Wireframes matched to page patterns, with rule findings and decision records | Can a new visitor find the one thing they came for? |
| App or internal tool | [figma-appdesigner](https://github.com/nikbearbrown/figma-appdesigner) | Users, tasks, data, a spoken description | A screen set with reachability checks | Can a user finish the task? Any unreachable screens? What happens on error, empty, or no permission? |
| Dashboard or data viz | [figma-data-visualization](https://github.com/nikbearbrown/figma-data-visualization) | A dataset and the questions it should answer | Editable dashboards with metric validation and an audit | Does each chart answer its question? Are the denominators right? |
| System or agent diagram | [figma-to-flowchart](https://github.com/nikbearbrown/figma-to-flowchart) | A schema, code, or an agent config | FigJam diagrams | Does the diagram match the real system? Which edges are verified, inferred, or planned? |
| Slides | [figma-slides](https://github.com/nikbearbrown/figma-slides) | An outline or analysis | Native Slides built to presentation rules, with a write receipt | Does each slide support its claim? Is there a text alternative? |
| Game UI | [figma-to-godot](https://github.com/nikbearbrown/figma-to-godot) | Figma frames and variables | Godot scenes and themes, plus an import report | Does it load and read correctly in the engine? |

**Run two or three lanes in the first pilot, not six.** Facilitators can't support six toolchains, and the tools aren't equally ready. figma-webdesigner and figma-appdesigner are both labeled early. figma-to-flowchart has a small CLI (`init`, `check`) and a worked example, but not the write receipts and post-write audit its siblings have. Website, app and dashboard cover the widest slice of the job list. Add lanes once each has survived a dry run.

### Agenda (90 minutes, standard)

| Time | Block | What happens | Evidence produced |
|---|---|---|---|
| 0:00–0:10 | Everyday design work | [Shared opening](shared-opening.md#minutes-010--you-already-do-design-work): slides, charts, websites, portfolios, and projects | Shared orientation |
| 0:10–0:20 | Figma, MCP, Education, and Make | [Shared primer](shared-opening.md#minutes-1020--figma-mcp-education-access-and-make): show the same design task through two workflows | Shared orientation |
| 0:20–0:30 | Brief | Choose one lane and one real task, including a consequential failure state | One-paragraph brief |
| 0:30–0:50 | Draft | Make two alternatives for that task, not a full system | Two drafts |
| 0:50–1:05 | Judge | A partner walks the task and one failure state; compare one agent claim against the canvas | One observed issue |
| 1:05–1:20 | Refine and recheck | Fix one issue, rerun the failed check, and record the decision | One revised flow and check |
| 1:20–1:30 | Group discussion | [Shared debrief](shared-debrief.md): talk about what you built, the decisions you made, and what got in the way | No deliverable |

### Compact agenda (60 minutes)

Keep the same opener and debrief. The facilitator prepares starting files in advance.

| Time | What happens |
|---|---|
| 0:00–0:10 | Everyday design tasks: [shared opening](shared-opening.md). |
| 0:10–0:20 | Figma, MCP, Education, and Make: [shared primer](shared-opening.md). |
| 0:20–0:25 | Use a preloaded brief and two starter drafts of one flow. |
| 0:25–0:40 | Have a partner walk the task and one failure state; pick a draft and fix one issue. |
| 0:40–0:50 | Recheck the change and record why you kept it. |
| 0:50–1:00 | [Group discussion only](shared-debrief.md). |


### The judging routine

The core of the workshop. Print it on one card.

1. **Task walk.** A partner tries the one task on the wireframe, clicking frames or pointing on paper, without help. Where do they hesitate?
2. **States check.** What does the person see when it's empty, when input is wrong, when they lack permission, when it fails, when it's waiting? If a state isn't drawn, it doesn't exist yet.
3. **Rule findings.** Read the skill's findings. Accept or reject each one, with a reason. Rejecting a rule for a good reason is a good answer.
4. **Claim check.** Compare what the skill says it did with what's actually on the canvas. Mark anything stated but missing.
5. **Cut.** Name what you'd remove. Most first drafts carry things nobody needs.
6. **Record.** What you expected, what you observed, what changed, and which AI suggestion you rejected. Use the [Frictional evidence card](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/frictional-evidence.md).

### Pre-flight for the instructor

- Every participant on a Full seat (check with `whoami`). The official remote MCP server connected. Skills cloned.
- One Python version across the family. The web and app designers and figma-to-godot need 3.9+; data-viz, slides and flowchart need 3.10+. Require 3.10+ for everyone.
- Licenses settled on any repo participants will clone and modify. Only figma-to-godot has a license file (MIT); the other five have none.
- A no-account path for anyone whose access fails on the day: printed drafts plus the same judging card.
- AI credits are not needed for the core flow. Most MCP tools don't spend Figma credits, so keep image generation and Figma Make out of the main path.

### Where "States, Not Screens" fits

The engineering workshop from the earlier brief becomes an advanced block for the app and agent-diagram lanes, for Track 3 and engineer-leaning Track 2 participants. It covers the bounded handoff, the test proving that a missing required input blocks submission, and the build-to-design comparison (see [Note 2](https://github.com/nikbearbrown/figma-workshops/blob/main/notes/note-02-ai-readiness.md) and the [scoped Spec edit](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/spec-edit-rehearsal.md)). It is also the natural follow-on session after this workshop.

## For the Tuesday conversation

One line positioning the tools without picking a fight with Make:

> Figma provides the canvas and the skills mechanism. Our skills add the domain layer for non-designers — rulebooks, checks against those rules, write receipts, and decision records — so a first draft arrives with reasons a person can accept, reject, and refine.

## Sources

- [O\*NET OnLine: Hot Technologies, Figma (Lightcast 2025 postings)](https://www.onetonline.org/search/hot_tech/example?e=Figma)
- [Imteyaz et al. (2026): Design Theater, a benchmark for generative UI](https://arxiv.org/pdf/2607.22928)
- [CHI 2026: How AI collaboration tools reshape UI design practice in a time-boxed challenge](https://dl.acm.org/doi/10.1145/3772318.3790758)
- [Niu and Wu (HCII 2026): How non-design students engage with generative AI across design stages](https://link.springer.com/chapter/10.1007/978-3-032-30089-8_11)
- [Figma MCP server introduction: skills package workflows, add no capabilities](https://developers.figma.com/docs/figma-mcp-server/)
- [Figma blog index: Figma MCP and agent posts, including skills for the Figma agent](https://www.figma.com/blog/figma-mcp/)
- [Figma MCP server: rate limits and AI credit use](https://developers.figma.com/docs/figma-mcp-server/rate-limits-access/)
