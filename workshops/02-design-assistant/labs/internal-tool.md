# Worked example: App or internal tool

**Starter.** An approval queue has records with request ID, owner, status and permission. A reviewer can approve Pending; someone without permission can read but cannot approve.

**One possible result, not a live run.** Design A: Provide Approve only to eligible reviewers. Design B: use the same screen with a read-only banner and a named ask-for-access action. Neither shows success without an actual state change.

**Test before keeping it.** The permitted person can complete the task; a read-only person cannot see a false success and knows whom to ask.

**Save.** A state map, a revised screen, and the permission test result.
