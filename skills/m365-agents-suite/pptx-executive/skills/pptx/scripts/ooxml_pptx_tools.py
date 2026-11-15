#!/usr/bin/env python3
import json, os, re, sys, zipfile
from pathlib import Path
from xml.etree import ElementTree as ET
from pptx import Presentation

EMU_PER_INCH = 914400

def audit_pptx(pptx_path: Path) -> dict:
    prs = Presentation(str(pptx_path))
    sw, sh = prs.slide_width / EMU_PER_INCH, prs.slide_height / EMU_PER_INCH
    overflows, overlaps = [], []
    for idx, slide in enumerate(prs.slides, 1):
        boxes = []
        for s in slide.shapes:
            l, t = (s.left or 0)/EMU_PER_INCH, (s.top or 0)/EMU_PER_INCH
            r, b = l + (s.width or 0)/EMU_PER_INCH, t + (s.height or 0)/EMU_PER_INCH
            if r > sw + 0.08 or b > sh + 0.08 or l < -0.08 or t < -0.08:
                overflows.append({"slide": idx, "shape": s.name, "bounds": [round(l,2), round(t,2), round(r,2), round(b,2)]})
            if s.has_text_frame and s.text.strip():
                boxes.append((s.name, l, t, r, b, s.text.strip()[:25]))
        for i in range(len(boxes)):
            for j in range(i+1, len(boxes)):
                n1, l1, t1, r1, b1, s1 = boxes[i]
                n2, l2, t2, r2, b2, s2 = boxes[j]
                ix, iy = max(0.0, min(r1,r2)-max(l1,l2)), max(0.0, min(b1,b2)-max(t1,t2))
                if ix > 0.15 and iy > 0.15:
                    overlaps.append({"slide": idx, "box_a": n1, "box_b": n2, "overlap_in": [round(ix,2), round(iy,2)]})
    return {"status": "valid" if not (overflows or overlaps) else "issues_detected", "slides": len(prs.slides), "overflows": overflows, "overlaps": overlaps}

if __name__ == "__main__":
    print(json.dumps(audit_pptx(Path(sys.argv[1])), indent=2, ensure_ascii=False))
