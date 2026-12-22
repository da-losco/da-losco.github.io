# Sito Da Losco

Sito del ristorante Da Losco, Via Ugo Foscolo 35/37, Piove di Sacco (PD).
Online su GitHub Pages: https://thealex9802.github.io/dalosco/

## Come si aggiorna da solo
Ogni ora il workflow «Aggiorna sito» guarda il profilo Instagram @da_losco:
- le foto nuove di **piatti** e del **locale** finiscono nella galleria (ultime 12), ritoccate leggermente;
- gli **avvisi** (chiusure, eventi, «cercasi») compaiono in alto finché valgono;
- tutto il resto viene ignorato. A scegliere è Gemini.

Per decidere tu, nella descrizione del post:
- `#sito` → il post va sempre sul sito;
- `#nosito` → il post non va sul sito (anche se aggiunto dopo: la foto sparisce).

Se cancelli un post su Instagram, sparisce anche dal sito.

## Segreti (Settings → Secrets and variables → Actions)
| Nome | Cos'è |
| --- | --- |
| `IG_TOKEN` | chiave di Instagram creata dall'App Dashboard di Meta (dura 60 giorni, si rinnova da sola) |
| `GEMINI_KEY` | chiave di Gemini, per scegliere le foto |
| `GH_PAT` | token GitHub a grana fine, solo per questo repo, permesso «Secrets: Read and write»: serve a salvare la chiave Instagram rinnovata |

Senza `IG_TOKEN` il sito funziona lo stesso, senza galleria.
Senza `GEMINI_KEY` vanno sul sito solo i post con `#sito`.

## Struttura
- `sito/` — la pagina pubblicata (`index.html`, `foto/`, `dati/instagram.json`)
- `script/` — `aggiorna.py` (regia), `ig.py` (Instagram), `scelta.py` (Gemini e hashtag), `ritocco.py` (foto), `pagina.py` (HTML)
- `tests/` — `python -m pytest -q tests`
