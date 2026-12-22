"""Ritocco automatico e leggero delle foto prese da Instagram.

Regola: si sistemano luce e colori, non si cambia mai il piatto.
"""
from io import BytesIO

from PIL import Image, ImageDraw, ImageEnhance, ImageFilter, ImageOps, ImageStat

GRANDE = (1080, 1350)  # 4:5
PICCOLA = (540, 675)
LANCZOS = Image.Resampling.LANCZOS


def _apri(dati: bytes) -> Image.Image:
    img = ImageOps.exif_transpose(Image.open(BytesIO(dati)))
    return img.convert("RGB")


def _jpeg(img: Image.Image, qualita: int = 82) -> bytes:
    out = BytesIO()
    img.save(out, "JPEG", quality=qualita, progressive=True)
    return out.getvalue()


def _luce(img: Image.Image) -> float:
    return ImageStat.Stat(img.convert("L")).mean[0]


def _vignetta(img: Image.Image, forza: float) -> Image.Image:
    w, h = img.size
    maschera = Image.new("L", (w, h), 0)
    ImageDraw.Draw(maschera).ellipse((-w * 0.15, -h * 0.1, w * 1.15, h * 1.1), fill=255)
    maschera = maschera.filter(ImageFilter.GaussianBlur(min(w, h) * 0.12))
    return Image.composite(img, ImageEnhance.Brightness(img).enhance(1 - forza), maschera)


def _piatto(img: Image.Image) -> Image.Image:
    """Foto di cibo: più calda, viva e nitida, per invogliare."""
    img = Image.blend(img, ImageOps.autocontrast(img, cutoff=1), 0.6)
    luce = _luce(img)
    if luce < 105:
        img = ImageEnhance.Brightness(img).enhance(1.10)
    elif luce < 125:
        img = ImageEnhance.Brightness(img).enhance(1.05)
    img = ImageEnhance.Color(img).enhance(1.15)
    img = ImageEnhance.Contrast(img).enhance(1.06)
    r, g, b = img.split()
    r = r.point(lambda v: min(255, round(v * 1.04)))
    b = b.point(lambda v: round(v * 0.96))
    img = Image.merge("RGB", (r, g, b))
    img = img.filter(ImageFilter.UnsharpMask(radius=2, percent=70, threshold=3))
    return _vignetta(img, 0.10)


def _locale(img: Image.Image) -> Image.Image:
    """Sala, forno, esterno: solo una sistemata."""
    img = Image.blend(img, ImageOps.autocontrast(img, cutoff=0.5), 0.4)
    img = ImageEnhance.Color(img).enhance(1.05)
    return img.filter(ImageFilter.UnsharpMask(radius=1.5, percent=50, threshold=3))


def ritocca(dati: bytes, tipo: str) -> tuple[bytes, bytes]:
    """Restituisce (grande, piccola) in JPEG. Gli avvisi non vengono tagliati né ritoccati."""
    img = _apri(dati)
    if tipo == "avviso":
        img.thumbnail((1080, 1080), LANCZOS)
        piccola = img.copy()
        piccola.thumbnail((540, 540), LANCZOS)
        return _jpeg(img), _jpeg(piccola)
    img = ImageOps.fit(img, GRANDE, method=LANCZOS, centering=(0.5, 0.5))
    img = _piatto(img) if tipo == "piatto" else _locale(img)
    return _jpeg(img), _jpeg(img.resize(PICCOLA, LANCZOS))


def per_ia(dati: bytes) -> bytes:
    """Copia piccola da mandare a Gemini (meno dati, stessa scelta)."""
    img = _apri(dati)
    img.thumbnail((768, 768), LANCZOS)
    return _jpeg(img, 80)
