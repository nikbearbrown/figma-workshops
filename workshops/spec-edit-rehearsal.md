# Optional demo: Edit the right sentence in a Figma Spec

Use this four-minute extension to the [three-state rehearsal](three-state-rehearsal.md). The committee, steps and approval rule are fictional. [Figma lists Specs in open beta on Education](https://help.figma.com/hc/en-us/articles/44049066011671-Guide-to-Specs-in-Figma); confirm the specific workspace and MCP client before a live demo. The Markdown exercise works offline.

## Fixture

```markdown
# Committee website release

## Agent proposal
Approval required before routing.

## Reviewed workflow
Approval required before routing.
Reviewer note: Don't treat an unverified link as approved.
```

1. **Ask for one edit.** “Clarify the publishing requirement in Reviewed workflow only: A human reviewer must approve the destination before the site is published.”
2. **Show why the sentence alone is insufficient.** The old sentence appears twice. Under the [upstream skill's literal matching rule](https://github.com/figma/mcp-server-guide/blob/main/skills/figma-spec/SKILL.md), that target should produce no write. Use the reviewed heading plus its sentence as the unique target; don't replace both matches or the full document.
3. **Verify both sides.** Reread the same Spec, or diff the Markdown. Check that the reviewed sentence changed and the proposal and reviewer note did not. For a live demo, use a disposable authorized Spec, identify the exact Spec root, and verify that any existing comment stays attached. Preserve marker-bearing text; never copy thread IDs or private comments into the workshop repo.
4. **Record one reason.** “I preserved the initial proposal, clarified who approves publishing, and checked that the reviewer note was untouched.” Keep the approved Markdown and cite the GitHub commit. The final sentence is an example walkthrough record, not a claim of a live Figma edit.

**Ask Figma:** What is supported today for keeping selected Spec text and design links aligned with a GitHub revision, and what happens to anchored comments? Do not assume automatic sync or round-trip fidelity. If the workspace or client is unavailable, show the Markdown diff rather than changing other canvas text.
