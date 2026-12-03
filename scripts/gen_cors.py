# /// script
# requires-python = ">=3.10"
# dependencies = ["playwright"]
# ///
"""Module 3, « Les APIs », section « Appeler une API depuis le navigateur : CORS ».

Le navigateur s'intercale entre le script de la page et l'API. En haut, un GET
simple sans CORS : la requête part, l'API répond 200, mais le navigateur cache
la réponse au script. En bas, un POST en JSON avec CORS : la requête
préliminaire OPTIONS, l'autorisation de l'API, puis le vrai POST, dont la
réponse est remise au script. Les messages et les en-têtes sont ceux qu'on a
observés en exécutant l'exemple de la section (FastAPI, Chrome).

Le dessin est écrit en SVG, puis rendu en PNG par Chrome (Playwright), parce
que le shortcode image ne connaît pas les dimensions d'un SVG.

    uv run scripts/gen_cors.py
"""
from pathlib import Path

PNG = Path(__file__).resolve().parent.parent / "content" / "docs" / "module3" / "20-apis" / "cors.png"

W, H = 960, 690
FOND, BORD, ENCRE, ENCRE_PALE = "#fbfaf5", "#d9d2c3", "#3a3531", "#6b625a"
NAV, NAV_BORD, BANDE = "#eef3fa", "#9db4d3", "#f3efe4"
BLEU, VERT, ROUGE = "#2f6fb0", "#2e8b57", "#c8352e"
MONO = "font-family=\"'SF Mono', Menlo, Consolas, monospace\""

XS, XN, XA = 150, 400, 800  # lignes de vie : script, navigateur, API

o = [
    f'<svg viewBox="0 0 {W} {H}" width="{W}" height="{H}" xmlns="http://www.w3.org/2000/svg" role="img" '
    'font-family="system-ui, -apple-system, \'Segoe UI\', sans-serif">',
    "<title>CORS : le navigateur entre le script et l'API</title>",
    "<desc>Trois acteurs : le script de la page, servie depuis http://localhost:5173, le navigateur, et l'API, "
    "sur http://localhost:8000. Premier cas, un GET simple sans CORS : le navigateur envoie GET /books avec "
    "l'en-tête Origin, l'API répond 200 OK sans en-tête Access-Control-Allow-Origin, et le navigateur bloque la "
    "réponse, qui n'atteint jamais le script ; la console affiche une erreur CORS. Second cas, un POST en JSON "
    "avec CORS : le navigateur envoie d'abord une requête préliminaire OPTIONS, avec Origin et "
    "Access-Control-Request-Method: POST ; l'API répond 200 avec Access-Control-Allow-Origin: "
    "http://localhost:5173 ; le navigateur envoie alors le vrai POST, l'API répond 201 Created avec le même "
    "en-tête, et la réponse est remise au script.</desc>",
    '<defs>'
    + "".join(
        f'<marker id="fl-{n}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">'
        f'<path d="M0,0 L10,5 L0,10 Z" fill="{c}"/></marker>'
        for n, c in (("bleu", BLEU), ("vert", VERT), ("rouge", ROUGE), ("encre", ENCRE))
    )
    + "</defs>",
    f'<rect x="0" y="0" width="{W}" height="{H}" rx="14" fill="{FOND}"/>',
]


def texte(x, y, t, taille=13, coul=ENCRE, ancre="middle", gras=False, mono=False, ital=False):
    a = (' font-weight="700"' if gras else "") + (f" {MONO}" if mono else "") + (' font-style="italic"' if ital else "")
    t = t.replace("&", "&amp;").replace("<", "&lt;")
    o.append(f'<text x="{x}" y="{y}" font-size="{taille}" fill="{coul}" text-anchor="{ancre}"{a}>{t}</text>')


def fleche(x1, x2, y, coul, nom, pointille=False):
    d = ' stroke-dasharray="6 4"' if pointille else ""
    o.append(f'<line x1="{x1}" y1="{y}" x2="{x2}" y2="{y}" stroke="{coul}" stroke-width="2.2"{d} marker-end="url(#fl-{nom})"/>')


def message(x1, x2, y, lignes, coul, nom, pointille=False):
    """Une flèche horizontale, avec ses lignes de texte au-dessus (la première en gras)."""
    fleche(x1, x2, y, coul, nom, pointille)
    cx = (x1 + x2) / 2
    for i, l in enumerate(reversed(lignes)):
        texte(cx, y - 8 - 16 * i, l, 12.5, coul if i == len(lignes) - 1 else ENCRE_PALE, mono=True,
              gras=(i == len(lignes) - 1))


