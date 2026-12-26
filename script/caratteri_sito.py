# Prepara i caratteri del sito da tenere DENTRO al sito (prima arrivavano dai server di Google Fonts).
# Fraunces: stesso file di Google Fonts, pesi 600-700, misura ottica variabile, assi SOFT e WONK fermi al valore di fabbrica.
# Inter 4.0: 400, 500, 600. Solo lettere latine (come il blocco «latin» + «latin-ext» di Google). Formato WOFF.
import sys, io
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools import subset

USCITA = '/home/claude/da-losco.github.io/sito/caratteri/'
LATINO = [(0x0000,0x00FF),(0x0100,0x024F),(0x02BB,0x02BC),(0x02C6,0x02C6),(0x02DA,0x02DA),(0x02DC,0x02DC),(0x0304,0x0304),(0x0308,0x0308),(0x0329,0x0329),
          (0x1E00,0x1EFF),(0x2000,0x206F),(0x20AC,0x20AC),(0x2122,0x2122),(0x2191,0x2191),(0x2193,0x2193),(0x2212,0x2212),(0x2215,0x2215),(0xFEFF,0xFEFF),(0xFFFD,0xFFFD)]
UNI = [c for a,b in LATINO for c in range(a,b+1)]

def riduci(font, nome):
    o = subset.Options(); o.layout_features = ['*'] if False else o.layout_features; o.name_IDs = ['*']; o.notdef_outline = True; o.hinting = True
    o.flavor = 'woff'; o.with_zopfli = False
    s = subset.Subsetter(o); s.populate(unicodes=UNI); s.subset(font)
    font.flavor = 'woff'; font.save(USCITA + nome)
    import os; return os.path.getsize(USCITA + nome)

f = TTFont('/home/claude/google/fonts/ofl/fraunces/Fraunces[SOFT,WONK,opsz,wght].ttf')
print('Fraunces di Google:', f['name'].getDebugName(5))
assi = {a.axisTag:(a.minValue,a.defaultValue,a.maxValue) for a in f['fvar'].axes}; print('assi:', assi)
fv = getattr(f['GSUB'].table,'FeatureVariations',None)
if fv:
    nomi=[a.axisTag for a in f['fvar'].axes]
    for r in fv.FeatureVariationRecord: print('  sostituzione quando:', [(nomi[c.AxisIndex], round(c.FilterRangeMinValue,3), round(c.FilterRangeMaxValue,3)) for c in r.ConditionSet.ConditionTable])
# WONK = 0 e SOFT = 0: è quello che manda oggi Google (misurato sul sito vero il 26/12: 100 «n» a 48 px in grassetto = 3069,61 px,
# cioè le lettere «normali»; con WONK = 1, il valore di fabbrica del file, sarebbero 3062,40 e le n, m, h cambierebbero forma)
limiti = {'wght': (600, 700), 'SOFT': 0, 'WONK': 0}
g = instancer.instantiateVariableFont(f, limiti)
# si salva e si rilegge: tagliando subito dopo, fontTools si perde le variazioni di qualche glifo (KeyError)
_b = io.BytesIO(); g.save(_b); _b.seek(0); g = TTFont(_b)
print('dopo: assi', {a.axisTag:(a.minValue,a.defaultValue,a.maxValue) for a in g['fvar'].axes})
print('fraunces.woff', riduci(g, 'fraunces.woff'), 'byte')
# Inter: lo stesso file variabile di Google (versione 4.001), un file solo.
import glob
src = glob.glob('/home/claude/google/fonts/ofl/inter/Inter[[]opsz,wght[]].ttf')[0]
t = TTFont(src); print('Inter di Google:', t['name'].getDebugName(5), {a.axisTag:(a.minValue,a.defaultValue,a.maxValue) for a in t['fvar'].axes})
# misura ottica ferma a 14: è così che la manda Google (misurato sul sito vero il 26/12: 100 «n» a 32 px = 1890,63 px,
# uguale al file con la misura ottica a 14; con quella automatica a 32 sarebbero 1750)
# il peso resta tutto (100-900) come nel file di Google: tagliandolo a 400-600 la «o» a peso 500 veniva più larga di 1 unità su 2048.
# Che si usino solo i pesi da 400 a 600 lo dice la riga @font-face della pagina (font-weight:400 600), come fa Google.
t = instancer.instantiateVariableFont(t, {'opsz': 14})
_b = io.BytesIO(); t.save(_b); _b.seek(0); t = TTFont(_b)
print('inter.woff', riduci(t, 'inter.woff'), 'byte')
