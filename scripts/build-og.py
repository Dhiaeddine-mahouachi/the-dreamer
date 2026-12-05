"""Open Graph share images (1200×630 JPEG) for the v2 site, cropped from the client's own frames.

    python3 scripts/build-og.py

Writes site/public/media/og/<name>.jpg. Films use their card image (or hero image); pages use the frames listed below.
"""
from pathlib import Path
import re
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
SITE = ROOT / "site"
OUT = SITE / "public/media/og"
W, H = 1200, 630

PAGES = {  # page -> (image, vertical focus 0..1)
    "default": ("/media/hero/poster-wildlife.jpg", 0.5),
    "films": ("/media/films/tunisia/frame-09.jpg", 0.5),
    "photography": ("/assets/photography/469728961.jpg", 0.35),
    "about": ("/media/about/wildlife-poster.jpg", 0.45),
    "impact": ("/media/impact/fieldwork-poster.jpg", 0.5),
    "contact": ("/media/films/defender/still-5-6.jpg", 0.5),
    "stories": ("/assets/documentaries-poster.jpg", 0.5),
    "species": ("/assets/photography/573570378.jpg", 0.4),
    "places": ("/media/films/tunisia/frame-02.jpg", 0.5),
}


def disk(url: str) -> Path:
    return ROOT / url.lstrip("/") if url.startswith("/assets/") else SITE / "public" / url.lstrip("/")


def cover(src: Path, dst: Path, fy: float = 0.5) -> None:
    im = Image.open(src).convert("RGB")
    scale = max(W / im.width, H / im.height)
    im = im.resize((round(im.width * scale), round(im.height * scale)), Image.LANCZOS)
    x = (im.width - W) // 2
    y = round((im.height - H) * fy)
    im.crop((x, y, x + W, y + H)).save(dst, "JPEG", quality=82, optimize=True, progressive=True)


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, (url, fy) in PAGES.items():
        cover(disk(url), OUT / f"{name}.jpg", fy)
    for md in sorted((SITE / "src/content/films").glob("*.md")):
        fm = md.read_text(encoding="utf-8").split("---")[1]
        card = re.search(r"^card:\s*\n\s+image:\s*(\S+)", fm, re.M)
        hero = re.search(r"^hero:[\s\S]*?\n\s+image:\s*(\S+)", fm, re.M)
        url = (card or hero).group(1) if (card or hero) else PAGES["default"][0]
        cover(disk(url), OUT / f"film-{md.stem}.jpg", 0.1 if "-yt." in url else 0.4 if "4x5" in fm or "djerba" in url else 0.5)
    # Field notes: their lead image (AUDIT step 93).
    for md in sorted((SITE / "src/content/stories").glob("*.md")):
        lead = re.search(r"^lead:\s*\{\s*src:\s*(\S+?),", md.read_text(encoding="utf-8"), re.M)
        if lead:
            cover(disk(lead.group(1)), OUT / f"story-{md.stem}.jpg", 0.45)
    print(sorted(p.name for p in OUT.iterdir()))


if __name__ == "__main__":
    main()
