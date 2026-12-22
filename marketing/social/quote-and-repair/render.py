"""Render the Kriyato quote and repair stories. Requires Pillow and FFmpeg on PATH."""
import argparse
from pathlib import Path
import shutil
import subprocess
from tempfile import TemporaryDirectory

from PIL import Image, ImageDraw, ImageFont

KIT = Path(__file__).resolve().parent
MARKETING = KIT.parents[1]
ART = MARKETING / "brand" / "workflow-pairs"
FONT = MARKETING / "social" / "workflow-kit" / "fonts" / "Inter.ttf"
MUSIC = MARKETING / "ads" / "launch" / "01-operations" / "v2" / "ad01-original-bed.wav"

STORIES = {
    "quote": {
        "label": "Sales desk",
        "problem": (("Which quote", "did they get?"),
                    "The price changed. Last week’s PDF is still in the sales chat."),
        "solution": (("One approved", "quote to send."),
                     "Keep the current price on one approved copy. Archive the earlier revisions."),
    },
    "repair": {
        "label": "Repair bench",
        "problem": (("Shift’s over.", "What’s next?"),
                    "A fan is waiting on the bench. Only the last technician knows which part it needs."),
        "solution": (("Give the repair", "a job card."),
                     "Record the part it needs, who takes over and what they should do next."),
    },
}
FORMATS = {"carousel": (1080, 1350), "reel": (1080, 1920), "widescreen": (1920, 1080)}
FPS = 24
DURATION = 10


def typeface(size, weight):
    font = ImageFont.truetype(str(FONT), size)
    font.set_variation_by_axes([24, weight])
    return font


def wrap(draw, value, font, width):
    rows = []
    for word in value.split():
        if rows and draw.textlength(rows[-1] + " " + word, font=font) <= width:
            rows[-1] += " " + word
        else:
            rows.append(word)
    return rows


def art_layers(story, state, shape):
    w, h = FORMATS[shape]
    solved = state == "solution"
    landscape = shape == "widescreen"
    reel = shape == "reel"
    paper = "#F6F7F2" if not solved else "#0C3037"
    ink = "#132D32" if not solved else "#F7FBF7"
    accent = "#126D66" if not solved else "#97E7CC"
    sub = "#425956" if not solved else "#C6DBD5"
    rule = "#BBCFC5" if not solved else "#4E7472"
    plate = Image.new("RGB", (w, h), paper)
    draw = ImageDraw.Draw(plate)
    margin = 94 if landscape else 72
    header_y = 174 if reel else 65
    right = w - margin - (44 if reel else 0)
    logo = Image.open(MARKETING / "brand" / "identity" /
                      ("lockup-for-dark.png" if solved else "lockup-for-light.png")).convert("RGBA")
    logo = logo.crop(logo.getbbox())
    logo.thumbnail((255, 48), Image.Resampling.LANCZOS)
    plate.paste(logo, (margin, header_y), logo)
    draw.text((right, header_y + 13), STORIES[story]["label"] + "  /  Workflow concept",
              font=typeface(24, 540), fill=sub, anchor="rt")
    draw.line((margin, header_y + 75, right, header_y + 75), fill=rule, width=2)

    if landscape:
        bounds = (1000, 185, 1770, 925)
        title_y, title_size, copy_width, footer_y = 324, 105, 800, 925
    elif reel:
        bounds = (115, 290, 932, 988)
        title_y, title_size, copy_width, footer_y = 1020, 100, 858, 1590
    else:
        bounds = (140, 172, 940, 724)
        title_y, title_size, copy_width, footer_y = 757, 93, 928, 1230

    headings, body = STORIES[story][state]
    headline = typeface(title_size, 720)
    for i, line in enumerate(headings):
        assert draw.textlength(line, font=headline) < copy_width
        draw.text((margin, title_y + i * title_size), line, font=headline,
                  fill=accent if i else ink, anchor="lt")
    body_font = typeface(39 if not landscape else 38, 460)
    lines = wrap(draw, body, body_font, copy_width)
    y = title_y + title_size * 2 + 29
    for line in lines:
        draw.text((margin, y), line, font=body_font, fill=sub, anchor="lt")
        y += 51
    assert y < footer_y - 15, (shape, story, state, y)
    draw.line((margin, footer_y, right, footer_y), fill=rule, width=2)
    note = ("Message Kriyato on WhatsApp  ↗" if solved else
            ("Next   /   The approved copy" if story == "quote" else "Next   /   The handover"))
    draw.text((margin, footer_y + 25), note, font=typeface(29, 620), fill=accent, anchor="lt")
    if shape == "carousel":
        draw.text((right, footer_y + 27), "2 / 2" if solved else "1 / 2",
                  font=typeface(25, 520), fill=sub, anchor="rt")

    art = Image.open(ART / f"{story}-{state}.png").convert("RGBA")
    art = art.crop(art.getchannel("A").getbbox())
    left, top, end_x, end_y = bounds
    art.thumbnail((end_x-left, end_y-top), Image.Resampling.LANCZOS)
    x = (left + end_x - art.width) // 2
    y = (top + end_y - art.height) // 2
    return plate, art, x, y


def render(story, shape, ffmpeg, scratch):
    target = KIT / story
    target.mkdir(exist_ok=True)
    sources, filters = [], []
    for i, state in enumerate(("problem", "solution")):
        plate, art, x, y = art_layers(story, state, shape)
        if shape == "carousel":
            plate.paste(art, (x, y), art)
            plate.save(target / f"0{i+1}-{state}.png")
            continue
        prefix = scratch / f"{story}-{shape}-{state}"
        for suffix, image in (("plate", plate), ("art", art)):
            layer = Path(f"{prefix}-{suffix}.png")
            image.save(layer)
            sources.extend(["-loop", "1", "-framerate", str(FPS), "-i", str(layer)])
        length = 4.75 if i == 0 else 5.5
        # Only the object moves. The reading surface and typography stay fixed.
        filters.append(f"[{2*i}:v][{2*i+1}:v]overlay=x={x}:"
                       f"y='{y}+10*cos(PI*t/{length})',trim=duration={length},"
                       f"setpts=PTS-STARTPTS,setsar=1,format=yuv420p[s{i}]")
    if shape == "carousel":
        return
    filters.append("[s0][s1]xfade=transition=fade:duration=0.25:offset=4.5,format=yuv420p[v]")
    subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", *sources, "-i", str(MUSIC),
                    "-filter_complex_threads", "2", "-filter_complex", ";".join(filters),
                    "-map", "[v]", "-map", "4:a", "-t", str(DURATION), "-af",
                    "volume=0.82,afade=t=in:d=0.2,afade=t=out:st=9.5:d=0.5",
                    "-threads", "3", "-c:v", "libx264", "-preset", "veryfast", "-crf", "17",
                    "-c:a", "aac", "-b:a", "160k", "-movflags", "+faststart",
                    str(target / f"{shape}.mp4")], check=True)


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--story", choices=STORIES, help="Render only this story")
    parser.add_argument("--ffmpeg", default=shutil.which("ffmpeg"))
    args = parser.parse_args()
    if not args.ffmpeg:
        parser.error("Pass --ffmpeg with the path to your FFmpeg executable")
    with TemporaryDirectory() as scratch:
        for story in ([args.story] if args.story else STORIES):
            for shape in FORMATS:
                render(story, shape, args.ffmpeg, Path(scratch))
