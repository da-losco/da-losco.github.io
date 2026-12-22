# Sito Da Losco con foto da Instagram — piano

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** sito statico su GitHub Pages che ogni ora prende i nuovi post/storie di @da_losco, li fa scegliere a Gemini, ritocca le foto e aggiorna galleria e avvisi.

**Architecture:** script Python (solo stdlib + Pillow) in `script/`, chiamato da un workflow GitHub orario; lo stato sta in `sito/dati/instagram.json`; l'HTML viene scritto in `sito/index.html` tra marcatori; il workflow pubblica `sito/` con Pages.

**Tech Stack:** Python 3.12 (CI) / 3.13 (locale), Pillow, urllib, pytest, GitHub Actions + Pages.

**Spec:** `docs/superpowers/specs/2026-12-22-sito-instagram-design.md`

## Global Constraints
- Instagram: base `https://graph.instagram.com` senza versione; token nei parametri ma MAI negli errori o nei log.
- Gemini: `POST https://generativelanguage.googleapis.com/v1beta/models/{m}:generateContent`, header `x-goog-api-key`, modelli `["gemini-3.5-flash-lite", "gemini-3.6-flash"]`, `thinkingConfig.thinkingLevel = "low"`, `responseMimeType = "application/json"`.
- Tipi: `piatto`, `locale`, `avviso`, `altro`. `#sito` forza, `#nosito` esclude (vince `#nosito`).
- Galleria: max 12 foto, 4:5, `{id}-1080.jpg` 1080×1350 e `{id}-540.jpg` 540×675, JPEG q82.
- Avvisi: max 2 visibili; scadenza = giorno dopo la data trovata, altrimenti +7 giorni (post) / +2 giorni (storie).
- Le storie vanno solo negli avvisi.
- Senza `IG_TOKEN` lo script non fallisce: rigenera solo la pagina dallo stato.
- Commit al massimo uno al giorno se non cambia niente (battito `controllato_il`).

## Review Focus
1. Post cancellato su Instagram → deve sparire dalla galleria (test in Task 4).
2. Didascalia cambiata dopo con `#nosito` → la foto esce dal sito (test in Task 4).
3. Gemini o download che falliscono → il contenuto non viene segnato come visto e si riprova al giro dopo (test in Task 4).
4. Testo da Instagram con `<`, `&`, virgolette → escapato nell'HTML (test in Task 3).
5. Token rinnovato diverso dal vecchio → mai stampato in chiaro; salvato solo tramite file temporaneo + `gh secret set` (test in Task 5).

---

### Task 1: Ritocco foto
**Files:** Create `script/ritocco.py`, Test `tests/test_ritocco.py`
**Interfaces — Produces:**
`ritocca(dati: bytes, tipo: str) -> tuple[bytes, bytes]` (grande, piccola); `per_ia(dati: bytes) -> bytes` (lato max 768).
- [ ] Test: foto 1600×900 → grande 1080×1350 e piccola 540×675; `tipo="avviso"` 1080×1920 → nessun taglio, lato max 1080; piatto scuro (media L 70) → media L dell'uscita più alta; `per_ia` di 3000×2000 → lato max 768.
- [ ] Implementa: `ImageOps.exif_transpose`, taglio centrale 4:5, piatto = autocontrasto (miscela 60%) + Color 1.15 + Contrast 1.06 + luce se scura + calore (R×1.04, B×0.96) + UnsharpMask(2,70,3) + vignetta leggera; locale = versione blanda; avviso = solo ridimensionato.
- [ ] Test verdi, commit.

### Task 2: Scelta dei contenuti
**Files:** Create `script/scelta.py`, Test `tests/test_scelta.py`
**Interfaces — Produces:**
`forzatura(didascalia: str) -> str | None` ("si"/"no"/None); `interpreta(testo: str) -> dict` con chiavi `tipo, testo, data, alt`;
`chiedi_gemini(chiave: str, immagine: bytes, didascalia: str, quando: str, invia=None) -> dict`;
`classifica(item: dict, immagine: bytes, chiave: str | None, invia=None) -> dict`. `invia(url, corpo, headers) -> (codice, testo)` è iniettabile per i test.
- [ ] Test: `#Sito`→"si", `#nosito #sito`→"no"; `interpreta` accetta ```json …```, tipo ignoto→"altro", data non valida→None, testo tagliato a 140; `classifica` senza chiave e senza `#sito`→"altro"; con `#sito` e senza chiave→"piatto"; con chiave, Gemini "altro" + `#sito`→"piatto"; primo modello 503 → usa il secondo; 403 → eccezione "chiave".
- [ ] Implementa con `urllib.request`, prompt italiano che descrive i 4 tipi e chiede JSON.
- [ ] Test verdi, commit.

