---
name: skill-selector
description: >-
  Select and load the right agent skills before starting a task when full domain
  or methodology knowledge is missing. Use at task intake before research or edits.
---
# Task-to-Skill Selection Workflow

## When to Use
Invoke before executing multi-step, unfamiliar, or domain-critical work (research, SEO/content strategy, patient communication, audits, browser debugging).

## Instructions
1. **Audit the Knowledge Gap**: Break the request into sub-tasks (e.g., research, structuring knowledge libraries, UI/content updates, verification).
2. **Inventory Available Skills**: Scan all available agent skills and match each sub-task to existing specialized `SKILL.md` guides. Read matching `SKILL.md` instructions before touching files.
3. **Author Missing Skills First**: If a specialized methodology (such as web forum research, clinical terminology alignment, or library synthesis) has no active skill, author or update the corresponding `SKILL.md` first using `create-skill`.
4. **Sequence Strictly**: Acquire skill -> gather verified evidence -> update local knowledge bases/libraries -> implement patient-facing content or code -> run end-to-end verification.

## Guardrails
- Never guess domain facts or user pain points when empirical evidence can be researched via tools.
- Never jump straight into code or copy edits before filling identified skill and knowledge gaps.
