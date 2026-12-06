# Note 2: AI readiness for engineering work

**The shift:** As AI takes on some code writing, engineers need more practice deciding what the code should do, how people will use it, and what happens when it fails. That includes designing user interfaces for internal tools, defining workflows and handoffs, and spelling out rules before an agent implements them. Coding still matters: engineers must be able to inspect the implementation and verify its behavior. This is the premise of the new Spring 2027 INFO 7375 Design Engineering course, not a measured claim about how every job is changing.

**Different from [Note 1](note-01-evangelism.md):** Evangelism gets professors and students to try Figma for something they already make. Readiness prepares students to use Figma as part of the work they may do on a team, alongside source code, tests and documentation.

## Connect coursework to job tasks

The course has Creative, Creative Engineer, and Engineer tracks. The examples below draw on the supplied syllabus. They describe work students can practice, not hiring requirements or evidence that a particular employer uses Figma.

| Course work | Illustrative roles from the syllabus | What a student should be able to show |
|---|---|---|
| A1–A2: Identify the user, define the problem, compare alternative journeys | Product designer, UX researcher, product or project manager | Use FigJam and Figma to compare two flows against one task. Explain why one fits the user better. |
| A3: Design a system and implement one important journey | Design engineer, UX engineer, front-end engineer | Specify components, variants, and interaction states in Figma. Give Claude Code one bounded MCP handoff, then check the result against the design and the codebase. |
| A4: Design agent orchestration and recovery | AI agent engineer, automation or workflow engineer, solutions architect | Map inputs, permissions, human approval, error states and recovery. Show what happens when a source is missing or an action is not allowed. |
| A5: Evaluate and redesign | AI evaluation, usability QA, accessibility engineer | Test a real task in the running tool, check accessibility, separate observations from synthetic examples, and revise from evidence. |
| A6: Ship and defend a portfolio case study | Product engineer, creative technologist, full-stack engineer | Show the working tool, decisions and alternatives, evidence of improvement, and which work belonged to the student versus the agent. |

## What to ask Figma

**Could we co-develop a job-task workshop for engineers, not a feature tour?** For example, design a usable interface and approval flow for an internal request tool, hand one state to an agent, and verify that a missing required input prevents a bad submission. Use the [fictional committee case](workshops/committee-site.md) or [scoped Spec exercise](workshops/spec-edit-rehearsal.md) as a starting point. Ask the advocate which task patterns they see industry teams use today and what an Education team needs to reproduce them. The success criterion is a student who can explain, implement, test and defend a decision, not a student who can merely prompt for a polished screen.
