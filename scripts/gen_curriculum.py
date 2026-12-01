"""Generate CURRICULUM.md from data/curriculum.json (the single source of truth)."""
import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
d = json.loads((root / "data/curriculum.json").read_text())
L = {"b": "🟢 Beginner", "i": "🟡 Intermediate", "a": "🔴 Advanced"}

out = ["# GenAI Curriculum (generated from data/curriculum.json, do not edit by hand)", ""]
n = sum(len(m["topics"]) for m in d["modules"])
ns = sum(len(t[4]) for m in d["modules"] for t in m["topics"] if len(t) > 4)
out += [f"{len(d['modules'])} modules · {n} topics · {ns} sub-topics · {len(d['papers'])} key papers. "
        "Levels: 🟢 Beginner · 🟡 Intermediate · 🔴 Advanced. ⚠️ = verify sources before writing.", ""]
for m in d["modules"]:
    out += [f"## {m['id'][:2]}. {m['name']}: {m['tag']}", "", "| Topic | What it is | Sub-topics | Level |", "|---|---|---|---|"]
    for t in m["topics"]:
        flag = " ⚠️" if len(t) > 3 and t[3] else ""
        subs = "<br>".join(f"· {x}" for x in (t[4] if len(t) > 4 else []))
        out.append(f"| **{t[0]}**{flag} | {t[1]} | {subs} | {L[t[2]]} |")
    out.append("")
out += ["## Key papers", "", "| Year | Paper | arXiv | Module | Level |", "|---|---|---|---|---|"]
for p in sorted(d["papers"], key=lambda p: p[1]):
    out.append(f"| {p[1]} | {p[0]} | [{p[2]}](https://arxiv.org/abs/{p[2]}) | {p[3]} | {L[p[4]]} |")
out += ["", "## Practice scenarios", ""] + [f"- {s[0]} ({s[1]})" for s in d["scenarios"]]
out += ["", "## Radar (dated posts on named tools and ideas)", "", "| When | Item | What | Concept module |", "|---|---|---|---|"]
out += [f"| {r[0]} | [{r[1]}]({r[3]}) | {r[2]} | {r[4]} |" for r in d.get("radar", [])]
out += ["", "## Later"]
for k, v in d["later"].items():
    out += ["", f"### {k}"] + [f"- {x}" for x in v]
(root / "CURRICULUM.md").write_text("\n".join(out) + "\n")
print(f"{len(d['modules'])} modules, {n} topics, {len(d['papers'])} papers")
# keep the plan page's data copy in sync
(root / "docs/curriculum.json").write_text((root / "data/curriculum.json").read_text())
