import json

import pytest

from scelta import ErroreGemini, MODELLI, classifica, forzatura, interpreta

ITEM = {"id": "1", "origine": "post", "didascalia": "Pizza al grano arso", "quando": "2026-12-20T18:00:00+0000"}


def _risposta(obj):
    return json.dumps({"candidates": [{"content": {"parts": [{"text": json.dumps(obj)}]}}]})


def test_forzatura():
    assert forzatura("Buonissima #Sito") == "si"
    assert forzatura("#nosito #sito") == "no"
    assert forzatura("#sitoweb nuovo") is None
    assert forzatura("") is None


def test_interpreta_pulisce_e_controlla():
    d = interpreta('```json\n{"tipo": "Avviso", "testo": "' + "x" * 200 + '", "data": "2026-12-25", "alt": "a"}\n```')
    assert d["tipo"] == "avviso" and d["data"] == "2026-12-25"
    assert len(d["testo"]) == 140
    assert interpreta('{"tipo": "boh", "data": "25/12"}') == {"tipo": "altro", "testo": "", "data": None, "alt": ""}
    assert interpreta("non è json")["tipo"] == "altro"
    assert interpreta('{"tipo": "piatto", "data": "2026-02-31"}')["data"] is None


def test_senza_chiave_solo_hashtag():
    assert classifica(ITEM, b"x", None)["tipo"] == "altro"
    assert classifica({**ITEM, "didascalia": "#sito"}, b"x", None)["tipo"] == "piatto"


def test_nosito_non_chiama_gemini():
    def invia(*a):
        raise AssertionError("non doveva chiamare Gemini")
    assert classifica({**ITEM, "didascalia": "ciao #nosito"}, b"x", "k", invia)["tipo"] == "altro"


def test_sito_forza_altro_in_piatto():
    invia = lambda url, corpo, h: (200, _risposta({"tipo": "altro", "alt": "foto"}))
    assert classifica({**ITEM, "didascalia": "#sito"}, b"x", "k", invia)["tipo"] == "piatto"


def test_secondo_modello_se_il_primo_e_occupato():
    chiamati = []

    def invia(url, corpo, headers):
        chiamati.append(url)
        assert headers["x-goog-api-key"] == "k"
        assert corpo["generationConfig"]["responseMimeType"] == "application/json"
        if len(chiamati) == 1:
            return 503, "occupato"
        return 200, _risposta({"tipo": "piatto", "alt": "Pizza"})

    d = classifica(ITEM, b"x", "k", invia)
    assert d["tipo"] == "piatto" and d["alt"] == "Pizza"
    assert MODELLI[0] in chiamati[0] and MODELLI[1] in chiamati[1]


def test_chiave_rifiutata():
    with pytest.raises(ErroreGemini, match="chiave"):
        classifica(ITEM, b"x", "k", lambda *a: (403, "no"))


def test_tutti_occupati():
    with pytest.raises(ErroreGemini):
        classifica(ITEM, b"x", "k", lambda *a: (503, "occupato"))
