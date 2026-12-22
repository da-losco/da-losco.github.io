from datetime import date
from io import BytesIO

from PIL import Image

import ig
import aggiorna
from aggiorna import elabora, scadenza, stato_vuoto

OGGI = date(2026, 12, 22)


def _jpeg():
    out = BytesIO()
    Image.new("RGB", (400, 300), (180, 60, 40)).save(out, "JPEG")
    return out.getvalue()


FOTO = _jpeg()


def _post(i, quando, didascalia="Pizza", origine="post"):
    return {"id": str(i), "origine": origine, "didascalia": didascalia, "immagine_url": f"https://cdn/{i}.jpg",
            "link": f"https://www.instagram.com/p/{i}/", "quando": quando}


def _classifica(tipi):
    return lambda n, dati: {"tipo": tipi.get(n["id"], "altro"), "testo": "Chiusi il 25 dicembre",
                            "data": "2026-12-25" if tipi.get(n["id"]) == "avviso" else None, "alt": "Pizza"}


def test_normalizza_carosello_e_video():
    dati = {"data": [
        {"id": "1", "media_type": "CAROUSEL_ALBUM", "permalink": "p1", "timestamp": "t",
         "children": {"data": [{"media_type": "VIDEO", "thumbnail_url": "cop1"}, {"media_type": "IMAGE", "media_url": "img2"}]}},
        {"id": "2", "media_type": "VIDEO", "media_url": "video.mp4", "thumbnail_url": "cop2", "permalink": "p2", "timestamp": "t"},
        {"id": "3", "media_type": "IMAGE", "permalink": "p3", "timestamp": "t"},
    ]}
    lista = ig.contenuti("tok", leggi=lambda percorso, parametri: dati)
    assert [n["immagine_url"] for n in lista] == ["cop1", "cop2"]
    storie = ig.storie("tok", leggi=lambda p, q: {"data": [{"id": "9", "media_type": "IMAGE", "media_url": "s", "permalink": "x"}]})
    assert storie[0]["link"] == ig.PROFILO


def test_post_piatto_va_in_galleria_con_due_file():
    stato, scrivi, cancella = elabora(stato_vuoto(), [_post(1, "2026-12-20T18:00:00+0000")],
                                      lambda u: FOTO, _classifica({"1": "piatto"}), OGGI)
    assert [f["id"] for f in stato["foto"]] == ["1"]
    assert set(scrivi) == {"foto/1-1080.jpg", "foto/1-540.jpg"}
    assert "1" in stato["visti"] and cancella == []


def test_storia_buona_solo_se_avviso():
    nuovi = [_post(5, "2026-12-21T10:00:00+0000", "", "storia"), _post(6, "2026-12-21T11:00:00+0000", "", "storia")]
    stato, scrivi, _ = elabora(stato_vuoto(), nuovi, lambda u: FOTO, _classifica({"5": "piatto", "6": "avviso"}), OGGI)
    assert stato["foto"] == []
    assert [a["id"] for a in stato["avvisi"]] == ["6"]
    assert stato["avvisi"][0]["testo"] == "Chiusi il 25 dicembre" and stato["avvisi"][0]["fino"] == "2026-12-25"


def test_avviso_da_post_usa_le_parole_della_didascalia():
    nuovi = [_post(7, "2026-12-20T10:00:00+0000", "Il 25 siamo chiusi! Buone feste 🎄 #natale")]
    stato, _, _ = elabora(stato_vuoto(), nuovi, lambda u: FOTO, _classifica({"7": "avviso"}), OGGI)
    assert stato["avvisi"][0]["testo"] == "Il 25 siamo chiusi!"


def test_post_cancellato_o_nosito_esce_dal_sito():
    stato, _, _ = elabora(stato_vuoto(), [_post(1, "2026-12-18T10:00:00+0000"), _post(2, "2026-12-19T10:00:00+0000"),
                                          _post(3, "2026-12-20T10:00:00+0000")],
                          lambda u: FOTO, _classifica({"1": "piatto", "2": "piatto", "3": "piatto"}), OGGI)
    # il 2 è stato cancellato su Instagram, al 3 è stato aggiunto #nosito
    dopo = [_post(1, "2026-12-18T10:00:00+0000"), _post(3, "2026-12-20T10:00:00+0000", "Pizza #nosito")]
    stato, _, cancella = elabora(stato, dopo, lambda u: FOTO, _classifica({}), OGGI)
    assert [f["id"] for f in stato["foto"]] == ["1"]
    assert set(cancella) == {"2-1080.jpg", "2-540.jpg", "3-1080.jpg", "3-540.jpg"}


def test_foto_vecchia_fuori_dalla_lettura_resta():
    stato, _, _ = elabora(stato_vuoto(), [_post(1, "2026-11-01T10:00:00+0000")], lambda u: FOTO,
                          _classifica({"1": "piatto"}), OGGI)
    stato, _, cancella = elabora(stato, [_post(9, "2026-12-20T10:00:00+0000")], lambda u: FOTO, _classifica({}), OGGI)
    assert [f["id"] for f in stato["foto"]] == ["1"] and cancella == []


def test_errore_non_segna_visto_e_dopo_5_tentativi_si_arrende():
    def rotta(u):
        raise ig.ErroreIG("giù")
    stato = stato_vuoto()
    for _ in range(4):
        stato, _, _ = elabora(stato, [_post(1, "2026-12-20T10:00:00+0000")], rotta, _classifica({}), OGGI)
    assert "1" not in stato["visti"] and stato["tentativi"]["1"] == 4
    stato, _, _ = elabora(stato, [_post(1, "2026-12-20T10:00:00+0000")], rotta, _classifica({}), OGGI)
    assert "1" in stato["visti"] and "1" not in stato["tentativi"]


def test_massimo_12_foto_e_avvisi_scaduti_tolti():
    nuovi = [_post(i, f"2026-12-{i + 1:02d}T10:00:00+0000") for i in range(14)]
    stato, _, cancella = elabora(stato_vuoto(), nuovi, lambda u: FOTO, _classifica({str(i): "piatto" for i in range(14)}), OGGI)
    assert len(stato["foto"]) == 12 and stato["foto"][0]["id"] == "13"
    assert {"0-1080.jpg", "1-540.jpg"} <= set(cancella)
    stato["avvisi"] = [{"id": "a", "testo": "x", "piccola": "a-avviso.jpg", "link": "l", "quando": "q", "fino": "2026-12-21"}]
    stato, _, cancella = elabora(stato, [], lambda u: FOTO, _classifica({}), OGGI)
    assert stato["avvisi"] == [] and cancella == ["a-avviso.jpg"]


def test_testo_pulito_e_scadenza():
    assert aggiorna.testo_pulito("Chiusi il 25! 🎄 #natale") == "Chiusi il 25!"
    assert aggiorna.testo_pulito("@da_losco   ciao a tutti") == "ciao a tutti"
    assert scadenza("2026-12-25", "2026-12-20T10:00:00+0000", "post") == date(2026, 12, 25)
    assert scadenza(None, "2026-12-20T10:00:00+0000", "post") == date(2026, 12, 27)
    assert scadenza(None, "2026-12-20T10:00:00+0000", "storia") == date(2026, 12, 22)
    assert scadenza("2027-06-01", "2026-12-20T10:00:00+0000", "post") == date(2027, 2, 18)  # max 60 giorni
