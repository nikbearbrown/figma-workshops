# Worked example: Dashboard or data visualization

**Starter.** Synthetic service queue: Team A closes 18 of 20 tickets, Team B 24 of 48. A manager needs rates with volumes, not a rank stripped of context.

**One possible result, not a live run.** Show rate next to volume: A 90%, 18/20; B 50%, 24/48. Add a zero-ticket card with No rate and avoid ranking it. Do not invent a time window.

**Test before keeping it.** Rates reconcile (90% and 50%); N=0 has no rate. A peer can distinguish counts from rates.

**Save.** One dashboard state, the missing-data treatment, and the manual check.
