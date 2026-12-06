# One number changes: Can your slide keep up?

Seven-minute exercise for faculty, researchers and staff who present data. Keep the [initial CSV](completion-rates-initial.csv) and [corrected CSV](completion-rates-corrected.csv) as separate, frozen inputs. Both are synthetic. A start is a registration with any workshop activity; a completion is a start that met the same completion criterion in either workshop. No causal comparison is supported.

## Build and correct

1. From the initial CSV, make one slide with two bars on a 0–100% scale, labeled with rates and counts. Give it a short takeaway and a companion data table. If using Figma Slides, [it can import a CSV as a table](https://help.figma.com/hc/en-us/articles/30600895164439-Add-tables-to-slides) with edit access, up to 500 cells per table. Importing does not establish a live data link or a chart refresh.
2. Now reveal the corrected CSV: B had 48 starts, not 40. Ask the agent to update only this slide using the corrected source, or do it by hand. Check chart bar lengths, labels, table, takeaway and text alternative. Record which surfaces needed separate edits, which updated together, and one place you independently checked the numbers.
3. If available, export using Figma's [editable PPTX option](https://help.figma.com/hc/en-us/articles/24848334599447-Export-from-Figma-Slides). Open the actual export in PowerPoint. Check whether you can edit a table cell and change the chart's values, rather than just move shapes. Check whether notes, reading order, alt text and table semantics survived; use the [Accessibility Checker and Reading Order Pane](https://support.microsoft.com/en-us/office/make-your-powerpoint-presentations-accessible-to-people-with-disabilities-6f7772b2-2f33-4bd2-8ca7-dae3b2b3ef25) and inspect visually for font changes or clipped labels. If export is unavailable, do steps 1–2 with a spreadsheet and text; mark export checks “not run.”

## Facilitator key

| Workshop | Initial | Corrected |
|---|---:|---:|
| A | 18/20 (90%) | 18/20 (90%) |
| B | 24/40 (60%) | 24/48 (50%) |
| Combined | 42/60 (70%) | 42/68 (61.8%) |

Use total completions divided by total starts, not the average of the two percentages. The corrected gaps are **40 percentage points** between A and B and **8.2 percentage points** lower for the combined rate than initially reported. A had a higher completion rate; B had more completions. Check both statements after the correction. A usable text equivalent includes the corrected counts and denominators, not just “two bars.”

**Ask the Figma advocate:** On an Education team, can an instructor correct one data source and have MCP update the native table, chart, labels and takeaway with a review step? Which export properties can we count on in PowerPoint, and which need a manual check?

**Verified here:** fixture arithmetic only; no live Figma Slides run, chart update or PPTX export.
