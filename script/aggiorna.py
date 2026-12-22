"""Aggiorna il sito con i contenuti nuovi di Instagram. Lo lancia il workflow ogni ora.

Segreti (in GitHub, li inserisce Alessio): IG_TOKEN, GEMINI_KEY, GH_PAT (solo per salvare il token rinnovato).
"""
import copy
import hashlib
import json
import os
import re
import sys
import tempfile
from datetime import date, datetime, timedelta, timezone
from pathlib import Path
from zoneinfo import ZoneInfo

import ig
import pagina
import ritocco
import scelta

RADICE = Path(__file__).resolve().parent.parent
SITO = RADICE / "sito"
STATO = SITO / "dati" / "instagram.json"
MAX_TENTATIVI = 5
MAX_VISTI = 500
EMOJI = re.compile("[\U0001F000-\U0001FAFF\u2600-\u27BF\uFE0F\u200D]")


def stato_vuoto() -> dict:
    return {"visti": [], "tentativi": {}, "foto": [], "avvisi": [], "token": {}, "controllato_il": "", "avvisato_il": ""}


def carica_stato(percorso: Path = STATO) -> dict:
    try:
        letto = json.loads(percorso.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        letto = {}
    stato = stato_vuoto()
    stato.update(letto if isinstance(letto, dict) else {})
    return stato


def _data(quando: str) -> datetime:
    try:
        return datetime.strptime(quando, "%Y-%m-%dT%H:%M:%S%z")
    except (TypeError, ValueError):
        return datetime(1970, 1, 1, tzinfo=timezone.utc)


def _nome(id_: str) -> str:
    return re.sub(r"[^0-9A-Za-z_-]", "", id_)[:40] or "x"


def testo_pulito(didascalia: str) -> str:
    """Prima frase della didascalia, senza hashtag, menzioni ed emoji."""
    t = re.sub(r"[#@][\w.]+", "", didascalia or "")
    t = re.sub(r"\s+", " ", EMOJI.sub("", t)).strip()
    frase = re.match(r"(.+?[.!?])(\s|$)", t)
    return (frase.group(1) if frase else t)[:140].strip()


def scadenza(data: str | None, quando: str, origine: str) -> date:
    """Ultimo giorno in cui l'avviso si vede."""
    pubblicato = _data(quando).date()
    if data:
        try:
            return min(date.fromisoformat(data), pubblicato + timedelta(days=60))
        except ValueError:
            pass
    return pubblicato + timedelta(days=7 if origine == "post" else 2)


def elabora(stato: dict, nuovi: list[dict], scarica, classifica, oggi: date) -> tuple[dict, dict[str, bytes], list[str]]:
    """Restituisce (stato nuovo, file da scrivere sotto sito/, nomi in sito/foto da cancellare)."""
    stato = copy.deepcopy(stato)
    scrivi: dict[str, bytes] = {}
    cancella: list[str] = []
    visti = list(stato.get("visti", []))
    tentativi = dict(stato.get("tentativi", {}))

    # 1) Togli dal sito i post cancellati su Instagram o marcati #nosito dopo
    post = {n["id"]: n for n in nuovi if n["origine"] == "post"}
    if post:
        piu_vecchio = min(_data(n["quando"]) for n in post.values())

        def da_togliere(voce: dict) -> bool:
            n = post.get(voce["id"])
            if n is None:
                return _data(voce["quando"]) >= piu_vecchio
            return scelta.forzatura(n["didascalia"]) == "no"

        for chiave, file in (("foto", ("grande", "piccola")), ("avvisi", ("piccola",))):
            tieni = []
            for voce in stato[chiave]:
                if voce.get("origine", "post") == "post" and da_togliere(voce):
                    cancella += [voce[f] for f in file]
                else:
                    tieni.append(voce)
            stato[chiave] = tieni

    # 2) Contenuti mai visti
    for n in nuovi:
        if n["id"] in visti:
            continue
        try:
            dati = scarica(n["immagine_url"])
            esito = classifica(n, dati)
        except Exception as e:  # rete, Gemini, foto rovinata: si riprova al giro dopo
            tentativi[n["id"]] = tentativi.get(n["id"], 0) + 1
            print(f"Salto {n['origine']} {n['id']} (tentativo {tentativi[n['id']]}): {e}")
            if tentativi[n["id"]] >= MAX_TENTATIVI:
                tentativi.pop(n["id"])
                visti.append(n["id"])
            continue
        tentativi.pop(n["id"], None)
        visti.append(n["id"])
        tipo, nome = esito["tipo"], _nome(n["id"])
        if n["origine"] == "post" and tipo in ("piatto", "locale"):
            grande, piccola = ritocco.ritocca(dati, tipo)
            scrivi[f"foto/{nome}-1080.jpg"], scrivi[f"foto/{nome}-540.jpg"] = grande, piccola
            stato["foto"].append({"id": n["id"], "tipo": tipo, "grande": f"{nome}-1080.jpg", "piccola": f"{nome}-540.jpg",
                                  "alt": esito.get("alt", ""), "link": n["link"], "quando": n["quando"]})
        elif tipo == "avviso":
            testo = (testo_pulito(n["didascalia"]) if n["origine"] == "post" else "") or esito.get("testo", "")
            if not testo:
                continue
            _, piccola = ritocco.ritocca(dati, "avviso")
            scrivi[f"foto/{nome}-avviso.jpg"] = piccola
            stato["avvisi"].append({"id": n["id"], "origine": n["origine"], "testo": testo, "piccola": f"{nome}-avviso.jpg",
                                    "link": n["link"], "quando": n["quando"],
                                    "fino": scadenza(esito.get("data"), n["quando"], n["origine"]).isoformat()})

    # 3) Ordine, limiti, scadenze
    stato["foto"].sort(key=lambda f: _data(f["quando"]), reverse=True)
    for f in stato["foto"][pagina.MAX_FOTO:]:
        cancella += [f["grande"], f["piccola"]]
    stato["foto"] = stato["foto"][: pagina.MAX_FOTO]
    vivi = []
    for a in stato["avvisi"]:
        if date.fromisoformat(a["fino"]) >= oggi:
            vivi.append(a)
        else:
            cancella.append(a["piccola"])
    stato["avvisi"] = vivi
    stato["visti"] = visti[-MAX_VISTI:]
    stato["tentativi"] = tentativi
    return stato, scrivi, cancella


def impronta(token: str) -> str:
    return hashlib.sha256(token.encode()).hexdigest()[:12]


def allarme(stato: dict, oggi: date, messaggio: str) -> int:
    """Run rosso (GitHub manda una mail) al massimo una volta al giorno."""
    print(f"::error::{messaggio}")
    if stato.get("avvisato_il") == oggi.isoformat():
        return 0
    stato["avvisato_il"] = oggi.isoformat()
    return 1


def gestisci_token(stato: dict, token: str, ha_pat: bool, oggi: date, rinnova, scrivi) -> tuple[dict, int]:
    stato = copy.deepcopy(stato)
    t = dict(stato.get("token") or {})
    if t.get("impronta") != impronta(token):
        t = {"impronta": impronta(token), "visto_il": oggi.isoformat(), "rinnovato_il": oggi.isoformat()}
        print("Chiave Instagram nuova: la rinnovo tra 7 giorni.")
    giorni = (oggi - date.fromisoformat(t["rinnovato_il"])).days
    codice = 0
    if ha_pat and giorni >= 7:
        try:
            nuovo, secondi = rinnova(token)
        except Exception as e:
            print(f"Rinnovo della chiave Instagram non riuscito: {e}")
        else:
            if nuovo and nuovo != token:
                print(f"::add-mask::{nuovo}")
                scrivi(nuovo)
                t["impronta"] = impronta(nuovo)
            t["rinnovato_il"] = oggi.isoformat()
            print(f"Chiave Instagram rinnovata: vale altri {secondi // 86400} giorni.")
    elif not ha_pat and giorni > 50:
        stato["token"] = t
        codice = allarme(stato, oggi, "La chiave Instagram scade tra pochi giorni: aggiungi il segreto GH_PAT o crea una chiave nuova.")
    stato["token"] = t
    return stato, codice


def scrivi_token(nuovo: str) -> None:
    cartella = os.environ.get("RUNNER_TEMP") or tempfile.gettempdir()
    percorso = Path(cartella) / "nuovo_token"
    percorso.write_text(nuovo, encoding="utf-8")
    percorso.chmod(0o600)


def rendi_pagina(stato: dict, oggi: date) -> None:
    p = SITO / "index.html"
    html = p.read_text(encoding="utf-8")
    html = pagina.sostituisci(html, "AVVISI", pagina.html_avvisi(stato["avvisi"], oggi))
    html = pagina.sostituisci(html, "GALLERIA", pagina.html_galleria(stato["foto"]))
    p.write_text(html, encoding="utf-8")


def main() -> int:
    oggi = datetime.now(ZoneInfo("Europe/Rome")).date()
    stato = carica_stato()
    token = os.environ.get("IG_TOKEN", "").strip()
    chiave = os.environ.get("GEMINI_KEY", "").strip() or None
    ha_pat = os.environ.get("HA_PAT", "").strip().lower() == "true"
    codice = 0
    nuovi: list[dict] = []
    if not token:
        print("Chiave Instagram (IG_TOKEN) non ancora inserita: aggiorno solo la pagina.")
    else:
        stato, codice = gestisci_token(stato, token, ha_pat, oggi, ig.rinnova, scrivi_token)
        try:
            nuovi = ig.contenuti(token) + ig.storie(token)
        except ig.ErroreIG as e:
            print(f"Instagram: {e}")
            if e.chiave_scaduta:
                codice = max(codice, allarme(stato, oggi, "La chiave Instagram non funziona più: va creata di nuovo."))
        if not chiave:
            print("Chiave Gemini (GEMINI_KEY) assente: vanno sul sito solo i post con #sito.")

    stato, scrivi, cancella = elabora(
        stato, nuovi, ig.scarica, lambda n, dati: scelta.classifica(n, ritocco.per_ia(dati), chiave), oggi)
    via = set(cancella)
    for rel, contenuto in scrivi.items():
        if Path(rel).name not in via:
            (SITO / rel).parent.mkdir(parents=True, exist_ok=True)
            (SITO / rel).write_bytes(contenuto)
    for nome in via:
        (SITO / "foto" / nome).unlink(missing_ok=True)

    stato["controllato_il"] = oggi.isoformat()  # cambia una volta al giorno: tiene vivo il workflow
    STATO.parent.mkdir(parents=True, exist_ok=True)
    STATO.write_text(json.dumps(stato, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
    rendi_pagina(stato, oggi)
    print(f"Sito: {len(stato['foto'])} foto, {len(stato['avvisi'])} avvisi.")
    return codice


if __name__ == "__main__":
    sys.exit(main())