### Task 3: Pagina
**Files:** Create `script/pagina.py`, Modify `sito/index.html` (marcatori + sezione), Test `tests/test_pagina.py`
**Interfaces — Produces:**
`html_galleria(foto: list[dict]) -> str` (vuoto se nessuna foto); `html_avvisi(avvisi: list[dict], oggi: date) -> str`; `sostituisci(pagina: str, nome: str, contenuto: str) -> str` (ValueError se mancano i marcatori `<!-- NOME:INIZIO -->`/`<!-- NOME:FINE -->`).
- [ ] Test: 13 foto → 12 `<a`; alt con `<b>&"` escapato; avviso scaduto ieri non compare, max 2; `sostituisci` due volte dà lo stesso risultato.
- [ ] Implementa; in `index.html` marcatori AVVISI (in cima al body) e GALLERIA (tra grano arso e menu).
- [ ] Test verdi, commit.

### Task 4: Aggiornamento
**Files:** Create `script/ig.py`, `script/aggiorna.py`, Test `tests/test_aggiorna.py`
**Interfaces — Consumes:** Task 1–3. **Produces:**
`ig.contenuti(token, leggi=None) -> list[dict]`, `ig.storie(token, leggi=None) -> list[dict]`, `ig.rinnova(token, leggi=None) -> tuple[str, int]`; item normalizzato `{id, origine: "post"|"storia", didascalia, immagine_url, link, quando}`.
`aggiorna.elabora(stato, nuovi, scarica, classifica, oggi) -> tuple[dict, dict[str, bytes], list[str]]` (stato, file da scrivere, file da cancellare); `testo_pulito(didascalia) -> str`; `scadenza(data, quando, origine) -> date`; `main() -> int`.
- [ ] Test: carosello → prima immagine, video → copertina; post nuovo piatto → foto in testa e 2 file; storia classificata piatto → ignorata; post sparito ma più nuovo del più vecchio letto → tolto + file da cancellare; `#nosito` aggiunto dopo → tolto; errore di download → non visto; avvisi scaduti tolti; `testo_pulito("Chiusi il 25! 🎄 #natale")` = "Chiusi il 25!".
- [ ] Implementa `main()`: legge env `IG_TOKEN`, `GEMINI_KEY`, `HA_PAT`; senza token rigenera la pagina e esce 0.
- [ ] Test verdi, commit.

### Task 5: Token e workflow
**Files:** Modify `script/aggiorna.py`, Create `.github/workflows/sito.yml`, `README.md`, Test `tests/test_token.py`
**Interfaces — Produces:** `gestisci_token(stato, token, ha_pat, oggi, rinnova, scrivi) -> tuple[dict, int]` (stato, codice uscita).
- [ ] Test: token nuovo (impronta diversa) → `visto_il = oggi`, nessun rinnovo; ≥7 giorni + PAT → rinnova e scrive il nuovo token nel file solo se diverso, stampa `::add-mask::`; senza PAT e >50 giorni → codice 1; il token non compare mai nello stdout tranne nella riga `::add-mask::`.
- [ ] Workflow: push su main, cron `17 * * * *`, manuale; Python 3.12 + Pillow; step che salva il token con `gh secret set IG_TOKEN` se esiste il file e c'è `GH_PAT`; commit solo se cambia `sito/`; deploy Pages (configure-pages v5, upload-pages-artifact v3 su `sito`, deploy-pages v4).
- [ ] README in italiano: cos'è, i 3 segreti, `#sito`/`#nosito`.
- [ ] Tutti i test verdi, commit.
