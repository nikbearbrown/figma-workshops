# Worked example: System or agent diagram

**Starter.** Starter evidence: intake → format validation → review queue is stated as implemented. Reviewer approval → publish is planned. A retry on invalid input is not documented.

**One possible result, not a live run.** Use a solid labeled line for intake → validation → review (reported in the spec), a dashed labeled line for approval → publish (planned), and a separate question about retry.

**Test before keeping it.** A partner can identify the human approval boundary and distinguish what the specification says from what is planned. No undocumented transition is labeled verified.

**Save.** One diagram and a short edge-by-edge check against the provided specification.
