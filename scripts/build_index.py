#!/usr/bin/env python3
"""Generate docs/index.html (course home): parts > chapters > lessons, linking built lessons. Run after build_lessons.py."""
import json, os, html, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, os.path.join(R, "scripts"))
from lesson_id import lid
cur = json.load(open(os.path.join(R, "data/curriculum.json")))
tokens = open(os.path.join(R, "docs/lib/shell.css")).read().split("\n")[:2]
esc = html.escape
LV = {"b": "Beginner", "i": "Intermediate", "a": "Advanced"}
by = {c["id"]: c for c in cur["chapters"]}
built = lambda i: os.path.exists(os.path.join(R, "docs/lessons", i + ".html"))
total = sum(len(c["topics"]) for c in cur["chapters"])
done = sum(1 for c in cur["chapters"] for t in c["topics"] if built(lid(c["id"], t[0])))
first = None
body = []
for pi, p in enumerate(cur["parts"], 1):
    body.append(f'<section class="part"><h2><span>Part {pi}</span> {esc(p["name"])}</h2><p class="tag">{esc(p["tag"])}</p>')
    for cid in p["chapters"]:
        c = by[cid]; n = int(cid.split("-")[0]); nd = sum(1 for t in c["topics"] if built(lid(cid, t[0])))
        body.append(f'<details class="ch" {"open" if nd else ""}><summary><b>{n:02d}</b> {esc(c["name"])}<em>{nd}/{len(c["topics"])} ready</em></summary><p class="tag">{esc(c["tag"])}</p><ol>')
        for t in c["topics"]:
            i = lid(cid, t[0]); lv = t[2]
            if built(i):
                first = first or i
                body.append(f'<li data-l="{lv}"><a href="lessons/{i}.html"><span>{esc(t[0])}</span><i class="lv {lv}">{LV[lv]}</i></a><small>{esc(t[1])}</small></li>')
            else:
                body.append(f'<li class="soon" data-l="{lv}"><span class="a"><span>{esc(t[0])}</span><i class="lv {lv}">{LV[lv]}</i><u>coming soon</u></span><small>{esc(t[1])}</small></li>')
        body.append("</ol></details>")
    body.append("</section>")
