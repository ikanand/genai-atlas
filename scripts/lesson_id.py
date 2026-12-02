#!/usr/bin/env python3
"""Lesson ids: <chapter-slug>--<topic-slug>.  Usage: python3 scripts/lesson_id.py            (list all, with built status)
                                                     python3 scripts/lesson_id.py <chapter-id>   (one chapter)"""
import json, os, re, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
slug = lambda s: re.sub(r"-+", "-", re.sub(r"[^a-z0-9]+", "-", s.lower())).strip("-")
def lid(ch_id, topic): return slug(ch_id.split("-", 1)[1]) + "--" + slug(topic)
if __name__ == "__main__":
    cur = json.load(open(os.path.join(R, "data/curriculum.json")))
    for c in cur["chapters"]:
        if len(sys.argv) > 1 and sys.argv[1] != c["id"]: continue
        for i, t in enumerate(c["topics"], 1):
            i_ = lid(c["id"], t[0]); ok = os.path.exists(os.path.join(R, "docs/lessons", i_ + ".html"))
            print(f'{"done" if ok else "todo"}\t{c["id"]}\t{i}\t{i_}\t{t[0]}')
