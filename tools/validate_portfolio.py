from pathlib import Path
import re
import sys


ROOT = Path(__file__).resolve().parents[1]
HTML_FILES = ["index.html", "John_Degraft_Otoo_CV.html", "index john.html"]
errors = []

for name in HTML_FILES:
    path = ROOT / name
    if not path.is_file():
        errors.append(f"Missing HTML file: {name}")
        continue

    text = path.read_text(encoding="utf-8")
    if "<title>" not in text:
        errors.append(f"Missing <title>: {name}")
    if "<meta name=\"description\"" not in text:
        errors.append(f"Missing description metadata: {name}")

    for match in re.findall(r"""(?:href|src)="([^"#?]+)""", text):
        if (
            "://" in match
            or match.startswith(("mailto:", "tel:", "data:", "javascript:"))
        ):
            continue
        asset = match.lstrip("/")
        if not (ROOT / asset).exists():
            errors.append(f"Broken local reference in {name}: {match}")

for required in ["assets/site.css", "assets/site.js", "assets/jdo-mark.svg"]:
    if not (ROOT / required).is_file():
        errors.append(f"Missing required asset: {required}")

if errors:
    print("\n".join(errors), file=sys.stderr)
    raise SystemExit(1)

print("Portfolio validation passed.")
