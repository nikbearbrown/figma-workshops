# Workshop 1: Figma for educators and students

**Status:** Rough draft, December 6, 2026. Evangelism through the design assistant. Not yet run with participants.

**Summary:** Professors and students design all the time (slides, figures, posters, club websites, portfolios, class-project interfaces) without calling it design or being taught it. In 90 minutes, each participant brings one thing they made this semester, a design assistant working through the Figma MCP turns it into a few better drafts, and they pick one, fix what fails, and decide honestly whether it beat their usual tool. It is the on-ramp to Workshops 2 and 3, and its success measure is whether people come back, not applause.

## Workshop description

Professors and students design constantly — slides, figures, club websites, portfolios, the interface for a class project — usually without being taught how. Bring one thing you made this semester. A design assistant working through the Figma MCP turns it into two or three better drafts in minutes; you choose one, check that every number and claim still traces to your source, fix what fails, and compare it with the version made in your usual tool. Lanes cover slides, data visualization, club and portfolio websites, and project UX/UI outlines. You leave with an artifact you'll actually use and an honest sense of when Figma helps and when it doesn't. 90 minutes; nothing to install.

## The thesis

Workshop 1 starts from what people already make, not from a tour of Figma. Each participant brings one artifact. A design assistant (rule-driven skills working through the Figma MCP) turns it into a few better drafts in minutes. The participant picks one, fixes what's wrong, and decides honestly whether this beat the tool they normally use.

