# Quote revisions and repair handovers

Two fictional workflow stories for Kriyato. Each opens with a familiar handoff problem and closes with one proposed change.

| Story | Carousel · 1080 × 1350 | Reel · 1080 × 1920 | Widescreen · 1920 × 1080 |
| --- | --- | --- | --- |
| Sales quote revisions | [1 · Outdated quote](quote/01-problem.png) · [2 · Approved copy](quote/02-solution.png) | [10-second Reel](quote/reel.mp4) | [10-second film](quote/widescreen.mp4) |
| Repair shift handover | [1 · Unlabelled job](repair/01-problem.png) · [2 · Attached job card](repair/02-solution.png) | [10-second Reel](repair/reel.mp4) | [10-second film](repair/widescreen.mp4) |

## Suggested captions

**Sales quotes.** A buyer asks for the revised price. Your team has two PDFs for the same lamp. Which one goes out? Give sales one approved copy to share and keep earlier revisions in the quote history. Message Kriyato on WhatsApp to talk through your quoting process.

**Repair handovers.** A fan is waiting for a replacement switch when the shift changes. A job card can tell the next technician which part goes with it and what to do next. Message Kriyato on WhatsApp to talk through your repair handovers.

## Reuse

The [transparent illustrations](../../brand/workflow-pairs/README.md) can be reused independently. The videos use English on-screen copy and the [original Kriyato instrumental bed](../../ads/launch/01-operations/v2/ad01-original-bed.wav).

To change the copy, edit `STORIES` in [render.py](render.py). With Python, Pillow and FFmpeg installed, run `python render.py --story quote` or `python render.py --story repair` from this folder to regenerate that story’s exports.
