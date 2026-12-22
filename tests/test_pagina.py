from datetime import date

import pytest

from pagina import html_avvisi, html_galleria, sostituisci


def _foto(i, alt="Pizza"):
    return {"id": str(i), "grande": f"{i}-1080.jpg", "piccola": f"{i}-540.jpg", "alt": alt,
            "link": f"https://www.instagram.com/p/{i}/", "quando": "2026-12-20T18:00:00+0000"}


def _avviso(i, fino, quando="2026-12-20T10:00:00+0000"):
    return {"id": str(i), "testo": f"Avviso {i}", "piccola": f"{i}-avviso.jpg",
            "link": "https://www.instagram.com/da_losco/", "quando": quando, "fino": fino}


def test_galleria_massimo_12_e_vuota_senza_foto():
    assert html_galleria([]) == ""
    html = html_galleria([_foto(i) for i in range(13)])
    assert html.count('class="ig-f"') == 12
    assert 'id="foto"' in html


def test_testi_di_instagram_escapati():
    html = html_galleria([_foto(1, alt='<b>Pizza & "bufala"</b>')])
    assert "<b>Pizza" not in html
    assert "&lt;b&gt;Pizza &amp; &quot;bufala&quot;&lt;/b&gt;" in html
    avv = html_avvisi([{**_avviso(1, "2026-12-30"), "testo": "Chiusi <script>"}], date(2026, 12, 22))
    assert "<script>" not in avv and "Chiusi &lt;script&gt;" in avv


def test_avvisi_scaduti_spariscono_e_massimo_due():
    oggi = date(2026, 12, 22)
    assert html_avvisi([_avviso(1, "2026-12-21")], oggi) == ""
    html = html_avvisi([_avviso(1, "2026-12-22", "2026-12-19T10:00:00+0000"),
                        _avviso(2, "2026-12-25", "2026-12-21T10:00:00+0000"),
                        _avviso(3, "2026-12-26", "2026-12-20T10:00:00+0000")], oggi)
    assert html.count('class="avv-r"') == 2
    assert html.index("Avviso 2") < html.index("Avviso 3") and "Avviso 1" not in html


def test_sostituisci_ripetibile_e_marcatori_obbligatori():
    pagina = "a<!-- X:INIZIO -->vecchio<!-- X:FINE -->b"
    una = sostituisci(pagina, "X", "nuovo")
    assert una == "a<!-- X:INIZIO -->nuovo<!-- X:FINE -->b"
    assert sostituisci(una, "X", "nuovo") == una
    with pytest.raises(ValueError):
        sostituisci("niente", "X", "y")
