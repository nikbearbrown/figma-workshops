# Figma Make workshop chooser

[Open the inspectable Figma Make source and run its preview](https://www.figma.com/make/wUyPForuXD5E2gtFlEm3Yl). This is a viewable Make file, not a deployed public website.

Figma Make generated the UI and state transitions. The HTML, app and styling here are the exported source. The Vite configuration is replaced with a portable equivalent; proprietary editor scaffolding and deployment metadata are omitted.

To run locally with current Node and pnpm:

```sh
pnpm install --frozen-lockfile
pnpm dev
```

## Demonstration and checks

Pick one of three workshops, choose a breakout, and switch between the 90-minute and 60-minute schedule. In **Workshop 3 → Practice and feedback**, try the fictional kit-return example. The public demo has no fresh-case solution or real participant data.

Checked in the Figma Make preview: compact mode kept 20 minutes of lecture and 10 of discussion, Workshop 3 exposed its three labs, blank responses were blocked at both gates, and valid route-plus-rationale responses reached the worked answer only after two decisions. The check does not judge reasoning quality or show learning gains.

Original code export used for this mirror: SHA-256 `39826acddc46d9e057feb21b3055a26493b532b65ed163f756c2569ce2c9a60a`.
