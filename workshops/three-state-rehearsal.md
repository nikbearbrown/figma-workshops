# Three states, one decision

A five-minute, account-free rehearsal for the [committee-site pilot](../notes/committee-site.md). All policy labels, sources, and proposed changes below are fictional. This is an instructor walkthrough, not a user study or a record of an actual agent run.

**Task to read aloud:** “Find the guidance for this term. If a formal review is needed, tell me what you can do next without guessing.”

| State | What the viewer sees | What to ask |
|---|---|---|
| 1. Before | **Updates** → next-term draft; **Process** → formal review, no supplied link; **Information** → this term's approved Guide; **Other** → Contact. | Which label would you try first? |
| 2. Illustrative agent proposal | **Current guidance** → Guide; **Request formal review** → invented form target; **Ask a question** → Contact. | Which action lacks a source? |
| 3. Human-reviewed result | **Current guidance** → Guide; **Formal review: link not verified** (not clickable); **Ask a question** → Contact; next-term draft labeled separately. | What can you do now? What remains unresolved? |

**Decision card:** Keep the clearer heading. Reject the invented form because source row C supplies no destination. Keep row B available for general questions; do not imply Contact submits formal review. In a source-to-screen walkthrough, the revised layout points to the approved Guide (A), exposes Contact only for questions (B), leaves review unlinked (C), and labels the next-term draft separately (D). This is a content check, not evidence that real users find it faster.

**If demonstrating in Figma:** In an authorized duplicate or disposable file, save three named milestones and reopen each link to confirm it shows the intended state. Don't require everyone to sign in: bring these three text states and the decision card as a fallback. For portability, keep only three approved, redacted snapshots or text equivalents alongside the card, with brief names and optional version links. Have someone open the packet without the original Figma file. Don't collect raw prompts, edit counts, collaborator identities, or entire histories. No grades in the board.

## What to ask the advocate

**On a standard higher-ed Education setup, what supported path lets a class share selected before, proposal, and reviewed states plus one decision and one check, without sharing the whole original file or losing the evidence on export?** Can a supported MCP client return a durable version reference after writing, and how should a learner verify that the saved state includes the edit?

- [Figma version history](https://help.figma.com/hc/en-us/articles/360038006754-View-a-file-s-version-history) documents 30-minute checkpoints, named versions with edit access, and version links. Drafts and Starter have a 30-day history limit. A link is a reference, not a portable copy.
- [Figma local copies](https://help.figma.com/hc/en-us/articles/8403626871063-Save-a-local-copy-of-files) omit original comments and version history. [Developer Logs](https://developers.figma.com/docs/rest-api/developer-logs/) are a separate 30-day administrative feature for Enterprise with Governance+, not a learner evidence record.
- The [Plugin API's save method](https://developers.figma.com/docs/plugins/api/properties/figma-saveversionhistoryasync/) can return a version ID but warns that immediately preceding edits may be absent. This does not establish the same capability on the Education MCP route. Verify the saved content, not merely the presence of an ID.
