"""Responsive image derivatives for the v2 site (site/).

Scans site/src for image paths (/assets/... and /media/...), writes WebP versions at a few widths into
site/public/media/r/ (never upscaling) and a manifest at site/src/data/images.json that components read
to build srcset. Originals are never modified. Re-run after adding images:

    python3 scripts/build-images.py
"""
from pathlib import Path
import hashlib
import json
import re

from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
OUT = SITE / "public/media/r"
MANIFEST = SITE / "src/data/images.json"
WIDTHS = [480, 960, 1600, 2400]
PATTERN = re.compile(r"""(?:['"`]|:\s)(/(?:assets|media)/[^'"`\s]+?\.(?:jpe?g|png|webp))""", re.I)


def disk_path(url: str) -> Path:
    if url.startswith("/assets/"):
        return ROOT / url.lstrip("/")
    return SITE / "public" / url.lstrip("/")


def palette(im: Image.Image, n: int = 5) -> list[str]:
    """The picture's n main colours, most common first: measured from the pixels, shown in the info panel."""
    small = im.copy()
    small.thumbnail((160, 160))
    q = small.quantize(colors=n, method=Image.Quantize.MEDIANCUT)
    pal = q.getpalette()[: n * 3]
    counts = sorted(q.getcolors(), reverse=True)
    return ["#%02x%02x%02x" % tuple(pal[i * 3: i * 3 + 3]) for _, i in counts if i < n]


def main() -> None:
    urls: set[str] = set()
    for f in (SITE / "src").rglob("*"):
        if f.suffix in {".astro", ".ts", ".md", ".mdx"}:
            urls.update(PATTERN.findall(f.read_text(encoding="utf-8")))
    # Paths built from templates in the source can't be found by the regex; list their folders here.
    for folder, pattern in [("assets/projects/djerba", "*.webp"), ("assets/photography", "*.jpg")]:
        urls.update("/" + str(p.relative_to(ROOT)) for p in (ROOT / folder).glob(pattern))
    urls = {u for u in urls if "${" not in u}
    OUT.mkdir(parents=True, exist_ok=True)
    manifest: dict[str, dict] = {}
    for url in sorted(urls):
        if url.startswith("/media/r/") or url.endswith(".png"):
            continue
        src = disk_path(url)
        if not src.exists():
            print("missing", url)
            continue
        im = Image.open(src)
        im = im.convert("RGB")
        # Named from the path and the file's content: a changed picture gets a new name, so no browser or CDN
        # can keep showing a cached old copy.
        stem = hashlib.sha1(url.encode() + src.read_bytes()).hexdigest()[:10] + "-" + src.stem[:40]
        variants = []
        for w in WIDTHS:
            if w > im.width and variants:
                break
            w = min(w, im.width)
            target = OUT / f"{stem}-{w}.webp"
            if not target.exists() or target.stat().st_mtime < src.stat().st_mtime:
                im.resize((w, round(im.height * w / im.width)), Image.LANCZOS).save(target, "WEBP", quality=78, method=6)
            variants.append({"w": w, "src": f"/media/r/{target.name}"})
            if w == im.width:
                break
        manifest[url] = {"width": im.width, "height": im.height, "variants": variants, "colors": palette(im)}
    # Remove derivatives no page uses any more (old names, removed pictures).
    keep = {v["src"].rsplit("/", 1)[1] for m in manifest.values() for v in m["variants"]}
    stale = [f for f in OUT.glob("*.webp") if f.name not in keep]
    for f in stale:
        f.unlink()
    if stale:
        print(f"removed {len(stale)} unused derivatives")
    MANIFEST.parent.mkdir(parents=True, exist_ok=True)
    MANIFEST.write_text(json.dumps(manifest, indent=1))
    print(f"{len(manifest)} images, manifest at {MANIFEST.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
