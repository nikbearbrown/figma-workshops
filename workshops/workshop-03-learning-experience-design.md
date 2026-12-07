# Workshop 3: Design for learning, not just for use

> **Teaching edition:** [Open the presenter slides, 3 breakout labs and participant handouts](delivery/index.html#workshop-03). This delivery plan supersedes the draft timing below. The shared lecture and final discussion stay in the main room.

**Status:** Rough draft, December 6, 2026. Not yet run with participants. Built from [Note 3](../notes/note-03-learning-experience-design.md) and [*Learning Experience Design (AI Plus One)*](https://github.com/nikbearbrown/learning-experience-design-ai-one): its README, chapter guide, [mini-module](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/module) and [pilot protocol](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/pilot).

**Summary:** A tool can help someone complete a task without teaching them how to do it. In this workshop, educators take one decision from a policy or procedure, design practice around it, and see whether a peer can apply the rule to a fresh case without coaching. Supported practice, immediate independent performance, and delayed learning are different outcomes.

## Workshop description

Build a short practice sequence that keeps the interface easy and leaves the actual decision to the learner. The group compares three versions of the same screen: an answer shown up front, an answer shown after an attempt, and reasoning feedback that makes the learner reconsider before seeing a verdict. Then participants build one sequence in Figma or on paper and test it with a peer. No instructional-design background required. [Participant exercise](workshop-03-kit-return-lab.md) · [Facilitator guide and fresh-case key](workshop-03-facilitator.md).

## The core difference

Experience design optimizes how well someone does a task **now**. Learning experience design optimizes what they can do **later**: on a different case, with less help, without the tool.

Navigation, instructions, access and submission should be easy in both. But some choices that win in UX lose in learning design. The book's opening line states the problem: a learner can finish a lesson and still leave unable to do the job.

## What the learning science changes in this workshop

| Finding | What we do differently | What not to infer |
|---|---|---|
| **Doing better during practice is not the same as learning.** [Soderstrom & Bjork, 2015](https://doi.org/10.1177/1745691615569000) review the distinction. In [Bastani et al., 2025](https://doi.org/10.1073/pnas.2422633122), AI raised supported high-school math practice performance. On the unassisted exam, the open chatbot group scored 17% below control (relative, not percentage points); the guardrailed group showed no detectable improvement over control. | Record supported practice and the uncoached fresh case separately. | Fast completion, access to hints, or a statistically undetected difference does not establish learning or equivalence. |
| **Ask for a prediction when the learner has something to predict with.** In a [classroom physics study, Crouch et al., 2004](https://works.swarthmore.edu/fac-physics/203/), predicting an outcome before a demo improved conceptual understanding compared with simply watching. [Northeastern CATLR](https://learning.northeastern.edu/effective-in-class-demonstrations/) recommends recording predictions. | Capture a meaningful route and reason before showing the outcome. For novices who lack the prerequisite, start with an optional worked example on a different case, then fade it. | This is not a universal rule to withhold worked examples or feedback. [Sweller & Cooper, 1985](https://doi.org/10.1207/s1532690xci0201_3), studied the benefits of worked examples for algebra learning. |
| **Reveal timing is not enough.** In three nutrition-decision experiments, [Gajos & Mamykina, 2022](https://www.eecs.harvard.edu/~kgajos/papers/2022/gajos2022people.pdf) found better supported decisions but no evidence of incidental learning when people first chose and then saw an AI recommendation and explanation. Explanation without the recommendation improved both in their tested setting. | In the post-attempt frame, show the relevant facts and rule, then ask the learner to explain, compare, or re-decide before seeing a worked answer. | A passed reveal gate does not establish learning. The study does not ban verdicts in every context or show this workshop's screen is superior. |
| **Difficulty has to serve the target.** [Taylor et al., 2020](https://wrap.warwick.ac.uk/id/eprint/136656/) found a harder-to-read font did not improve recall. [Gramann et al., 2017](https://doi.org/10.3389/fpsyg.2017.00193) found that adding landmarks to navigation instructions improved later spatial-knowledge measures in a simulator. | Make text, tab order, and recovery easy. Direct attention to cues learners will need later instead of adding friction for its own sake. | Usefulness and learning need not be opposites. Neither study establishes how our kit-return exercise will perform. |
| **Measure the learning claim itself.** [Deslauriers et al., 2019](https://doi.org/10.1073/pnas.1821936116) found that reported learning and tested learning moved in different directions in college physics. In [Roediger & Karpicke, 2006](https://doi.org/10.1111/j.1467-9280.2006.01693.x), final retention tests distinguished the effects of retrieval and restudy over different delays. | Test a new case in the target response format, with the policy available if it is available on the job. An optional later check tests application after a delay. | A single fresh case during the workshop is immediate near transfer, not retention, a gain score, or evidence of a causal workshop effect. |

## Nine differences

| Dimension | Experience design | Learning experience design | Where the book already does this |
|---|---|---|---|
| Goal | The task gets done now | The learner can do it later, on a new case, with less help | Book README opener; Note 3, first paragraph |
| Success measure | Completion, time on task, errors, satisfaction | Performance on a fresh case without help. Delivery, task integrity, supported practice and transfer are measured separately | Chapter 4; the pilot trace, which won't claim transfer when delivery failed |
| Friction | Remove it | Remove extraneous friction (logins, tiny type, dragging stickies). Keep the struggle the learner came to practice | Note 3: "keep the productive struggle and remove the rest" |
| Timing of help | Help is available immediately | For the target decision, commit before answer-like help; after feedback, compare or re-decide | Mini-module: predict the worked case before its explanation; record a fresh answer before checking the key |
| The user | Roughly stable across the experience | Changes during it, so support should fade as competence grows | Worked case → practice → fresh case is a fade, but the book doesn't name it as one |
| Accessibility alternatives | Equal access to the function | Equal access to the *same judgment*. An alternate route must preserve decisive facts and the mental work (e.g. spoken rather than typed justification) | Chapter 3; pilot step 1 |
| Starting point | User needs and pain points | Diagnose the barrier first. Sometimes the fix isn't instruction at all | Chapter 1: separate the learner's problem from your guess about it |
| Data | Behavior analytics are standard | Activity isn't learning. Time, attempts and edit history don't show what someone learned or who authored the work | Note 3; the [Tuesday brief](../notes/tuesday-brief.md) |
| AI | An agent that completes the task is a success | The same agent fails if it does the thinking the learner needed to do | Frictional and phase-gate framing in Note 3 |

## Why this matters for Figma

Figma lets you rehearse who sees what and when. It does not enforce a secure assessment or establish learning. An editor can inspect frames that are not reachable in prototype mode. Keep assessment cases and their key outside the shared design and generation context. Check actual screen connections, not only labels in the file.

### Ten checks for a learning flow

1. **Reveal gate:** No verdict, answer, or bottom-out hint is reachable before a substantive attempt. An empty submission or random typing is not evidence of a decision. Neutral guidance and access support can be available before the attempt.
2. **Parity:** Both paths present the same decisive facts, rule, response demand, and recovery opportunity. Spoken or typed free response can assess the same judgment; visible choices can change it.
3. **Alignment:** State the target decision, allowed resources, scoring rule and time of assessment. A recall task is fine when recall is the target; do not substitute recall or completion for a judgment task.
4. **Fade:** Use a separate worked example when novices need it, then reduce help. On the fresh case, use the target response format with no coaching, hints, or AI.
5. **AI boundary:** An agent may draft practice frames and critique navigation. A human checks policy and feedback. No agent selects or verifies the learner's fresh answer before submission.
6. **Reveal content:** After the first decision, show evidence, a cue, or a consequence. Ask the learner to compare, explain or re-decide before showing a worked answer.
7. **Response format:** If independent generation is the target, don't replace it with recognition from a menu, word bank or recommendation. Match the real task rather than mandating free text everywhere.
8. **Bypass:** Try shortcuts, back paths, a help toggle and invalid submissions. If the answer is reachable without doing the target thinking, mark the route as failed.
9. **Sequence:** If choosing a strategy is the target, avoid practice order that tells the learner which rule to use. Include a plausible contrasting case.
10. **Friction placement and evidence:** Remove access barriers and retain the target decision. Record the actual fresh response and reason; keep feelings of learning and usability feedback separate.

Prototype reachability can be checked structurally when links are inspectable. Other checks require a human and a real attempt. This repo supplies a manual rehearsal, not automated Figma auditing.

## How it connects to the rest of the series

Bad interfaces create training demand. Much of what institutions call a training problem is a tool nobody can figure out. Chapter 1's barrier-first step makes this explicit: before designing a lesson, check whether fixing the tool removes the need for one.

So the order is: [Workshop 2](workshop-02-design-assistant.md) makes tools usable; this workshop handles what remains a genuine capability gap. In one line: we don't train people around bad design.

## Agenda (90 minutes, standard)

**Promise.** An educator turns a policy or procedure into a short practice sequence with an attempt, feedback, a revision, and a fresh case. They leave with evidence about whether it works, not just how it looks.

| Time | Block | What happens | Figma and agent role |
|---|---|---|---|
| 0:00–0:10 | Everyday design work | [Shared opening](shared-opening.md#minutes-010--you-already-do-design-work): slides, charts, websites, portfolios, and projects | Shared orientation |
| 0:10–0:20 | Figma, MCP, Education, and Make | [Shared primer](shared-opening.md#minutes-1020--figma-mcp-education-access-and-make): show the same design task through two workflows | Shared orientation |
| 0:20–0:30 | Align | Run the five-minute [predict-and-reveal contrast](workshop-03-facilitator.md#five-minute-opening-example-after-the-shared-primer). Then name one decision and the independent scoring criterion. | Case card |
| 0:30–0:50 | Draft | Draft attempt → rule and cue → re-decide → worked answer. Try one bypass. | One practice sequence |
| 0:50–1:10 | Peer run | A partner uses the sequence, then answers a separate fresh case in the target format with the stated resources only. Score route and reason separately. | Observation on practice and fresh case |
| 1:10–1:20 | Revise | Fix one critical issue. Compare a prebuilt alternate route if time permits | Evidence card |
| 1:20–1:30 | Group discussion | [Shared debrief](shared-debrief.md): discuss what you built, what the peer run revealed, and what got in the way | No deliverable |

### Compact agenda (60 minutes)

Keep the same opener and debrief. The facilitator prepares starting files in advance.

| Time | What happens |
|---|---|
| 0:00–0:10 | Everyday design tasks: [shared opening](shared-opening.md). |
| 0:10–0:20 | Figma, MCP, Education, and Make: [shared primer](shared-opening.md). |
| 0:20–0:25 | Run the five-minute contrast using the prewritten case card. |
| 0:25–0:40 | Edit one cue-only feedback or re-decision step in the starter. Try one bypass. |
| 0:40–0:50 | A partner tries it and takes one prepared fresh case without hints or AI. Score route and reason; note one change. |
| 0:50–1:00 | [Group discussion only](shared-debrief.md). |


**Default content:** the fictional [kit-return lab](workshop-03-kit-return-lab.md), adapted from the book's [case card and rubric](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/module). The [facilitator guide](workshop-03-facilitator.md) has the scoring key, print/canvas setup, and optional delayed check. For bring-your-own work, choose a short, low-stakes rule with an inspectable consequence; use public or fictional material and no identifiable learner data.

## Before running a pilot

Prepare the case cards and fresh item before the session. Rehearse both keyboard/text and paper or verbal routes. Verify that the fresh item and key are not accessible through the learner prototype or sent into the practice agent. Report how many were delivered and scored separately. No pre/post or delayed data have been collected for this workshop. Provide an optional delayed fresh case only when the facilitator can administer it consistently; don't report delayed retention if it wasn't measured.

## Sources

The linked research above distinguishes original experiments from synthesis and facilitation guidance. The [book and pilot protocol](https://github.com/nikbearbrown/learning-experience-design-ai-one) and [Note 3](../notes/note-03-learning-experience-design.md) supply local context. This workshop adapts selected examples and checks from the companion research memo; the raw memo is not part of the repository.
