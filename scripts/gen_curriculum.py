"""Generate CURRICULUM.md from data/curriculum.json (the single source of truth)."""
import json
from pathlib import Path

root = Path(__file__).resolve().parent.parent
d = json.loads((root / "data/curriculum.json").read_text())
L = {"b": "🟢 Beginner", "i": "🟡 Intermediate", "a": "🔴 Advanced"}
C = {c["id"]: c for c in d["chapters"]}
n = sum(len(c["topics"]) for c in d["chapters"])
ns = sum(len(t[4]) for c in d["chapters"] for t in c["topics"] if len(t) > 4)

out = ["# GenAI Curriculum (generated from data/curriculum.json, do not edit by hand)", ""]
out += [f"{len(d['parts'])} parts · {len(d['chapters'])} chapters · {n} lessons · {ns} sub-topics · {len(d['papers'])} key papers. "
        "Levels: 🟢 Beginner · 🟡 Intermediate · 🔴 Advanced. ⚠️ = verify sources before writing.", "",
        "Hierarchy: **Part → Chapter → Lesson** (a lesson is one topic; its sub-topics are the steps inside it).", ""]
for pi, part in enumerate(d["parts"], 1):
    out += [f"# Part {pi}. {part['name']}: {part['tag']}", ""]
    for cid in part["chapters"]:
        c = C[cid]
        out += [f"## {c['id'][:2]}. {c['name']}: {c['tag']}", "", "| Lesson | What it is | Sub-topics | Level |", "|---|---|---|---|"]
        for t in c["topics"]:
            flag = " ⚠️" if len(t) > 3 and t[3] else ""
            subs = "<br>".join(f"· {x}" for x in (t[4] if len(t) > 4 else []))
            out.append(f"| **{t[0]}**{flag} | {t[1]} | {subs} | {L[t[2]]} |")
        out.append("")
out += ["## Key papers", "", "| Year | Paper | arXiv | Chapter | Level |", "|---|---|---|---|---|"]
for p in sorted(d["papers"], key=lambda p: p[1]):
    out.append(f"| {p[1]} | {p[0]} | [{p[2]}](https://arxiv.org/abs/{p[2]}) | {p[3]} | {L[p[4]]} |")
out += ["", "## Practice scenarios", ""] + [f"- {s[0]} ({s[1]})" for s in d["scenarios"]]
out += ["", "## Radar (dated posts on named tools and ideas)", "", "| When | Item | What | Chapter |", "|---|---|---|---|"]
out += [f"| {r[0]} | [{r[1]}]({r[3]}) | {r[2]} | {r[4]} |" for r in d.get("radar", [])]
out += ["", "## Later"]
for k, v in d["later"].items():
    out += ["", f"### {k}"] + [f"- {x}" for x in v]
(root / "CURRICULUM.md").write_text("\n".join(out) + "\n")
(root / "docs/curriculum.json").write_text((root / "data/curriculum.json").read_text())  # copy read by docs/plan.html
print(f"{len(d['parts'])} parts, {len(d['chapters'])} chapters, {n} lessons, {len(d['papers'])} papers")
