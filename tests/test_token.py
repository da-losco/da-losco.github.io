from datetime import date, timedelta

from aggiorna import gestisci_token, impronta, stato_vuoto

OGGI = date(2026, 12, 22)


def _stato(token, giorni_fa):
    s = stato_vuoto()
    d = (OGGI - timedelta(days=giorni_fa)).isoformat()
    s["token"] = {"impronta": impronta(token), "visto_il": d, "rinnovato_il": d}
    return s


def _vietato(*a):
    raise AssertionError("non doveva rinnovare")


def test_token_nuovo_non_si_rinnova_subito():
    stato, codice = gestisci_token(stato_vuoto(), "abc", True, OGGI, _vietato, _vietato)
    assert codice == 0
    assert stato["token"] == {"impronta": impronta("abc"), "visto_il": "2026-12-22", "rinnovato_il": "2026-12-22"}


def test_rinnovo_dopo_7_giorni_salva_solo_se_cambia(capsys):
    salvati = []
    stato, codice = gestisci_token(_stato("vecchio", 7), "vecchio", True, OGGI, lambda t: ("NUOVO123", 5184000), salvati.append)
    out = capsys.readouterr().out
    assert salvati == ["NUOVO123"] and codice == 0
    assert stato["token"]["impronta"] == impronta("NUOVO123") and stato["token"]["rinnovato_il"] == "2026-12-22"
    # il token compare solo nella riga che lo nasconde nei log
    assert [r for r in out.splitlines() if "NUOVO123" in r] == ["::add-mask::NUOVO123"]
    assert "vecchio" not in out
    salvati.clear()
    gestisci_token(_stato("stesso", 8), "stesso", True, OGGI, lambda t: ("stesso", 5184000), salvati.append)
    assert salvati == []


def test_senza_pat_avvisa_una_volta_al_giorno():
    stato, codice = gestisci_token(_stato("t", 51), "t", False, OGGI, _vietato, _vietato)
    assert codice == 1 and stato["avvisato_il"] == "2026-12-22"
    stato, codice = gestisci_token(stato, "t", False, OGGI, _vietato, _vietato)
    assert codice == 0
    _, codice = gestisci_token(_stato("t", 30), "t", False, OGGI, _vietato, _vietato)
    assert codice == 0


def test_rinnovo_fallito_non_rompe(capsys):
    def rotto(t):
        raise RuntimeError("rete")
    stato, codice = gestisci_token(_stato("t", 9), "t", True, OGGI, rotto, _vietato)
    assert codice == 0 and stato["token"]["rinnovato_il"] == (OGGI - timedelta(days=9)).isoformat()
