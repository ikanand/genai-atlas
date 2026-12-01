#!/usr/bin/env python3
"""Make a contact sheet of step screenshots: python3 scripts/sheet.py .shots desktop out.png"""
import sys, glob
from PIL import Image
d, dev, out = sys.argv[1:4]
fs = sorted(glob.glob(f"{d}/{dev}-step*.png"), key=lambda f: int(f.rsplit("step", 1)[1][:-4]))
ims = [Image.open(f) for f in fs]; w, h = ims[0].size; s = 500 / w; cw, ch = int(w * s), int(h * s)
cols = 4; rows = (len(ims) + cols - 1) // cols
sh = Image.new("RGB", (cw * cols, ch * rows), "white")
for i, im in enumerate(ims): sh.paste(im.resize((cw, ch)), ((i % cols) * cw, (i // cols) * ch))
sh.save(out)
