# Kriyato — Mascot Guide

[Brand guidelines](BRAND_GUIDELINES.md) · [Content templates](CONTENT_TEMPLATES.md)

## Official characters and brand mascot

The Male and Female Kriyato characters are matching polished 3D business mascots wearing teal/green Kriyato jackets. Reuse the existing transparent expression cutouts rather than generating replacement characters.

### Human character expression sets

[Male expression sheet](../brand/human-character/male/EXPRESSION_SET.md) · [Female expression sheet](../brand/human-character/female/EXPRESSION_SET.md).

### Logo-based Kriyato mascot

- **Master asset:** [kriyato-mascot.png](../brand/mascot-concepts/kriyato-mascot.png).
- **Design:** Floating 3D Kriyato K-shaped mark, cyan/teal upper strokes, emerald lower section, dark face panel, glowing eyes and two friendly open hands.
- **Role:** Brand recognition, welcome and introduction scenes, AI/automation explainers, end cards, CTA accents and occasional brand-led posts.
- **Expression system:** The K-shaped mascot now has four additional transparent PNG variants plus the original welcome pose. It can support technical and brand-led stories, while the Male and Female expression sets remain the standard for human business narratives.

| Mascot variant | Pose / expression | Recommended use |
| --- | --- | --- |
| [Welcome / original](../brand/mascot-concepts/kriyato-mascot.png) | Friendly open hands | Intro, welcome, brand overview |
| [Investigating](../brand/mascot-concepts/kriyato-mascot-investigating.png) | Checking a tablet | Discovery, audit, AI analysis and diagnostics |
| [Needs attention](../brand/mascot-concepts/kriyato-mascot-needs-attention.png) | Raised stop hand, focused eyes | Warnings, bottlenecks and manual process problems |
| [Clear plan](../brand/mascot-concepts/kriyato-mascot-clear-plan.png) | Pointing right with a reassuring expression | Solutions, workflow diagrams and guided demos |
| [Resolved](../brand/mascot-concepts/kriyato-mascot-resolved.png) | Thumbs up | Completion, success, end cards and CTA |

The four new assets were generated from the original reference and have transparent backgrounds. Review them in the intended composition before final publication. No separate confused/questioning K-mascot pose exists yet; use the human state 01 for that specific hook or the original welcome mascot for brand introductions.
- **Consistency:** Preserve the recognizable K silhouette, colors, face panel and friendly appearance. Do not substitute it for the company logo or invent new official poses.

## Five official human character story states

| State ID | Intended pose | Scene / role | Example |
| --- | --- | --- | --- |
| `01-unclear-handoff` | Confused, questioning pose | Hook / pain point | Messy Excel files or missed WhatsApp leads |
| `02-investigating` | Looking at a tablet | Audit / diagnosis | “Where leads/stock get stuck” |
| `03-needs-attention` | Raised stop gesture + laptop visual | Warning / bottleneck | “Stop manual copy-pasting” |
| `04-clear-plan` | Pointing right with a smile | Solution / architecture | “Introducing custom portal workflow” |
| `05-resolved` | Thumbs up with a confident smile | Result / CTA | “Synced in real time · Message us on WhatsApp” |

**Existing artwork note:** State 03 is stored as `03-escalating.png` in both existing v1 expression sets. Their source notes describe a pause gesture with a closed folder, not a laptop. Use the existing cutout with a separate laptop/Excel visual when needed. Do not rename or alter the master files. The source notes also identify generated chest badges as approximate; replace them with the correct logo in final production artwork.

## Existing marketing assets (source of truth)

All paths below are relative to this Markdown file. The current source-of-truth asset folders are:

- [Male characters](../brand/human-character/male/)
- [Female characters](../brand/human-character/female/)
- [Kriyato mascot](../brand/mascot-concepts/kriyato-mascot.png)

```text
marketing/brand/
  human-character/
    male/       (5 expression PNGs + expression-board.png)
    female/     (5 expression PNGs + expression-board.png)
  mascot-concepts/
    kriyato-mascot.png
    kriyato-mascot-investigating.png
    kriyato-mascot-needs-attention.png
    kriyato-mascot-clear-plan.png
    kriyato-mascot-resolved.png
```

Use the existing source artwork directly for social production.

| State | Male master | Female master |
| --- | --- | --- |
| 01 | [01-unclear-handoff.png](../brand/human-character/male/01-unclear-handoff.png) | [01-unclear-handoff.png](../brand/human-character/female/01-unclear-handoff.png) |
| 02 | [02-investigating.png](../brand/human-character/male/02-investigating.png) | [02-investigating.png](../brand/human-character/female/02-investigating.png) |
| 03 | [03-escalating.png](../brand/human-character/male/03-escalating.png) | [03-escalating.png](../brand/human-character/female/03-escalating.png) |
| 04 | [04-clear-plan.png](../brand/human-character/male/04-clear-plan.png) | [04-clear-plan.png](../brand/human-character/female/04-clear-plan.png) |
| 05 | [05-resolved.png](../brand/human-character/male/05-resolved.png) | [05-resolved.png](../brand/human-character/female/05-resolved.png) |

Expression boards: [Male](../brand/human-character/male/expression-board.png) · [Female](../brand/human-character/female/expression-board.png).

## Public asset export convention

If a future web or creative tool needs a common public asset path, export from the marketing masters using these repository-relative paths:

```text
public/
└── assets/
    └── mascots/
        ├── male-01-unclear.png
        ├── male-02-investigating.png
        ├── male-03-needs-attention.png
        ├── male-04-clear-plan.png
        ├── male-05-resolved.png
        ├── female-01-unclear.png
        ├── female-02-investigating.png
        ├── female-03-needs-attention.png
        ├── female-04-clear-plan.png
        └── female-05-resolved.png
```

These are standardized export names for the human characters, not replacements for the existing marketing masters. If the logo-based mascot variants are ever exported publicly, retain their original filenames under `public/assets/mascots/`. The public directory is documented here only; no duplicate images are required for marketing production. In particular, map each existing `03-escalating.png` master to the corresponding `03-needs-attention.png` export.

## Production rules

- Use one human character consistently through each story unless a two-character scene is intentional. The logo-based Kriyato mascot can appear separately on the intro or end card or as a small brand accent.
- Keep original face, hairstyle, glasses, clothing, colors, proportions and 3D finish.
- Preserve transparent backgrounds, consistent visual scale and visible hand gestures or props.
- Position state 04 so its pointing gesture directs the viewer towards the workflow. Do not mirror visible lettering.
- Avoid covering the main headline, workflow labels or CTA.
- Match the narrative: confusion → diagnosis → warning → solution → resolution.
- Short campaigns can skip states, but the emotional progression should be clear.
- Use an exact logo overlay if the generated badge is visible and final brand accuracy is required.
