#!/usr/bin/env python3
"""Build single-file lesson pages: lessons/<id>.json (meta) + lessons/<id>.js (scene, steps, narration)
+ docs/lib/{shell.css,engine.js} -> docs/lessons/<id>.html.  Usage: python3 scripts/build_lessons.py [id ...]"""
import json, sys, glob, os, html
sys.path.insert(0, os.path.join(os.path.dirname(os.path.abspath(__file__))))
from lesson_id import lid as make_id
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = lambda *a: os.path.join(R, *a)
cur = json.load(open(P("data/curriculum.json")))
css = open(P("docs/lib/shell.css")).read()
engine = open(P("docs/lib/engine.js")).read()
metas = {os.path.basename(f)[:-5]: json.load(open(f)) for f in sorted(glob.glob(P("lessons/*.json"))) if os.path.exists(f[:-5] + ".js")}  # skip half-written lessons
built = {m["topic"] for m in metas.values()}
esc = html.escape
LV = {"b": "Beginner", "i": "Intermediate", "a": "Advanced"}

def page(lid, m):
    ci = next(i for i, c in enumerate(cur["chapters"]) if c["id"] == m["chapter"])
    ch = cur["chapters"][ci]
    names = [t[0] for t in ch["topics"]]
    ti = names.index(m["topic"])
    chapters = [{"name": c["name"], "total": len(c["topics"]),
                 "done": sum(1 for t in c["topics"] if t[0] in built), "cur": i == ci}
                for i, c in enumerate(cur["chapters"])]
    topics = [[t, "cur" if t == m["topic"] else "done" if t in built else "", (make_id(m["chapter"], t) + ".html") if t in built else ""] for t in names]
    nxt = next((k for k, v in metas.items() if v["topic"] == (names[ti + 1] if ti + 1 < len(names) else None)), None)
    META = {"id": lid, "chapters": chapters, "topics": topics, "nextUrl": f"{nxt}.html" if nxt else None}
    js = open(P("lessons", lid + ".js")).read()
    eng = engine.replace("/*LESSON*/", js)
    lis = lambda xs: "".join(f"<li>{x}</li>" for x in xs)
    papers = "".join(f'<li><a href="{esc(u)}">{esc(t)}</a> {esc(d)}</li>' for t, u, d in m["papers"])
    lvl = LV[ch["topics"][ti][2]]
    nsteps = m["steps"]
    return f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(m["title"])} - GenAI Atlas</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600;700&family=IBM+Plex+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
<style>
{css}
</style></head><body>
<header class="top pad">
<a class="brand" href="../index.html" style="color:inherit;text-decoration:none"><svg viewBox="0 0 24 24" fill="none" stroke="var(--acc)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2 2 7l10 5 10-5-10-5Z"/><path d="m2 17 10 5 10-5"/><path d="m2 12 10 5 10-5"/></svg>GenAI Atlas</a>
<div class="crumbs"><span>Generative AI</span><span data-i="chevron-right"></span><span>{esc(ch["name"])}</span><span data-i="chevron-right"></span><b>{esc(m["topic"])}</b></div>
<button class="ib" id="theme" aria-label="Switch light or dark mode"></button>
</header>
<div class="room pad">
<details class="card side" id="side" open><summary><span>Course</span><small>{sum(len(c["topics"]) for c in cur["chapters"])} topics</small></summary><ul class="mods" id="mods"></ul></details>
<main class="card main">
<div class="head"><div><div class="eyebrow">{ci:02d}. {esc(ch["name"])} / Lesson {ti+1} of {len(names)}</div><h1>{esc(m["title"])}</h1><p class="sub">{esc(m["sub"])}</p></div>
<div class="meta"><span class="chip c1"><span data-i="clock"></span>{m["minutes"]} min</span><span class="chip c2"><span data-i="gauge"></span>{lvl}</span><span class="chip c3"><span data-i="list-ordered"></span>{nsteps} steps</span></div></div>
<div class="stagewrap" id="wrap">
<div class="stagebar"><div class="stn" id="stn"></div><div class="ctrls"><button class="ib" id="replay" aria-label="Replay step"></button><button class="ib" id="play" aria-label="Pause"></button><button class="ib" id="expand" aria-label="Expand"></button></div></div>
<div class="stage" id="stage"><svg id="scene" viewBox="0 0 600 600" role="img" aria-label="{esc(m["title"])} animated lesson"></svg></div>
<div class="prog"><i id="prog"></i></div><div class="cap" id="cap"></div>
</div>
<div class="card tl"><div class="h"><span>In this lesson</span><span id="tlc"></span></div><div class="dots" id="dots"></div></div>
</main>
<aside class="right">
<div class="card story" aria-live="polite">
<div class="sh"><span id="sn"></span><span class="tag" id="tag"></span></div>
<div class="ask" id="ask"></div><h2 id="st"></h2><div id="sb" style="display:grid;gap:11px"></div>
<div class="nav"><button class="btn" id="back"><span data-i="arrow-left"></span>Back</button><button class="btn pri" id="next"></button></div>
<div class="hint"><kbd>←</kbd> <kbd>→</kbd> step · <kbd>Space</kbd> pause · <kbd>R</kbd> replay</div>
</div>
<div class="card learn"><h3>You'll learn</h3><ul id="learn"></ul></div>
</aside>
</div>
<div class="below pad">
<div class="card sec"><h3>Remember</h3><ul>{lis(m["remember"])}</ul></div>
<div class="card sec"><h3>Where you meet it</h3><ul>{lis(m["where"])}</ul></div>
<div class="card sec"><h3>Watch out</h3><ul>{lis(m["watch"])}</ul></div>
<div class="wide">
<div class="card sec"><h3>For interviews: the architect answer</h3><p class="answer">{m["answer"]}</p></div>
<div class="card sec"><h3>Quick check</h3><p style="margin:0;font-size:14.5px">{m["quiz"]}</p><div class="mcq" id="mcq"></div><div class="fb" id="fb" aria-live="polite"></div></div>
</div>
<div class="card sec"><h3>Papers and sources</h3><ul>{papers}</ul></div>
<div class="card sec"><h3>Related</h3><ul>{lis(m["related"])}</ul></div>
<div class="card sec"><h3>Referenced by</h3><ul>{lis(m["by"])}</ul></div>
</div>
<script src="../lib/course.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js"></script>
<script src="https://unpkg.com/lucide@0.460.0/dist/umd/lucide.min.js"></script>
<script>const META={json.dumps(META)};
{eng}
</script></body></html>
"""

for lid in (sys.argv[1:] or metas):
    open(P("docs/lessons", lid + ".html"), "w").write(page(lid, metas[lid]))
    print("built", lid)
