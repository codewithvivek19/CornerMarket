#!/usr/bin/env python3
"""Generate site images through the local Codex CLI (your ChatGPT plan), as cheaply as possible.

Usage:
  python3 v2/tools/codex_img.py --name menu-pie --prompt "a slice of apple pie on a plate"
  python3 v2/tools/codex_img.py --jobs images.json        # [{"name": "...", "prompt": "...", "shape": "portrait"}]
Options: --ref IMG (repeatable) --style TEXT --shape portrait|square|landscape  --out DIR  --force  --effort low|medium  --model MODEL  --dry-run

Why it is lean:
  * --ignore-user-config: skips ~/.codex/config.toml (its high reasoning effort and extra MCP servers)
  * low reasoning effort, ephemeral session, run in an empty temp folder (nothing to read)
  * one Codex run for the whole batch, prompt fed through stdin, told to call the image tool once per image
  * converts to webp and writes a small thumbnail so checking the result stays cheap
"""
import argparse, json, re, shutil, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image

CODEX = "/Applications/ChatGPT.app/Contents/Resources/codex-cli/bin/codex"
ROOT = Path(__file__).resolve().parents[2]
STYLE = ("Realistic, appetizing food/product photograph for a small Blue Ridge country cafe and market. "
         "Soft warm studio light, plain soft peach backdrop (#f2dcc6) unless the prompt says otherwise, "
         "subject centered with breathing room. No text, no logos, no labels, no brand marks, no watermark.")
SHAPES = {"portrait": "portrait 2:3", "square": "square 1:1", "landscape": "landscape 3:2"}


def build_prompt(jobs, style, refs):
    lines = [f"- {j['name']}.png ({SHAPES[j.get('shape', 'portrait')]}): {j['prompt']}" for j in jobs]
    return (
        "You are an image generator only. For each item below, call the image generation tool exactly once, "
        "then save the result in the current directory under the given file name. Do not read files, browse, "
        "plan, or explain. If an image cannot be made, skip it.\n\n"
        + ("The attached reference images show the exact subjects to depict; match their structure and quality.\n" if refs else "") +
        f"Style for every image: {style}\n\nImages:\n" + "\n".join(lines) +
        "\n\nFinal reply: one line per file, either the file name or FAILED <name>. Nothing else."
    )


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--jobs"); ap.add_argument("--name"); ap.add_argument("--prompt")
    ap.add_argument("--shape", default="portrait", choices=SHAPES)
    ap.add_argument("--out", default=str(ROOT / "assets/img/v2"))
    ap.add_argument("--effort", default="low"); ap.add_argument("--model")
    ap.add_argument("--style", default=STYLE, help="replace the default food-photo style")
    ap.add_argument("--ref", action="append", default=[], help="reference image (repeatable)")
    ap.add_argument("--force", action="store_true"); ap.add_argument("--dry-run", action="store_true")
    a = ap.parse_args()

    jobs = json.loads(Path(a.jobs).read_text()) if a.jobs else [{"name": a.name, "prompt": a.prompt, "shape": a.shape}]
    if not all(j.get("name") and j.get("prompt") for j in jobs):
        sys.exit("each image needs a name and a prompt")
    out = Path(a.out); out.mkdir(parents=True, exist_ok=True)
    clash = [j["name"] for j in jobs if (out / f"{j['name']}.webp").exists()]
    if clash and not a.force:
        sys.exit(f"already exist (use --force to replace): {', '.join(clash)}")

    prompt = build_prompt(jobs, a.style, a.ref)
    if a.dry_run:
        print(prompt); return

    work = Path(tempfile.mkdtemp(prefix="codex-img-"))
    cmd = [CODEX, "exec"]
    for r in a.ref:
        cmd += ["-i", str(Path(r).resolve())]
    cmd += ["--skip-git-repo-check", "--ephemeral", "--ignore-user-config",
           "-s", "workspace-write", "-c", f'model_reasoning_effort="{a.effort}"', "-C", str(work)]
    if a.model:
        cmd += ["-m", a.model]
    r = subprocess.run(cmd, input=prompt, text=True, capture_output=True, timeout=300 * len(jobs))
    log = r.stdout + r.stderr
    m = re.search(r"tokens used\s*\n?\s*([\d,]+)", log)
    tokens = m.group(1) if m else "?"

    thumbs = work / "thumbs"; thumbs.mkdir()
    done, failed = [], []
    for j in jobs:
        png = work / f"{j['name']}.png"
        if not png.exists():
            failed.append(j["name"]); continue
        im = Image.open(png).convert("RGB")
        im.thumbnail((1600, 1600))
        im.save(out / f"{j['name']}.webp", "WEBP", quality=82, method=6)
        im.thumbnail((360, 360)); im.save(thumbs / f"{j['name']}.jpg", quality=70)
        done.append(j["name"])

    print(f"codex tokens used: {tokens}")
    for n in done:
        print(f"saved {out / (n + '.webp')}  thumb {thumbs / (n + '.jpg')}")
    if failed:
        print("FAILED:", ", ".join(failed))
        print(log[-1500:])
        sys.exit(1)


if __name__ == "__main__":
    main()
