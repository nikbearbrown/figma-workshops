# Workshop 3: Design for learning, not just for use

**Status:** Rough draft, December 6, 2026. Not yet run with participants. Built from [Note 3](../note-03-learning-experience-design.md) and [*Learning Experience Design (AI Plus One)*](https://github.com/nikbearbrown/learning-experience-design-ai-one): its README, chapter guide, [mini-module](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/module) and [pilot protocol](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/pilot).

**Summary:** Experience design makes a task easy now. Learning experience design has to leave someone able to do it later, on a new case, with less help. The two goals usually agree, but where they conflict, the most usable design can produce the least learning. In this workshop, educators turn a policy or procedure into a short practice sequence and check it with a peer run, not by how finished it looks.

## Workshop description

A usable interface helps someone finish a task now. A learning experience has to leave them able to do it later, on a different case, without help. Those two goals can pull in opposite directions. In this workshop, educators turn a policy or procedure into a short practice sequence: an attempt, feedback that appears only after the learner commits, a revision, and a fresh case with no AI help on the decision. An agent working through the Figma MCP drafts frames and alternate cases from the supplied source. Checks confirm that every fact matches the source in every format and that no answer is reachable before a response. Participants leave with a sequence, a peer-run result, and a revision memo. No instructional design background is required.

## The core difference

Experience design optimizes how well someone does a task **now**. Learning experience design optimizes what they can do **later**: on a different case, with less help, without the tool.

Navigation, instructions, access and submission should be easy in both. But some choices that win in UX lose in learning design. The book's opening line states the problem: a learner can finish a lesson and still leave unable to do the job.

## Evidence that the two goals come apart

**Learning versus performance.** Soderstrom and Bjork's review separates *learning*, measured by long-term retention or transfer, from *performance* during practice. Some changes to practice have opposite effects on the two, so practice performance is an unreliable sign of learning. That is why "desirable difficulties" such as spacing, interleaving and retrieval practice feel slower and work better.

**The AI version.** Bastani and colleagues (PNAS, 2025) ran a field experiment with nearly 1,000 high school math students:

- With an unguarded ChatGPT-style tutor, practice scores rose 48%. On the unassisted exam, those students did 17% worse than students who never had AI.
- With a tutor built with teacher-designed guardrails, practice scores rose 127%. Exam scores matched the control group.
- Students in the unguarded group believed they had learned as much as their peers.

The most usable assistant, by any UX measure, produced the worst learning, and the learners couldn't tell. That study is the case for this workshop.

## Nine differences

| Dimension | Experience design | Learning experience design | Where the book already does this |
|---|---|---|---|
| Goal | The task gets done now | The learner can do it later, on a new case, with less help | Book README opener; Note 3, first paragraph |
| Success measure | Completion, time on task, errors, satisfaction | Performance on a fresh case without help. Delivery, task integrity, supported practice and transfer are measured separately | Chapter 4; the pilot trace, which won't claim transfer when delivery failed |
| Friction | Remove it | Remove extraneous friction (logins, tiny type, dragging stickies). Keep the struggle the learner came to practice | Note 3: "keep the productive struggle and remove the rest" |
| Timing of help | Help is available immediately | The learner commits before feedback or the answer appears | Mini-module: predict the worked case before its explanation; record a fresh answer before checking the key |
| The user | Roughly stable across the experience | Changes during it, so support should fade as competence grows | Worked case → practice → fresh case is a fade, but the book doesn't name it as one |
| Accessibility alternatives | Equal access to the function | Equal access to the *same judgment*. An alternative route that drops or rephrases a decisive fact becomes a different test | Chapter 3; pilot step 1 |
| Starting point | User needs and pain points | Diagnose the barrier first. Sometimes the fix isn't instruction at all | Chapter 1: separate the learner's problem from your guess about it |
| Data | Behavior analytics are standard | Activity isn't learning. Time, attempts and edit history don't show what someone learned or who authored the work | Note 3; the [Tuesday brief](../tuesday-brief.md) |
| AI | An agent that completes the task is a success | The same agent fails if it does the thinking the learner needed to do | Frictional and phase-gate framing in Note 3 |

## Why this matters for Figma

Figma's tools, Make included, are optimized for the left column: fast, polished, finished-looking screens. In learning design a finished look is a liability. A prototype that looks complete invites people to treat it as evidence, and it isn't. Note 3 says this already: a Figma prototype can rehearse the sequence, but it isn't an assessment.

An agent helping with learning design needs a different rulebook, made of checks that can actually run:

1. **Reveal gate.** No feedback or answer frame is reachable before the learner's response frame. This is a reachability check on the prototype graph, the same kind figma-appdesigner already runs for unreachable screens.
2. **Parity check.** Every learner-facing fact on the canvas matches the canonical case card, in every route. Mismatches are flagged before anyone interprets a result.
3. **Alignment check.** Each outcome maps to evidence, and the evidence measures a decision, not completion or recall.
4. **Fade check.** Support decreases from worked example to practice to fresh case. Flag a fresh case that still carries hints.
5. **AI boundary.** The agent may draft hints and alternate cases from the supplied policy. It never sees or decides the fresh case. The boundary is drawn on the canvas, not buried in a prompt.

None of these require Figma to change anything. They are skills on top of the MCP. These checks are proposed; none is built yet.

## How it connects to the rest of the series

Bad interfaces create training demand. Much of what institutions call a training problem is a tool nobody can figure out. Chapter 1's barrier-first step makes this explicit: before designing a lesson, check whether fixing the tool removes the need for one.

So the order is: [Workshop 2](workshop-02-design-assistant.md) makes tools usable; this workshop handles what remains a genuine capability gap. In one line: we don't train people around bad design.

## Agenda (90 minutes, standard)

**Promise.** An educator turns a policy or procedure into a short practice sequence with an attempt, feedback, a revision, and a fresh case. They leave with evidence about whether it works, not just how it looks.

| Time | Block | What happens | Figma and agent role |
|---|---|---|---|
| 0:00–0:10 | Everyday design work | [Shared opening](shared-opening.md#minutes-010--you-already-do-design-work): slides, charts, websites, portfolios, and projects | Shared orientation |
| 0:10–0:20 | Figma, MCP, Education, and Make | [Shared primer](shared-opening.md#minutes-1020--figma-mcp-education-access-and-make): show the same design task through two workflows | Shared orientation |
| 0:20–0:30 | Align | Pick one learning decision and specify what independent performance will look like | Case card |
| 0:30–0:50 | Draft | Build one attempt, a feedback/reveal step that follows commitment, and a chance to revise | One practice sequence |
| 0:50–1:10 | Peer run | A partner uses the sequence, then answers a separate prepared fresh case without hints or AI | Observation on practice and fresh case |
| 1:10–1:20 | Revise | Fix one critical issue. Compare a prebuilt alternate route if time permits | Evidence card |
| 1:20–1:30 | Group discussion | [Shared debrief](shared-debrief.md): discuss what you built, what the peer run revealed, and what got in the way | No deliverable |

### Compact agenda (60 minutes)

Keep the same opener and debrief. The facilitator prepares starting files in advance.

| Time | What happens |
|---|---|
| 0:00–0:10 | Everyday design tasks: [shared opening](shared-opening.md). |
| 0:10–0:20 | Figma, MCP, Education, and Make: [shared primer](shared-opening.md). |
| 0:20–0:25 | Use a prewritten case card with one decision. |
| 0:25–0:40 | Edit one attempt or feedback/reveal step in an existing sequence. |
| 0:40–0:50 | A partner tries it and answers one prepared fresh case without hints; note one change. |
| 0:50–1:00 | [Group discussion only](shared-debrief.md). |


**Default content:** the fictional [Route a kit return](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/module) mini-module. **Bring-your-own lane:** faculty may bring a real policy or procedure instead, following the lane structure from [Workshop 2](workshop-02-design-assistant.md), with no identifiable learner data.

## Open issues before this runs

These came out of reading the source book against the workshop. Each needs a decision.

1. **The fresh case measures near transfer, not durable learning.** It runs in the same session as practice, and learning shows up after a delay. Add a small delayed check, such as a fresh case a week later. Otherwise "transfer" means immediate performance on a new case, a weaker claim than the book makes.
2. **Name the fade.** Worked case, practice, fresh case is a scaffolding sequence, but the book doesn't label it as one. Make the withdrawal of support explicit. Heavy worked-example support can hurt learners who already know the material, so let them skip ahead.
3. **Make the AI role visible.** The mini-module runs on paper or a plain text editor, which is right for safety and parity. But a book called "AI Plus One" should show where AI helps (drafting a hint or alternate example from the policy) and where it is barred (the fresh-case decision). Draw that boundary as an element of the module. Nothing in Figma's education materials does this.
4. **Bring-your-own-policy lane.** The kit return is low-stakes and fictional, good for a demo. Faculty will want their own content; the lane above needs a short guide on choosing a policy and keeping learner data out.
5. **No reuse license.** Neither this repository nor the book has one. Settle it before sharing a workshop people are meant to fork.

## Sources

- [*Learning Experience Design (AI Plus One)*: README, mini-module, pilot protocol](https://github.com/nikbearbrown/learning-experience-design-ai-one)
- [Note 3: Design a learning experience, not just an interface](../note-03-learning-experience-design.md)
- [Soderstrom and Bjork (2015), Learning versus performance: an integrative review](https://journals.sagepub.com/doi/abs/10.1177/1745691615569000)
- [Bjork and Bjork (2011), Creating desirable difficulties to enhance learning](https://bjorklab.psych.ucla.edu/wp-content/uploads/sites/13/2016/04/EBjork_RBjork_2011.pdf)
- [Bastani et al. (2025, PNAS), Generative AI without guardrails can harm learning](https://papers.ssrn.com/abstract=4895486)
- [Wharton summary of Bastani et al.](https://knowledge.wharton.upenn.edu/article/without-guardrails-generative-ai-can-harm-education)
- [PsyPost summary, including students' perceived learning](https://www.psypost.org/unrestricted-generative-ai-harms-high-school-math-learning-by-acting-as-a-crutch/)
