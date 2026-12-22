"""Lettura dei contenuti di @da_losco con l'API ufficiale di Instagram (Instagram Login).

Il token viaggia nei parametri, quindi gli URL non vanno MAI stampati.
"""
import json
import urllib.error
import urllib.parse
import urllib.request

BASE = "https://graph.instagram.com"
PROFILO = "https://www.instagram.com/da_losco/"
CAMPI_POST = "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp,children{media_type,media_url,thumbnail_url}"
CAMPI_STORIE = "id,media_type,media_url,thumbnail_url,permalink,timestamp"


class ErroreIG(Exception):
    def __init__(self, messaggio: str, http: int = 0):
        super().__init__(messaggio)
        self.http = http

    @property
    def chiave_scaduta(self) -> bool:
        return self.http in (400, 401, 403) and "token" in str(self).lower()


def _leggi(percorso: str, parametri: dict, timeout: int = 30) -> dict:
    url = f"{BASE}/{percorso}?{urllib.parse.urlencode(parametri)}"
    try:
        with urllib.request.urlopen(url, timeout=timeout) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        try:
            msg = json.loads(e.read().decode())["error"]["message"]
        except Exception:
            msg = ""
        raise ErroreIG(f"Instagram ha risposto {e.code}: {msg}"[:300], e.code) from None
    except (urllib.error.URLError, TimeoutError, OSError, ValueError) as e:
        raise ErroreIG(f"Instagram non raggiungibile ({type(e).__name__})") from None


def _immagine(m: dict) -> str | None:
    tipo = m.get("media_type")
    if tipo == "VIDEO":
        return m.get("thumbnail_url")
    if tipo == "CAROUSEL_ALBUM":
        for figlio in (m.get("children") or {}).get("data") or []:
            url = figlio.get("thumbnail_url") if figlio.get("media_type") == "VIDEO" else figlio.get("media_url")
            if url:
                return url
    return m.get("media_url") or m.get("thumbnail_url")


def _normalizza(m: dict, origine: str) -> dict:
    return {
        "id": str(m["id"]),
        "origine": origine,
        "didascalia": m.get("caption") or "",
        "immagine_url": _immagine(m),
        # le storie spariscono dopo 24 ore: il link porta al profilo
        "link": m.get("permalink") if origine == "post" and m.get("permalink") else PROFILO,
        "quando": m.get("timestamp") or "",
    }


def contenuti(token: str, leggi=None, limite: int = 25) -> list[dict]:
    leggi = leggi or _leggi
    dati = leggi("me/media", {"fields": CAMPI_POST, "limit": limite, "access_token": token})
    return [n for n in (_normalizza(m, "post") for m in dati.get("data", [])) if n["immagine_url"]]


def storie(token: str, leggi=None) -> list[dict]:
    leggi = leggi or _leggi
    try:
        dati = leggi("me/stories", {"fields": CAMPI_STORIE, "access_token": token})
    except ErroreIG as e:
        print(f"Storie non lette: {e}")
        return []
    return [n for n in (_normalizza(m, "storia") for m in dati.get("data", [])) if n["immagine_url"]]


def rinnova(token: str, leggi=None) -> tuple[str, int]:
    leggi = leggi or _leggi
    dati = leggi("refresh_access_token", {"grant_type": "ig_refresh_token", "access_token": token})
    return dati["access_token"], int(dati.get("expires_in") or 0)


def scarica(url: str, timeout: int = 60) -> bytes:
    try:
        with urllib.request.urlopen(url, timeout=timeout) as r:
            return r.read()
    except (urllib.error.URLError, TimeoutError, OSError) as e:
        raise ErroreIG(f"foto non scaricata ({type(e).__name__})") from None
