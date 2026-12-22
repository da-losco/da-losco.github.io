"""Decide se un contenuto di Instagram va sul sito, e dove (galleria o avvisi)."""
import base64
import json
import re
import urllib.error
import urllib.request
from datetime import date

MODELLI = ["gemini-3.5-flash-lite", "gemini-3.6-flash"]  # gli stessi dell'app
URL = "https://generativelanguage.googleapis.com/v1beta/models/{}:generateContent"
TIPI = {"piatto", "locale", "avviso", "altro"}

PROMPT = """Sei l'assistente del sito di un ristorante-pizzeria italiano, Da Losco.
Guarda l'immagine pubblicata sul suo Instagram e la didascalia, e scegli UN tipo:
- "piatto": pizza, piatti, dolci, impasto o ingredienti, in una foto appetitosa;
- "locale": la sala, il bancone, il forno, l'esterno, lo staff al lavoro;
- "avviso": comunicazione ai clienti (chiusure, orari, eventi, menu speciali, offerte, ricerca di personale), spesso con testo scritto sull'immagine;
- "altro": tutto il resto (foto personali, meme, quiz, sondaggi, foto sfocate o fuori tema).
Rispondi solo con JSON: {"tipo": "...", "testo": "...", "data": "AAAA-MM-GG oppure null", "alt": "..."}
"testo": solo per "avviso", la frase principale dell'avviso in italiano, massimo 140 caratteri, senza emoji; altrimenti "".
"data": solo per "avviso", il giorno a cui l'avviso si riferisce (per esempio il giorno di chiusura), nell'anno giusto rispetto alla data di pubblicazione; altrimenti null.
"alt": descrizione breve e concreta dell'immagine per chi non vede, massimo 100 caratteri."""


class ErroreGemini(Exception):
    pass


def forzatura(didascalia: str) -> str | None:
    """#nosito vince su #sito. Restituisce "si", "no" o None."""
    t = (didascalia or "").lower()
    if re.search(r"#nosito\b", t):
        return "no"
    if re.search(r"#sito\b", t):
        return "si"
    return None


def _corto(valore, massimo: int) -> str:
    t = re.sub(r"\s+", " ", str(valore or "")).strip()
    return t if len(t) <= massimo else t[: massimo - 1].rstrip() + "…"


def interpreta(testo: str) -> dict:
    t = re.sub(r"^```(?:json)?\s*|\s*```$", "", (testo or "").strip())
    try:
        d = json.loads(t)
    except ValueError:
        d = {}
    if not isinstance(d, dict):
        d = {}
    tipo = str(d.get("tipo") or "").strip().lower()
    data = d.get("data")
    try:
        data = date.fromisoformat(data).isoformat() if isinstance(data, str) and re.fullmatch(r"\d{4}-\d{2}-\d{2}", data) else None
    except ValueError:
        data = None
    return {
        "tipo": tipo if tipo in TIPI else "altro",
        "testo": _corto(d.get("testo"), 140),
        "data": data,
        "alt": _corto(d.get("alt"), 100),
    }


def _invia(url: str, corpo: dict, headers: dict, timeout: int = 60) -> tuple[int, str]:
    req = urllib.request.Request(url, data=json.dumps(corpo).encode(), headers=headers, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as r:
            return r.status, r.read().decode()
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode(errors="replace")
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        return 0, type(e).__name__


def chiedi_gemini(chiave: str, immagine: bytes, didascalia: str, quando: str, invia=None) -> dict:
    invia = invia or _invia
    corpo = {
        "contents": [{"role": "user", "parts": [
            {"text": f"{PROMPT}\n\nPubblicato il: {quando}\nDidascalia: {didascalia or '(nessuna)'}"},
            {"inlineData": {"mimeType": "image/jpeg", "data": base64.b64encode(immagine).decode()}},
        ]}],
        "generationConfig": {"responseMimeType": "application/json", "thinkingConfig": {"thinkingLevel": "low"}},
    }
    headers = {"Content-Type": "application/json", "x-goog-api-key": chiave}
    ultimo = ""
    for i in range(3):
        codice, testo = invia(URL.format(MODELLI[i % len(MODELLI)]), corpo, headers)
        if codice == 200:
            try:
                parti = json.loads(testo)["candidates"][0]["content"]["parts"]
                return interpreta([p["text"] for p in parti if "text" in p and not p.get("thought")][-1])
            except (ValueError, KeyError, IndexError, TypeError):
                ultimo = "risposta non leggibile"
                continue
        if codice in (401, 403):
            raise ErroreGemini("chiave Gemini non valida o bloccata")
        if codice == 400 and "think" in testo.lower():
            corpo["generationConfig"].pop("thinkingConfig", None)
        ultimo = f"errore {codice}"
    raise ErroreGemini(f"Gemini non risponde ({ultimo})")


def classifica(item: dict, immagine: bytes, chiave: str | None, invia=None) -> dict:
    forza = forzatura(item.get("didascalia", ""))
    if forza == "no":
        return {"tipo": "altro", "testo": "", "data": None, "alt": ""}
    if not chiave:
        return {"tipo": "piatto" if forza == "si" else "altro", "testo": "", "data": None, "alt": ""}
    esito = chiedi_gemini(chiave, immagine, item.get("didascalia", ""), item.get("quando", ""), invia)
    if forza == "si" and esito["tipo"] == "altro":
        esito["tipo"] = "piatto"
    return esito
