# Note 4: Where Figma Make fits, and what we add through the MCP

**Summary:** Figma Make and the Figma MCP server do different jobs, and we use both. Make turns a prompt into a clickable prototype quickly. Our teaching work starts from large, sourced material, needs the rules we teach applied and checked, and needs learners to practice a decision. For that, we work through the MCP with our own skills, and use Make for one step: turning a chosen wireframe into a live prototype for a task test. The short version for Figma: Figma provides the canvas and a skills mechanism; we bring the domain layer.

*Draft, December 6, 2026. Plan limits and credit rules are as we found them on that date; Figma changes these, so check current documentation before sharing.*

## Two tools, two jobs

We use Figma Make, and it's good at what it's built for. As educators, our work starts somewhere else. We work from full manuscripts, course archives, datasets, syllabi and policies. We need the rules we teach applied visibly and checked. And learners have to practice a decision, not just click through a polished screen.

Figma's architecture already allows for this. Figma's agent takes custom skills and tools, and Figma's documentation describes skills as packaging workflows rather than adding new capabilities. Our skills are that kind of package: rulebooks, checks against those rules, write receipts and decision records, built for people who aren't designers. They show the MCP working as intended, not a replacement for Make.

## What each path offers for our teaching work

| What we needed | What Make offers today | What we add through the MCP |
|---|---|---|
| Book-scale context: whole manuscripts, hundreds of source files, datasets | Attachments per prompt: up to 10 files, PDFs up to 5MB, text files up to 1MB, and 30 attachments in total per Education-plan Make file. Figma's guidance notes that large attachments can slow prompts | The agent reads the full corpus locally, one chapter at a time, distills the relevant rules with page or file pointers, and the skills draw from those rules |
| Work alongside an existing game or app project | Uploads of supported file types, sized in megabytes. A multi-gigabyte Godot project isn't something we'd upload | The project stays on disk. figma-to-godot reads UI frames and variables from Figma and writes Godot scenes and themes, with an import report of anything that didn't carry over (see [game engine handoff](../game-engine-handoff.md)) |
| Predictable cost for a class | Prompts spend AI credits, more with attachments. Education allowances vary by region, and extra credits can't be bought on an Education plan | Most Figma MCP tools don't spend Figma AI credits, so a class session doesn't draw down individual allowances |
| Our own rules applied and checked | Guidelines shape the output. We didn't find a built-in step that checks the result against them or reports which rule produced which choice | The skills carry indexed rulebooks. Each finding cites a rule ID, and a read-only audit runs after every write |
| A record of what the agent changed and what a person approved | We didn't find a write receipt or approval record | The skills keep write receipts with node IDs, and decision records need a person's approval before anything is handed off |
| Native, editable Figma layers | A running code project, which is what makes Make's prototypes clickable | `use_figma` writes native frames, components, variants and variables that learners can inspect and edit. When we want a live prototype, `send_code_to_figma` brings the project into Make |
| Design for learning, not only interfaces | Templates and Community files centered on websites, apps and interactive demos | We build the learning structure ourselves: a canonical case card, equivalent paper and keyboard routes, a rubric, and a fresh case without AI help on the decision |
| Private or local sources | Custom connectors, which need a publicly reachable HTTPS server and a paid plan | Local files stay local. The agent reads them on the learner's machine and writes only results to Figma |

## An example from learning design

In the [*Route a kit return*](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/module) mini-module, the decisive facts on a case card have to be identical in every format a learner might use. A prototype that quietly rephrases one fact turns the exercise into a different test. The pilot protocol treats that as a parity failure, separate from whether the learner understood the policy.

So we need every learner-facing fact traced back to its source, and a check that both routes say the same thing before anyone interprets a result. Working through the MCP lets us keep the case card as the single source and verify the canvas against it. [Workshop 3](../workshops/03-learning-experience-design/notes/overview.md) builds on this.

## Where Make fits

Make is the step where a chosen wireframe becomes something a person can click through, so we can run a task test on a live prototype instead of a static picture. The drafting, rule-checking and decision record happen through the MCP; Make is where we show the result.

## What would help educators

1. Larger or repository-backed context on Education plans, so a course archive can be referenced without working around attachment caps.
2. Predictable classroom budgeting: a clear, published Education allowance and a way for instructors to preflight a session's cost.
3. Hooks for audits and records: a way for a skill to report which rule informed which element, and to export selected checkpoints and decisions without collecting learners' activity data.
