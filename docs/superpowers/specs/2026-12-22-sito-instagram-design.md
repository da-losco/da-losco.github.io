# Sito Da Losco con foto da Instagram — design breve

Approvato da Alessio in chat il 22/12/2026 («Si»), con l'aggiunta: le foto dei piatti
vanno ritoccate leggermente per invogliare il cliente.

## Perché
Alessio vuole che il sito del ristorante resti aggiornato da solo: quello che pubblica
su Instagram (@da_losco) deve comparire sul sito senza lavoro manuale.

## Obiettivi
- Sezione «Dal nostro Instagram»: ultime 12 foto pertinenti (piatti e locale), ognuna apre il post.
- Avvisi in alto (chiusure, eventi, «cercasi») presi da post o storie di avviso, con scadenza.
- Ritocco automatico e leggero: piatti più caldi, vivi e nitidi; locale solo sistemato. Mai cambiare il piatto.
- Aggiornamento entro un'ora dalla pubblicazione.

## Non obiettivi
- Pubblicare su Instagram, generare o inventare immagini, mostrare video (si usa la copertina).

## Anti-obiettivi (sarebbe un fallimento anche se "funziona")
- Foto personali o fuori tema sul sito; avvisi sbagliati o scaduti ancora visibili.
- Chiavi esposte nel repo pubblico o nei log.
- Sito rotto o vuoto se Instagram o Gemini non rispondono: si tiene l'ultima versione buona.

## Vincoli
- GitHub Pages gratuito: repo pubblico `da-losco/da-losco.github.io`, sito servito da GitHub Actions.
- Segreti (li inserisce solo Alessio): `IG_TOKEN` (token lungo dall'App Dashboard di Meta),
  `GEMINI_KEY`, `GH_PAT` (token GitHub a grana fine, solo repo dalosco, permesso Secrets lettura/scrittura,
  serve a salvare il token Instagram rinnovato).
- Instagram API con Instagram Login su graph.instagram.com: `/me/media`, `/me/stories`;
  il token dura 60 giorni e si rinnova con `refresh_access_token` (deve avere almeno 24 ore).
- Gemini come nell'app: REST `generateContent`, header `x-goog-api-key`, modelli
  `gemini-3.5-flash-lite` poi `gemini-3.6-flash`, `thinkingLevel: low`, risposta JSON.
- Il cloud di Claude non ha rete verso Instagram/Gemini: test offline con dati finti.

## Approcci considerati
- **A. Automazione GitHub + API ufficiale (scelto):** gratis, nessuno script di terzi né cookie,
  foto servite dal sito stesso, stessa logica dell'APK. Richiede la chiave Meta una volta.
- B. Widget di un servizio esterno: veloce ma aggiunge script/cookie di terzi, ritardi o marchio nel piano gratis.
- C. Aggiornamento manuale da chat: non è automatico, scartato.

## Decisioni
- Ogni contenuto nuovo viene classificato da Gemini: `piatto`, `locale`, `avviso`, `altro`.
  `#sito` nella didascalia forza l'inserimento, `#nosito` lo esclude. Senza chiave Gemini: solo `#sito`.
- Carosello: prima immagine. Reel/video: copertina (`thumbnail_url`).
- Foto in 4:5, 1080×1350 JPEG + miniatura 540×675; nomi per id del post.
- Avvisi: testo dalla didascalia (parole di Alessio) o, per le storie, letto da Gemini;
  scadenza = giorno dopo la data trovata, altrimenti 7 giorni (post) o 2 giorni (storie).
- L'HTML della galleria e degli avvisi viene scritto nella pagina tra marcatori, niente JavaScript necessario.
- Stato in `sito/dati/instagram.json` (contenuti già visti, foto, avvisi), per non richiamare Gemini due volte.
- Workflow orario + a ogni push; un battito settimanale (`stato.json`) evita che GitHub spenga il cron.
- Errori di Instagram/Gemini: il run non rompe il sito; token in scadenza senza `GH_PAT` → run rosso
  (GitHub manda una mail ad Alessio).

## Lasciato a chi costruisce
Valori esatti del ritocco, testi della sezione, numero di avvisi mostrati (max 2).
