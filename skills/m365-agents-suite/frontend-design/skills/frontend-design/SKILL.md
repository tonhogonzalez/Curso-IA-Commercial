---
name: frontend-design
description: "Create distinctive, production-grade frontend interfaces, executive HTML dashboards, and telemetry terminals with high design craft. Avoids generic AI aesthetics and SaaS boilerplate."
license: Apache-2.0
---

# Frontend Design — High-Craft UI & Anti-Boilerplate System

## 1. Subject-Grounding & Brand System Precedence
- Lock in the specific domain, audience, and primary screen job before coding.
- If a corporate design system is specified (e.g., Santander Flame Design System `#EC0000`, `#CC0000`, `#222222`, neutral whites/grays, zero blue/green accents), enforce those tokens strictly.

## 2. Two-Pass Workflow
1. Define 4-6 semantic color tokens, typography hierarchy (`font-variant-numeric: tabular-nums` mandatory on all numeric metrics), and an ASCII wireframe grid.
2. Output self-contained, production-ready HTML/CSS/JS with zero dead controls and zero external CDN dependencies when targeting enterprise environments (Databricks `displayHTML()` / M365).

## 3. Strictly Forbidden AI Tells
- No warm cream `#F4F1EA` + terracotta clichés, no neon-on-black blobs, no purple-indigo SaaS gradients.
- Never highlight/italicize a single word inside a headline.
- Never place uppercase tracked-out eyebrow labels above every single card.
- Use active verbs in sentence case for buttons (`"Exportar informe"`, never `"Submit"`) and calm institutional error copy without `"Oops!"`.
