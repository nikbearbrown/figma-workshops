# Skills and source inventory

## Course and board evidence

- The supplied Spring 2027 INFO 7375 syllabus defines three tracks, Ideate–Build–Brand–Ship, structured Figma design context, bounded agent workflows, failure/recovery, evaluation and a portfolio defense. Use its course objectives, not student records or the syllabus's administrative boilerplate.
- The local `figma-for-educational-ai` checkout contains a 19-module plan, an expanded use-case survey and a Frictional version-log example. Its root README understates the source tree; the plan isn't proof that all workshops are available or tested. Its board-links folder did not supply the committee before/after pair.
- Local `agentic-learning-experience-design-with-figma`, `agentic-creative-direction`, `brutalist-figma-claude`, and `ai-readiness` materials distinguish project design, critique, machine-readable specs and selected process evidence. The projects remain separate; nothing copied from a private board or source manuscript.
- The browser reached Figma sign-in. The original and redesigned COE Committee on AI nodes are **not verified**. Obtain authorized exact links or approved snapshots, label baseline/date, and distinguish live website from a Figma design or Make prototype. Do not infer a visual change from a title, or publish the board links. The repo's demo uses a fictional substitute.

## Skills discovered in the checked workspace

| Family | Skills or material | What to take forward |
|---|---|---|
| Figma MCP guide, foundation | `figma-use`, `figma-create-new-file`, `figma-use-figjam`, `figma-use-slides`, `figma-generate-diagram` | Native construction, product-specific rules, diagram choice |
| Figma MCP guide, translation | `figma-generate-design`, `figma-generate-library`, `figma-design-to-code`, `figma-code-connect`, `figma-swiftui` | Reuse tokens/components; keep code integration separate from baseline |
| Figma MCP guide, specialist | `figma-use-motion`, `figma-implement-motion`, `figma-shaders`, `figma-generative-plugins` | Electives only; check support and data/compute scope |
| Custom FigJam workflow | `generate-project-plan` | Ground a board in a PRD/code; get section-level approval |
| Custom design workflow | `video-interaction-mapper` | Annotated screen-state storyboard; screenshots are not a native recreation |
| Godot bridge | `figma-godot` | Export a defined subset; use an import report and native verification |
| Educational AI review exercise | `design-review` and three run snapshots | Narrow findings tied to named checks and layers; unknown stays unknown |
| Creative-direction check | `design-check` | Separate mechanical findings from what a director must decide |
| AI Readiness | Frictional template/rubric and separate audit, build, decide, suggest skills | Transfer the evidence practice, not wholesale policy or student logs |

The main guide contains 14 Figma skill names in two directories (`skills` and `skills-figquery`). Eleven pairs are byte-identical; three are distinct implementations of the same named workflow. The differences affect operation: `figma-use` uses different node-authoring interfaces; `figma-generate-design` differs in its editable-deliverable gate and source-image handling; `figma-generate-library` differs in scope and batching rules. Pick the variant matching the connected runtime; do not mix their instructions. The three educational review-run skill files are identical to their parent and count once. Workflow extensions and project examples are listed separately. This is the scoped local inventory, not a claim to have read unpublished or inaccessible skills in Figma's own agent account.

## What Figma and its agent actually do

| Surface | Uses in this series | Gate or limit |
|---|---|---|
| Remote Figma MCP with Claude Code/Codex | Target a node with `get_design_context`, read supported FigJam and comments, write selected content with native canvas tooling where enabled | Verify client support, account/team, intended file permissions, and returned tool set; don't assume write on a viewer link |
| Desktop MCP | Selection-based context where supported | Figma documents no native write or code-to-canvas on this route |
| Figma agent, its external MCP connectors, and Make | In-product exploration, interactive prototypes and use of outside context on eligible accounts | Distinct from an external agent reading a Figma node; verify credits, scope, and approval before writes |
| FigJam, Design, Slides, Sites | Workshops and diagrams, editable specs, presentations, publication respectively | Publishing, access and accessibility have separate checks; do not infer parity between app features |
| Version UI and REST | Named checkpoints and permissioned snapshots | REST version endpoint uses `file_versions:read`; no claim that Figma MCP currently exports history or distinguishes AI from human authorship |
| Code-to-canvas | Capture an existing running interface for comparison | Not interchangeable with native authoring; inspect editability and rebuild semantics where needed |

Primary references, checked December 6, 2026: [Figma tools](https://developers.figma.com/docs/figma-mcp-server/tools-and-prompts/), [setup](https://help.figma.com/hc/en-us/articles/32132100833559-Get-started-with-the-Figma-MCP-server), [desktop limits](https://developers.figma.com/docs/figma-mcp-server/local-server-installation/), [native writes](https://developers.figma.com/docs/figma-mcp-server/write-to-canvas/), [code capture](https://developers.figma.com/docs/figma-mcp-server/code-to-canvas/), [access and rate limits](https://developers.figma.com/docs/figma-mcp-server/plans-access-and-permissions/), [the in-Figma connector direction](https://help.figma.com/hc/en-us/articles/38147204302743-Create-and-use-custom-MCP-connectors-in-the-Figma-agent-and-Figma-Make), and [REST history](https://developers.figma.com/docs/rest-api/version-history-endpoints/). Higher-ed Education documentation describes a 200 calls/day and 10/minute baseline for eligible MCP reads; some writes have separate rules. Preflight the issued seat, write permissions and actual plan. The figures are not AI credits.
