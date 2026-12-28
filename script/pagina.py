"""Scrive galleria e avvisi dentro sito/index.html, tra i marcatori."""
from datetime import date
from html import escape

PROFILO = "https://www.instagram.com/da_losco/"
MAX_FOTO = 12
MAX_AVVISI = 2

STILE_GALLERIA = (
    "<style>.ig-sez{padding-block:24px 28px}.ig-sub{color:var(--mut);margin:6px 0 14px;max-width:34em}"
    ".ig-griglia{display:grid;grid-auto-flow:column;grid-auto-columns:158px;gap:10px;overflow-x:auto;overscroll-behavior-x:contain;"
    "scroll-snap-type:x proximity;margin:0 -20px 16px;padding-inline:20px;scroll-padding-inline:20px;scrollbar-width:none}"
    ".ig-griglia::-webkit-scrollbar{display:none}"
    ".ig-f{display:block;border-radius:12px;overflow:hidden;background:var(--soft);scroll-snap-align:start}"
    ".ig-f img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover}"
    ".ig-f:focus-visible{outline:3px solid var(--oro);outline-offset:-3px}"
    "@media(min-width:860px){.ig-griglia{grid-auto-columns:216px;margin-inline:0;padding-inline:0;scroll-padding-inline:0}}</style>"
)

STILE_AVVISI = (
    "<style>.avv{background:var(--oro);color:#2A1F1A}"
    "#avviso:not([hidden])+.avv{border-top:1px solid rgba(42,31,26,.25)}"
    ".avv-r{max-width:1160px;margin:0 auto;padding:12px 20px;display:flex;gap:14px;align-items:center}"
    ".avv-r+.avv-r{border-top:1px solid rgba(42,31,26,.25)}"
    ".avv-r img{width:62px;height:62px;border-radius:9px;object-fit:cover;flex:none}"
    ".avv-r p{margin:0;flex:1;font:700 clamp(18px,2.4vw,26px)/1.2 Fraunces,Lora,Georgia,serif}"
    ".avv-r a{color:#6E1C2A;font-weight:600;white-space:nowrap;padding:12px 4px}</style>"
)


def html_galleria(foto: list[dict]) -> str:
    """Sezione «Dal nostro Instagram»; stringa vuota se non c'è ancora nessuna foto."""
    if not foto:
        return ""
    celle = "".join(
        f'<a class="ig-f" href="{escape(f["link"])}" target="_blank" rel="noopener">'
        f'<img src="foto/{escape(f["piccola"])}" srcset="foto/{escape(f["piccola"])} 540w, foto/{escape(f["grande"])} 1080w" '
        f'sizes="(max-width:700px) 50vw, 300px" width="540" height="675" loading="lazy" '
        f'alt="{escape(f.get("alt") or "Foto da Instagram di Da Losco")}"></a>'
        for f in foto[:MAX_FOTO]
    )
    return (
        f'{STILE_GALLERIA}<section class="ig-sez" id="foto"><div class="w">'
        f'<h2>Dal nostro Instagram</h2><p class="ig-sub">Le ultime foto pubblicate su @da_losco. Tocca una foto per vederla su Instagram.</p>'
        f'<div class="ig-griglia">{celle}</div>'
        f'<a class="btn sec" href="{PROFILO}" target="_blank" rel="noopener">Seguici su Instagram</a></div></section>'
    )


def html_avvisi(avvisi: list[dict], oggi: date) -> str:
    """Al massimo 2 avvisi ancora validi, il più recente per primo."""
    vivi = [a for a in avvisi if date.fromisoformat(a["fino"]) >= oggi]
    vivi.sort(key=lambda a: a["quando"], reverse=True)
    if not vivi:
        return ""
    righe = "".join(
        f'<div class="avv-r"><img src="foto/{escape(a["piccola"])}" alt="" width="48" height="48">'
        f'<p>{escape(a["testo"])}</p><a href="{escape(a["link"])}" target="_blank" rel="noopener">Vedi</a></div>'
        for a in vivi[:MAX_AVVISI]
    )
    return f'{STILE_AVVISI}<div class="avv" role="region" aria-label="Avvisi">{righe}</div>'


def sostituisci(pagina: str, nome: str, contenuto: str) -> str:
    inizio, fine = f"<!-- {nome}:INIZIO -->", f"<!-- {nome}:FINE -->"
    a, b = pagina.find(inizio), pagina.find(fine)
    if a < 0 or b < a:
        raise ValueError(f"marcatori {nome} mancanti in index.html")
    return pagina[: a + len(inizio)] + contenuto + pagina[b:]
