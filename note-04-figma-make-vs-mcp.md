# Note 4: What we learned trying Figma Make, and why we work through the MCP

**Summary:** Figma Make is good for a quick, clickable prototype from a prompt. Educators start from large, sourced material, need their rules applied and checked, and need learners to practice a decision. Make's attachment caps, per-prompt credits, missing audit trail and website-centered templates got in the way; working through the Figma MCP server with our own skills got around each one. Make stays useful for one step: turning a chosen wireframe into a live prototype for a task test.

*Draft, December 6, 2026. Plan limits and credit rules are as we found them; Figma changes these, so check current documentation before sharing.*

We use Figma Make, and it's good at what it's built for. As educators, our work starts somewhere else. We work from large, sourced material: full manuscripts, course archives, datasets, syllabi and policies. We need the rules we teach applied visibly and checked. And learners have to practice a decision, not just click through a polished screen.

Here's where we ran into limits in Make, and how working with the Figma MCP server directly got us around them.

| What we needed | What we ran into in Make | How we worked around it with the MCP |
|---|---|---|
| Book-scale context: whole manuscripts, hundreds of source files, datasets | Make takes up to 10 attachments per prompt. PDFs are capped at 5MB, text files at 1MB, and an Education-plan Make file holds 30 attachments in total. Figma's own guidance also warns that large attachments slow or crash prompts | The agent reads the full corpus locally, one chapter at a time. It distills the relevant rules with page or file pointers, and our skills draw from those rules through the MCP |
| Work alongside an existing game or app project | A Godot game we built runs to several gigabytes and can't be uploaded to Make. Make accepts specific file types, with limits measured in megabytes, and an engine project isn't among them | The project stays on disk. figma-to-godot reads UI frames and variables from Figma through the MCP and writes Godot scenes and themes, with an import report listing anything that didn't carry over (see [game engine handoff](game-engine-handoff.md)) |
| Predictable cost for a class | Every Make prompt spends AI credits, and attachments raise the cost. Education allowances vary by region, and extra credits can't be bought on an Education plan | Most Figma MCP tools don't spend Figma AI credits, so a class can run a session without draining individual allowances |
| Our own rules applied and checked | Guidelines shape the output, but we found no step that checks the result against them or shows which rule produced which choice | Our skills carry indexed rulebooks. Each finding cites a rule ID, and a read-only audit runs after every write |
| A record of what the agent changed and what a person approved | We found no write receipt or approval record in Make | Our skills keep write receipts with node IDs, and decision records require a person's approval before anything is handed off |
| Native, editable Figma layers | Make's main output is a running code project | `use_figma` writes native frames, components, variants and variables that learners can inspect and edit. When we want a live prototype, `send_code_to_figma` brings the project into Make |
| Design for learning, not only interfaces | Make's templates and Community files center on websites, apps and interactive demos. We didn't find workflows for an attempt, feedback, revision and a fresh case | We build that structure ourselves: a canonical case card, equivalent paper and keyboard routes, a rubric, and a fresh case without AI help on the decision |
| Private or local sources | Custom connectors in Make need a publicly reachable HTTPS server, and they require a paid plan | Local files stay local. The agent reads them on the learner's machine and writes only results to Figma |

## An example from learning design

In the [*Route a kit return*](https://github.com/nikbearbrown/learning-experience-design-ai-one/tree/main/module) mini-module, the decisive facts on a case card have to be identical in every format a learner might use. A generated prototype that quietly rephrases one fact turns the exercise into a different test. The pilot protocol treats exactly that as a parity failure, separate from whether the learner understood the policy.

So we need every learner-facing fact traced back to its source, and a check that both routes say the same thing before anyone interprets a result. Working through the MCP lets us keep the case card as the single source and verify the canvas against it. [Workshop 3](workshops/workshop-03-learning-experience-design.md) builds on this.

## Where Make fits for us

Make stays useful for one step: turning a chosen wireframe into something a person can click through, so we can run a task test on a live prototype instead of a static picture. The drafting, rule-checking and decision record happen through the MCP. Make is where we sometimes show the result.

## What would help educators

1. Larger or repository-backed context on Education plans, so a course archive can be referenced without hitting attachment caps.
2. Predictable classroom budgeting: a clear, published Education allowance and a way for instructors to preflight a session's cost.
3. Hooks for audits and records: a way for a skill to report which rule informed which element, and to export selected checkpoints and decisions without collecting learners' activity data.