# Les deux scénarios, sur fond de bande.
for y0, h in ((122, 200), (336, 320)):
    o.append(f'<rect x="14" y="{y0}" width="{W - 28}" height="{h}" rx="10" fill="{BANDE}"/>')

# Le cadre du navigateur, par-dessus les bandes : il contient la page et son moteur.
o.append(f'<rect x="40" y="22" width="470" height="650" rx="12" fill="{NAV}" fill-opacity="0.6" stroke="{NAV_BORD}" stroke-width="1.5"/>')
texte(275, 44, "Dans le navigateur", 14, BLEU, gras=True)
for y0, titre in ((122, "1. Un GET simple, sans CORS"), (336, "2. Un POST en JSON, avec CORS")):
    texte(56, y0 + 24, titre, 13.5, ENCRE, "start", gras=True)

# Les têtes des trois lignes de vie.
for x, titre, sous in ((XS, "Le script de la page", "http://localhost:5173"),
                       (XN, "Son moteur", "applique la politique"),
                       (XA, "L'API FastAPI", "http://localhost:8000")):
    o.append(f'<rect x="{x - 100}" y="58" width="200" height="52" rx="9" fill="#ffffff" stroke="{BORD}" stroke-width="1.5"/>')
    texte(x, 80, titre, 14, gras=True)
    texte(x, 99, sous, 12, ENCRE_PALE, mono=(x != XN), ital=(x == XN))
    o.append(f'<line x1="{x}" y1="110" x2="{x}" y2="660" stroke="{BORD}" stroke-width="1.5" stroke-dasharray="4 5"/>')


# Scénario 1 : la requête part, la réponse revient, le navigateur la bloque.
message(XS, XN - 4, 176, ["fetch(\"…/books\")"], ENCRE, "encre")
message(XN, XA - 4, 216, ["GET /books", "Origin: http://localhost:5173"], BLEU, "bleu")
message(XA, XN + 4, 270, ["200 OK", "aucun Access-Control-Allow-Origin"], BLEU, "bleu")
fleche(XN, XS + 70, 300, ROUGE, "rouge", pointille=True)
bx = XS + 52
o.append(f'<line x1="{bx}" y1="284" x2="{bx}" y2="316" stroke="{ROUGE}" stroke-width="5" stroke-linecap="round"/>')
texte((XS + XN) / 2 + 25, 292, "réponse cachée au script", 12.5, ROUGE, gras=True)
texte(XS - 8, 304, "erreur CORS", 12, ROUGE, "end", ital=True)
texte(XA + 10, 296, "traitée par l'API", 12, ENCRE_PALE, "start", ital=True)

# Scénario 2 : la requête préliminaire, puis le vrai POST.
message(XS, XN - 4, 390, ["fetch(…, {method: \"POST\"})"], ENCRE, "encre")
message(XN, XA - 4, 440, ["OPTIONS /books", "Access-Control-Request-Method: POST"], BLEU, "bleu", pointille=True)
texte(XA - 8, 458, "requête préliminaire", 11.5, ENCRE_PALE, "end", ital=True)
message(XA, XN + 4, 508, ["200 OK", "Access-Control-Allow-Origin: http://localhost:5173"], VERT, "vert", pointille=True)
message(XN, XA - 4, 560, ["POST /books"], BLEU, "bleu")
message(XA, XN + 4, 614, ["201 Created", "Access-Control-Allow-Origin: http://localhost:5173"], VERT, "vert")
fleche(XN, XS + 4, 644, VERT, "vert")
texte((XS + XN) / 2, 636, "réponse remise au script", 12.5, VERT, gras=True)

o.append("</svg>")
svg = "\n".join(o)

from playwright.sync_api import sync_playwright  # noqa: E402

with sync_playwright() as p:
    try:
        nav = p.chromium.launch(channel="chrome")
    except Exception:
        nav = p.chromium.launch()
    page = nav.new_page(viewport={"width": W, "height": H}, device_scale_factor=2)
    page.set_content(f'<html><body style="margin:0;background:transparent">{svg}</body></html>')
    page.locator("svg").screenshot(path=str(PNG), omit_background=True)
    nav.close()
print(PNG)
