# AGENTS.md - Codex Instructions for This Project

## Project goal
Build a polished, beginner-friendly interactive website for the Midjourney Reference Systems Playbook.

The site should teach one thing clearly: use one structured prompt, then test that same prompt with image reference, SREF, and moodboard so users can see how each control changes the output.

## Design direction
- Use the provided logo exactly as-is at the top-left: `public/assets/logo/designs-direct-sail-logo.png`.
- Use a modern SaaS/documentation feel: left sidebar, calm spacing, soft cards, readable type, no clutter.
- Keep the experience simple and shareable. Do not build upload tools, tile checkers, accounts, dashboards, or complex admin features.
- Do not copy the PDF template content. Only use its general readability and side-tab inspiration.

## Content rules
- Exclude watercolor from this version.
- Focus only on Painting, Drawing, and Photo lessons.
- Do not add old chat-derived prompt banks.
- Keep prompts visible and copyable.
- Use the line: "Image reference helps what it is. SREF helps how it looks. Moodboard helps the collection feel consistent."
- Explain ideas in beginner-friendly language.

## Technical preferences
- Build as a small static site unless instructed otherwise.
- A Vite + React app is preferred, but plain HTML/CSS/JS is acceptable if it is cleaner.
- Keep lesson content data-driven from `data/lessons.json`.
- Include responsive behavior for desktop and mobile.
- Add basic accessibility: alt text, keyboard-friendly tabs, semantic headings, good contrast.

## QA before finishing
- Run the app locally.
- Check all image paths.
- Check tab interactions.
- Check copy buttons.
- Check responsive layout.
- Confirm no watercolor references appear.