page = f"""<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>GenAI Atlas: learn generative AI engineering</title>
<style>
{chr(10).join(tokens)}
*{{box-sizing:border-box;min-width:0}}html,body{{margin:0}}
body{{background:var(--bg);color:var(--ink);font:15px/1.6 "IBM Plex Sans",system-ui,sans-serif;overflow-x:clip}}
.wrap{{max-width:980px;margin:0 auto;padding:24px max(20px,env(safe-area-inset-left,0px))}}
h1{{font:700 clamp(26px,4vw,38px)/1.15 "IBM Plex Mono",ui-monospace,monospace;margin:0 0 6px;letter-spacing:-.02em}}
.lead{{color:var(--muted);margin:0 0 14px;max-width:62ch}}
.bar{{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:14px 0 8px;font:600 13px "IBM Plex Mono",monospace}}
.bar a,.bar button{{font:inherit;color:var(--ink);background:var(--surface);border:1px solid var(--strong);border-radius:10px;padding:8px 12px;text-decoration:none;cursor:pointer;min-height:40px;display:inline-flex;align-items:center}}
.bar .pri{{background:var(--acc-bg);border-color:var(--acc);color:var(--acc-ink)}}
.bar button[aria-pressed=true]{{background:var(--acc-bg);border-color:var(--acc);color:var(--acc-ink)}}
.bar input{{font:14px "IBM Plex Sans",sans-serif;flex:1;min-width:150px;min-height:40px;padding:6px 12px;border-radius:10px;border:1px solid var(--strong);background:var(--surface);color:var(--ink)}}
.prog{{height:6px;background:var(--line);border-radius:3px;overflow:hidden;max-width:420px}}.prog i{{display:block;height:100%;width:{done*100//total}%;background:var(--acc)}}
.part{{margin-top:30px}}
.part h2{{font:700 20px "IBM Plex Mono",monospace;margin:0}}.part h2 span{{color:var(--muted);font-weight:500;margin-right:8px}}
.tag{{color:var(--muted);margin:2px 0 10px;font-size:14px}}
.ch{{background:var(--surface);border:1px solid var(--line);border-radius:12px;box-shadow:var(--shadow);margin:10px 0;padding:0 14px}}
.ch summary{{cursor:pointer;list-style:none;display:flex;gap:10px;align-items:center;min-height:48px;font:600 15px "IBM Plex Mono",monospace}}
.ch summary b{{color:var(--muted);font-weight:500}}.ch summary em{{margin-left:auto;font-style:normal;font-weight:500;font-size:12px;color:var(--muted)}}
.ch ol{{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}}
.ch li{{border:1px solid var(--line);border-radius:10px;background:var(--card2);padding:0}}
.ch li a,.ch li .a{{display:flex;gap:8px;align-items:center;justify-content:space-between;padding:9px 12px 0;color:var(--ink);text-decoration:none;font:600 14px "IBM Plex Mono",monospace}}
.ch li a:hover{{color:var(--acc)}}.ch li:has(a){{border-color:var(--strong)}}
.ch li small{{display:block;padding:2px 12px 10px;color:var(--muted);font-size:12.5px;line-height:1.4}}
.ch li.soon{{opacity:.62}}.ch li u{{text-decoration:none;font:500 11px "IBM Plex Mono",monospace;color:var(--muted)}}
.lv{{font:600 11px "IBM Plex Mono",monospace;font-style:normal;border-radius:999px;padding:1px 8px;border:1px solid var(--strong);white-space:nowrap}}
.lv.b{{background:light-dark(#d9ecc6,#2f3f24)}}.lv.i{{background:light-dark(#fbe3b8,#4a3a1c)}}.lv.a{{background:light-dark(#e4dcf7,#342c4a)}}
.hide{{display:none!important}}
@media(max-width:700px){{.ch ol{{grid-template-columns:1fr}}}}
</style></head><body><div class="wrap">
<h1>GenAI Atlas</h1>
<p class="lead">Learn generative AI engineering one animated lesson at a time. Vendor-neutral, every topic tagged Beginner, Intermediate or Advanced.</p>
<div class="prog" aria-hidden="true"><i></i></div><p class="tag">{done} of {total} lessons ready</p>
<div class="bar"><a class="pri" href="lessons/{first}.html">Start with lesson 1</a><a href="plan.html">Course plan</a>
<button data-l="all" aria-pressed="true">All levels</button><button data-l="b" aria-pressed="false">Beginner</button><button data-l="i" aria-pressed="false">Intermediate</button><button data-l="a" aria-pressed="false">Advanced</button>
<input id="q" type="search" placeholder="Search lessons" aria-label="Search lessons"></div>
{chr(10).join(body)}
</div><script>
let lv="all";const q=document.getElementById("q");
function f(){{const s=q.value.toLowerCase();document.querySelectorAll(".ch li").forEach(li=>{{const ok=(lv==="all"||li.dataset.l===lv)&&li.textContent.toLowerCase().includes(s);li.classList.toggle("hide",!ok)}});
document.querySelectorAll(".ch").forEach(d=>{{const any=d.querySelector("li:not(.hide)");d.classList.toggle("hide",!any);if((s||lv!=="all")&&any)d.open=true}})}}
document.querySelectorAll("button[data-l]").forEach(b=>b.onclick=()=>{{lv=b.dataset.l;document.querySelectorAll("button[data-l]").forEach(x=>x.setAttribute("aria-pressed",x===b));f()}});q.oninput=f;
</script></body></html>
"""
open(os.path.join(R, "docs/index.html"), "w").write(page)
# central course data used by every lesson page (docs/lib/course.js): chapters, topics, built lesson ids, order
course = {"chapters": [], "order": []}
for c in cur["chapters"]:
    tops = []
    for t in c["topics"]:
        i = lid(c["id"], t[0]); ok = built(i)
        tops.append([t[0], i if ok else "", t[2]])
        if ok: course["order"].append(i)
    course["chapters"].append({"id": c["id"], "n": int(c["id"].split("-")[0]), "name": c["name"], "topics": tops})
open(os.path.join(R, "docs/lib/course.js"), "w").write("/* generated by scripts/build_index.py: do not edit */\nwindow.ATLAS_COURSE=" + json.dumps(course, ensure_ascii=False) + ";\n")
print("index:", done, "of", total, "lessons linked")
