# Use-case matrix: start with the teaching job

All rows are proposed instructional applications, not evidence of outcomes. The named Figma surfaces are documented; [access and evidence limits](evidence-inventory.md) apply to each. The Godot bridge has local source and fixtures; the remaining engine handoffs are not import claims. Default input: a bounded, authorized source artifact or a synthetic fixture rather than live student records. Default human gate: review the output and decide what to accept; no publishing or bulk writes.

| # | Audience / job | Learning objective | Example prompt | Tool / artifact | Human check / fallback |
|---|---|---|---|---|---|
| 01 | Faculty · course map | Map outcomes to practice and assessment | Build an editable map; flag outcomes without evidence | FigJam · outcome map | Verify every assessment from syllabus; table fallback |
| 02 | Instructional designer · lesson flow | Sequence explanation, practice and feedback | Show one alternate sequence and its tradeoff | FigJam · lesson storyboard | Teacher checks prerequisite and timing; Markdown |
| 03 | STEM · concept model | Explain a process and break one assumption | Draw a causal diagram with labeled assumptions | FigJam · diagram | Validate arrows/units against model; text or Mermaid |
| 04 | Humanities · argument map | Distinguish claims, warrants and objections | Map two readings; tag interpretation vs quotation | FigJam · argument map | Open citations, don't fabricate sources; outline |
| 05 | History · timeline | Compare contemporary evidence with later portrayals | Separate event date from source publication date | FigJam · annotated timeline | Check chronological claims; text table |
| 06 | Language · scenarios | Practice repair and clarification | Make two branches for an ambiguous appointment | FigJam or Design · role cards | Educator checks target language; printable cards |
| 07 | Data visualization · chart critique | Pick an encoding without distorting data | Lay out the supplied chart and show the denominator | Design or Slides · editable annotations | Verify CSV, scale, units, uncertainty, alt text; notebook |
| 08 | Analytics · dashboard specification | Explain metric meaning and filtering | Show empty, partial, and filtered states | Design · state frames | Replay known fixture in BI/code; canvas computes nothing |
| 09 | Research · posters | Communicate a qualified finding | Create a hierarchy without changing results | Design or Slides · poster | Author verifies limitations and sources; accessible HTML |
| 10 | Presentations · reusable deck | Make slide sequence teach one transferable idea | Create a deck with speaker notes and one retrieval question | Slides · editable deck | Readability, reading order, source checks; Markdown/PowerPoint |
| 11 | Campus committee · website | Help faculty find an authorized next step | Compare navigation alternatives using this policy ledger | Design or Sites staging · prototype | Task test, content ownership, missing link; plain web/LMS |
| 12 | Advising · wayfinding | Route a visitor without assuming eligibility | Map referral, no-result and human escalation | FigJam/Design · journey and states | Staff verifies policies; text decision tree |
| 13 | Student services · forms | Explain why a submission failed | Mock an error, correction and success state | Design or Make sandbox · flow | Test runtime validation and keyboard recovery; form spec |
| 14 | Virtual lab · prep | Make controls and hazards legible | Show the pre-lab workflow and a safe stop | Design · storyboard | Instructor checks reality; simulation engine for computation |
| 15 | Professional education · scenario | Practice decision, consequence and handoff | Draw branching case with one ambiguous path | FigJam/Design · decision map | Educator checks scoring and consequences; Markdown |
| 16 | Workshop facilitation | Get distinct ideas before convergence | Prepare private think time, grouping, and critique panels | FigJam · reusable board | Human preserves dissent; shared doc or paper |
| 17 | Peer critique | Distinguish observation from preference | Build prompts for claim, observation, and next check | FigJam · critique worksheet | Peers cite artifact, not person; text form |
| 18 | Accessibility · equitable access | Catch a barrier and design a fallback | Show focus, error text, zoom, and reading order | Design · annotations and variants | Test keyboard/screen reader in actual output; text |
| 19 | Localization · content design | Maintain meaning when text grows | Show translated and long-label states before release | Design · layout variants | Fluent reviewer and runtime checks; translation table |
| 20 | Agentic system · orchestration | Specify boundaries before tool use | Diagram roles, input permissions, and approval/undo | FigJam · state or sequence diagram; [optional Spec](workshops/spec-edit-rehearsal.md) | Replay deny, timeout, and recovery; Mermaid/tests |
| 21 | Engineering · handoff | Prevent an agent from guessing at missing behavior | Read one frame and implement only its named states | Design MCP → separate code · spec and diff | Component fidelity plus behavior tests; text contract |
| 22 | Engineering · audit | Find drift between a running page and its specification | Capture a safe page and mark differences without declaring it native | Code to canvas · comparison | Verify editability, tokens and DOM separately; screenshot plus checklist |
| 23 | Assessment · Frictional | Defend a meaningful revision | Make a short evidence card, not a timeline of clicks | Figma history + Markdown/LMS · selected checkpoints | Teacher cross-checks evidence; no activity-based grade |
| 24 | Portfolio · case study | Show a decision and limits, not just polish | Draft a public-safe before/after case with captions | Design/Sites · case study | Author approves every share and license; GitHub Markdown |
| 25 | Faculty operations · onboarding | Make a repeatable handoff visible | Map request intake, decision owner, due date, and exception | FigJam · swimlanes and checklist | Test handoff with staff; ticket system stays authoritative |
| 26 | Research methods · study instrument | Make tasks unambiguous without coaching | Build matched practice and transfer prompts | FigJam or Slides · task cards | Pilot task difficulty and scoring; offline cards |
| 27 | Game development · UI | Separate design tokens and focus from game state | Hand off a pause menu with disabled and controller-focus states | Design → Godot/Unity/Unreal · UI spec | Verify focus and optional motion in the [engine handoff](game-engine-handoff.md) |
| 28 | Creative/media studies · interaction critique | Explain what happened between two screen states | Annotate a consented screen recording without guessing intent | Design · storyboard via video interaction mapper | Mark inferred trigger, don't call images editable UI; text timeline |

**Common seat and permission gate:** For Design, FigJam or Slides, first prove that a participant can open and edit a duplicate in the correct team. For agent writes, verify a supported remote client, the product and account entitlement, the authenticated user's file edit access, and a budget. For Make and Sites, separately verify credits, persistence and publishing access. For source feeds and connectors, draw where the data goes before sharing any. If the capability isn't present, use the text path and grade the same judgment.

**Use the simpler tool when it wins.** Keep source data and calculations in the notebook or spreadsheet, grades and accommodations in the LMS, policy in the approved CMS, runtime state and access control in code. No canvas is necessary for a short linear reading or a data table that needs no collaborative layout. Don't use a screenshot to declare accessible semantics, a mock to claim backend behavior, or a version count to infer authorship.

See [the game handoff](game-engine-handoff.md) and [Tuesday's ranked pilots](tuesday-brief.md).
