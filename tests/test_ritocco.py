import random
from io import BytesIO

from PIL import Image, ImageStat

from ritocco import per_ia, ritocca


def _jpeg(img):
    out = BytesIO()
    img.save(out, "JPEG", quality=92)
    return out.getvalue()


def _apri(dati):
    return Image.open(BytesIO(dati))


def _rumore(w, h, media, ampiezza=30, seme=1):
    rnd = random.Random(seme)
    img = Image.new("RGB", (w, h))
    img.putdata([tuple(max(0, min(255, media + rnd.randint(-ampiezza, ampiezza))) for _ in range(3)) for _ in range(w * h)])
    return img


def test_piatto_tagliato_in_4_5_due_misure():
    g, p = ritocca(_jpeg(_rumore(160, 90, 120)), "piatto")
    assert _apri(g).size == (1080, 1350)
    assert _apri(p).size == (540, 675)


def test_avviso_non_tagliato_lato_massimo_1080():
    g, p = ritocca(_jpeg(Image.new("RGB", (1080, 1920), (200, 30, 30))), "avviso")
    w, h = _apri(g).size
    assert h == 1080 and abs(w - 607.5) <= 1  # stessa forma, niente taglio
    assert max(_apri(p).size) <= 540


def test_piatto_scuro_diventa_piu_luminoso():
    scura = _rumore(120, 150, 70)
    g, _ = ritocca(_jpeg(scura), "piatto")
    prima = ImageStat.Stat(scura.convert("L")).mean[0]
    dopo = ImageStat.Stat(_apri(g).convert("L")).mean[0]
    assert dopo > prima + 5


def test_locale_resta_vicino_all_originale():
    foto = _rumore(120, 150, 140)
    g, _ = ritocca(_jpeg(foto), "locale")
    prima = ImageStat.Stat(foto.convert("L")).mean[0]
    dopo = ImageStat.Stat(_apri(g).convert("L")).mean[0]
    assert abs(dopo - prima) < 25


def test_per_ia_lato_massimo_768():
    piccola = per_ia(_jpeg(Image.new("RGB", (3000, 2000), (10, 20, 30))))
    assert max(_apri(piccola).size) == 768
