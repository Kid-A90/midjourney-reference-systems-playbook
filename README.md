# Midjourney Reference Systems Website - Codex Handoff

This folder is meant to be dropped into a new GitHub repo or local Codex project.
It contains normalized assets, a data file, and clear build instructions so Codex can turn the playbook into a small interactive website.

## Fastest workflow

1. Create a new GitHub repo named `midjourney-reference-systems-playbook`.
2. Upload everything in this folder to the repo root.
3. Open the repo in Codex.
4. Paste the contents of `CODEX_ONE_SHOT_PROMPT.txt` as the first task.
5. Ask Codex to build the site in small passes: scaffold, layout, lesson tabs, polish, then QA.

## What this site teaches

One core lesson: a strong structured Midjourney prompt should be tested with image reference, SREF, and moodboard so users can see what each reference system changes.

Core training line:

> Image reference helps what it is. SREF helps how it looks. Moodboard helps the collection feel consistent.

## Included assets

- Logo: `public/assets/logo/designs-direct-sail-logo.png`
- Painting lesson images and moodboard sources
- Drawing lesson images and moodboard sources
- Photo lesson images and moodboard sources
- `data/lessons.json` with prompts, explanations, and image paths

Watercolor is intentionally excluded from this version.
