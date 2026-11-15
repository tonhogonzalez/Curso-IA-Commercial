---
name: pptx
description: "Use this skill any time a .pptx or .potx PowerPoint file is involved — creating executive slide decks, reading/extracting slides, or populating existing corporate templates."
license: Apache-2.0
compatibility: "Python 3.10+ with python-pptx, lxml, Pillow OR Node.js with pptxgenjs."
---

# PPTX Creation, Template Editing, and OOXML Engineering

## 1. Workflow Router
- New Presentation from Scratch: Use `python-pptx` (with explicit 16:9 `13.333" x 7.5"` and blank layout `prs.slide_layouts[6]`) or `pptxgenjs`.
- Existing Corporate Template (`.pptx`/`.potx`): Mutate `paragraph.runs[0].text` in-place and clone slides via XML/OOXML to preserve Slide Masters and vector branding.

## 2. Executive Layout Standard
- Action Titles on every slide stating the takeaway.
- Explicit bounding-box arithmetic (`left_margin + N * width + (N-1) * gap <= 12.73"`).
- Set `tf.word_wrap = True` on all text frames.

## 3. Critical pptxgenjs Footguns
1. Hex colors MUST be 6 chars without `#` (`"EC0000"`, never `"#EC0000"` or 8-char alpha).
2. Never reuse option objects across calls (`pptxgenjs` mutates them in-place to EMUs); use factory functions.
3. `shadow.offset` must be `>= 0` (use `angle: 270` for upward shadow).
4. Never use `dataLabelPosition: "outEnd"` on stacked bar/column charts.
5. Combo charts with `secondaryValAxis` require both `valAxes` and `catAxes` arrays.
