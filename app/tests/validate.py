#!/usr/bin/env python3
"""Valida integridade dos dados, 96 questões e 24 flashcards do Caderno CFS PMESP."""
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
REQUIRED_FILES = [
    "index.html",
    "app/css/style.css",
    "app/css/mindmap.css",
    "app/css/quiz.css",
    "app/css/flashcards.css",
    "app/data/edital.js",
    "app/data/portugues-topics.js",
    "app/data/portugues-questoes.js",
    "app/data/banco-edital-questoes.js",
    "app/data/flashcards-base.js",
    "app/js/state.js",
    "app/js/importer.js",
    "app/js/render-study.js",
    "app/js/render-quiz.js",
    "app/js/render-flashcards.js",
    "app/js/main.js",
]

errors = []
for rel in REQUIRED_FILES:
    if not (ROOT / rel).is_file():
        errors.append(f"Arquivo ausente: {rel}")

# Verificar que index.html não usa type="module" (compatibilidade file://)
index_html = (ROOT / "index.html").read_text(encoding="utf-8")
if 'type="module"' in index_html:
    errors.append('index.html não deve usar type="module"')

# Verificar 9 tópicos de Português
topics_js = (ROOT / "app/data/portugues-topics.js").read_text(encoding="utf-8")
for tid in [
    "pt-interpretacao", "pt-sinonimos", "pt-sentido", "pt-pontuacao",
    "pt-classes", "pt-concordancia", "pt-acentuacao", "pt-acordo", "pt-crase"
]:
    if f'T["{tid}"]' not in topics_js:
        errors.append(f"Tópico de Português ausente: {tid}")

# Verificar 36 questões de Português + 60 do banco do edital = 96 questões
q_pt = (ROOT / "app/data/portugues-questoes.js").read_text(encoding="utf-8")
q_ed = (ROOT / "app/data/banco-edital-questoes.js").read_text(encoding="utf-8")
pt_ids = re.findall(r'id:\s*"(pt-[^"]+)"', q_pt)
ed_ids = re.findall(r'"id":\s*"(edital-q\d+)"', q_ed)
all_q_ids = pt_ids + ed_ids

if len(pt_ids) != 36:
    errors.append(f"Esperado 36 questões em portugues-questoes.js, encontrado {len(pt_ids)}")
if len(ed_ids) != 60:
    errors.append(f"Esperado 60 questões em banco-edital-questoes.js, encontrado {len(ed_ids)}")
if len(set(all_q_ids)) != len(all_q_ids):
    errors.append("Há IDs de questões duplicados!")

# Verificar 24 flashcards iniciais
fc_js = (ROOT / "app/data/flashcards-base.js").read_text(encoding="utf-8")
fc_ids = re.findall(r'id:\s*"(fc-[^"]+)"', fc_js)
if len(fc_ids) != 24:
    errors.append(f"Esperado 24 flashcards base, encontrado {len(fc_ids)}")
if len(set(fc_ids)) != len(fc_ids):
    errors.append("Há IDs de flashcards duplicados!")

if errors:
    print("FALHA NA VALIDAÇÃO:")
    for e in errors:
        print(" -", e)
    sys.exit(1)

print(f"OK! {len(REQUIRED_FILES)} arquivos, 9 tópicos de Português, {len(all_q_ids)} questões e {len(fc_ids)} flashcards validados.")
