"""Scrive galleria e avvisi dentro sito/index.html, tra i marcatori."""
from datetime import date
from html import escape

PROFILO = "https://www.instagram.com/da_losco/"
MAX_FOTO = 12
MAX_AVVISI = 2

STILE_GALLERIA = (
    "<style>.ig-sez{padding-block:88px 8px}.ig-sub{color:var(--mut);margin:12px 0 28px;max-width:34em}"
    ".ig-griglia{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:12px;margin-bottom:28px}"
    ".ig-f{display:block;border-radius:18px;overflow:hidden;background:var(--soft)}"
    ".ig-f img{display:block;width:100%;height:auto;aspect-ratio:4/5;object-fit:cover;transition:transform .3s}"
    ".ig-f:hover img{transform:scale(1.03)}.ig-f:focus-visible{outline:3px solid var(--oro);outline-offset:3px}"
    "@media(max-width:700px){.ig-griglia{grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}.ig-sez{padding-block:64px 0}}</style>"
)

STILE_AVVISI = (
    "<style>.avv{background:#2A1F1A;color:#F6EEE0}"
    ".avv-r{max-width:1240px;margin:0 auto;padding:10px 20px;display:flex;gap:14px;align-items:center}"
    ".avv-r+.avv-r{border-top:1px solid rgba(246,238,224,.15)}"
    ".avv-r img{width:48px;height:48px;border-radius:10px;object-fit:cover;flex:none}"
    ".avv-r p{margin:0;flex:1;font-weight:500;font-size:16px}"
    ".avv-r a{color:#E0B65E;font-weight:600;white-space:nowrap;padding:10px 4px}</style>"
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