That last step is what makes it evangelism people trust. The [Tuesday brief](https://github.com/nikbearbrown/figma-workshops/blob/main/notes/tuesday-brief.md) already sets the rule: if the shared canvas doesn't improve an observable handoff or judgment compared with the usual tool, don't require it. [Note 1](https://github.com/nikbearbrown/figma-workshops/blob/main/notes/note-01-evangelism.md) makes the same case for starting from people's own work.

## How the three workshops differ

The design-assistant mechanism is the same across all three. What changes is the audience, the material, the setup, and what counts as success.

| | Workshop 1: Educators and students | [Workshop 2: AI readiness](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/02-design-assistant/notes/overview.md) | [Workshop 3: Learning experience design](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/03-learning-experience-design/notes/overview.md) |
|---|---|---|---|
| Audience | Faculty, staff, students of any field | Students and professionals preparing for STEM and other jobs | Educators and training designers |
| What they bring | Something they already made: a deck, a figure, a club site, a project idea | Their system: data, schema, workflow, existing site | A policy or procedure learners must apply |
| Setup | Nothing to install for participants | Agent client, MCP, skills, Python | Same as Workshop 2, or facilitator-run |
| What they leave with | One improved artifact they'll actually use | One task-tested design and a decision record | A practice sequence, a peer-run result, a revision memo |
| What's assessed | Would they use it again? Did it beat their usual tool? | Judgment: the task walk, states, rule findings, recorded decisions | Learning evidence: parity, the reveal gate, fresh-case performance |
| Length | 90 standard / 60 compact | 90 standard / 60 compact | 90 standard / 60 compact |

Workshop 1 is the on-ramp. Someone who leaves with a better deck and a good experience is the person who signs up for Workshop 2 or 3.

## Lanes

| Lane | Who it's for | Their usual tool | What the assistant drafts | What the person checks | Tool |
|---|---|---|---|---|---|
| Slides | Every faculty member; students presenting | PowerPoint, Google Slides | A native Figma Slides deck from their outline or existing deck, built to presentation rules | One claim per slide. Readable from the back of the room. Every number traceable to its source | [figma-slides](https://github.com/nikbearbrown/figma-slides) |
| Data visualization | Faculty with results; students with project data | Excel, matplotlib, R | Editable charts and a dashboard with metric validation | Does each chart answer its question? Are the denominators right? Does it have a text alternative? | [figma-data-visualization](https://github.com/nikbearbrown/figma-data-visualization) |
| Club or portfolio website | Student organizations; students on the job market | Google Sites, Squarespace, a template | Wireframes matched to the right page pattern, with rule findings | Can a visitor find the one thing they came for in ten seconds? | [figma-webdesigner](https://github.com/nikbearbrown/figma-webdesigner) |
| Project UX/UI outline | Students starting a capstone, course project or hackathon | A whiteboard photo or nothing | A flow in FigJam and a first screen set, with unreachable screens flagged | Does the flow cover what happens when things go wrong? Is every screen reachable? | [figma-appdesigner](https://github.com/nikbearbrown/figma-appdesigner), [figma-to-flowchart](https://github.com/nikbearbrown/figma-to-flowchart) |

**Figures for publication: say this up front.** Faculty will ask about figures for papers. Figma isn't where a journal figure should be generated. Plot from frozen data in code, then lay out and annotate in Figma. The [evidence-first data slide exercise](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/evidence-first-slide.md) is the right practice here.

**Student portfolios** can feed a planned student portfolio catalog: students leave with a site and a catalog entry.

## Agenda (90 minutes, standard)

**Pre-work (one email, a week ahead):**

- Verify education status in Figma. Verification can take time, so it can't happen in the room.
- Bring one thing you made this semester: a deck, a chart with its data, a site link, or a project idea in a paragraph.

| Time | Block | What happens |
|---|---|---|
| 0:00–0:10 | Everyday design work | [Shared opening](shared-opening.md#minutes-010--you-already-do-design-work): slides, charts, websites, portfolios, and projects |
| 0:10–0:20 | Figma, MCP, Education, and Make | [Shared primer](shared-opening.md#minutes-1020--figma-mcp-education-access-and-make): show the same design task through two workflows |
| 0:20–0:30 | Choose one track | Name the audience and one task to test |
| 0:30–0:50 | Draft | Make two structurally different drafts |
| 0:50–1:05 | Check and revise | Run the three-question check and fix one issue |
| 1:05–1:20 | Compare and hand off | Test the actual file or link and compare with your usual tool |
| 1:20–1:30 | Group discussion | [Shared debrief](shared-debrief.md): talk about what you built or tried, what worked, and what got in the way. No new work |

### Compact agenda (60 minutes)

Keep the same opener and debrief. The facilitator prepares starting files in advance.

| Time | What happens |
|---|---|
| 0:00–0:10 | Everyday design tasks: [shared opening](shared-opening.md). |
| 0:10–0:20 | Figma, MCP, Education, and Make: [shared primer](shared-opening.md). |
| 0:20–0:25 | Pick a starter and name one audience task. |
| 0:25–0:40 | Make one targeted revision; compare it with the original. |
| 0:40–0:50 | Have a peer try the task, fix one issue, and save. |
| 0:50–1:00 | [Group discussion only](shared-debrief.md). |


### The three-question check

A lighter version of [Workshop 2's judging card](https://github.com/nikbearbrown/figma-workshops/blob/main/workshops/02-design-assistant/notes/overview.md#the-judging-routine), sized for a first contact.

1. **The ten-second test.** Can someone else find the main point, or the one thing they came for, in ten seconds?
2. **The source test.** Can every number, claim and link be traced back to your material? Anything the assistant added that you didn't supply gets removed or verified.
3. **The access test.** Is the contrast readable, the text large enough, and is there a text alternative for every chart?

## Practical risks

**Keep it to 90 minutes.** Use the 60-minute version for a shorter slot. One artifact per person, done well, beats a tour of every lane.

**Participants can't install anything.** If the skills need a terminal and Python, faculty won't get through setup in 90 minutes. Two options: a facilitator-run version, where participants bring their material, the facilitator drives the tools and participants make the decisions; or a packaged no-terminal path, tested on a colleague's laptop before anyone else sees it. Run the first pilot facilitator-led.

**Don't build it on Figma AI credits.** Education allowances vary by region, and some users saw theirs cut on December 1. Most Figma MCP tools don't spend Figma credits, so keep Figma Make and the Figma agent out of the main path.

**Websites need an ownership plan.** Each eligible Education user can publish one Figma Sites file, with no custom domain. A club site published from one student's account is tied to that student. Before running the club lane, find out what happens to an Education-plan site when the student's eligibility ends, and give clubs a handoff or export plan. Otherwise the site disappears when its builder graduates.

**Be honest about when not to use Figma.** A three-slide lab update stays in PowerPoint. A journal figure is plotted in code. A course page is edited in the LMS. Saying this out loud is what makes the rest of the pitch credible, and it matches the [use-case matrix](https://github.com/nikbearbrown/figma-workshops/blob/main/notes/use-case-matrix.md)'s advice to use the simpler tool when it wins.

**Measure return use, not applause.** A good room proves little. The evangelism question is whether people come back. Send a two-question opt-in follow-up three weeks later: did you use Figma again for something real, and what was it? That's the number to show Figma.
