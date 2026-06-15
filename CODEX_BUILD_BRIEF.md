# Codex Build Brief

## Project name
Midjourney Reference Systems Playbook

## Objective
Create a clean, interactive website that teaches Midjourney prompting through real visual examples. The site should be easy to share with beginners and internal team members.

## The site teaches this core idea
A structured prompt becomes much easier to control when users understand which reference system to use:

- Image Reference = helps what it is or how it is composed.
- SREF / Style Reference = helps how it looks.
- Moodboard = helps the whole collection feel consistent.

Use this exact training line throughout the site:

> Image reference helps what it is. SREF helps how it looks. Moodboard helps the collection feel consistent.

## Pages / sections

1. Start Here
   - Explain what the site teaches.
   - Show the three demo lanes: Painting, Drawing, Photo.
   - Explain that watercolor is excluded from this version.

2. Prompt Formula
   - Show the formula:
     A [subject] in/with [environment], featuring [key details], made in [medium/style], illuminated by [lighting], using [color palette], composed as [composition/camera view], with [mood/texture] --ar [ratio]
   - Make the formula visual/clickable if possible.
   - Explain that the formula is a diagnosis tool, not a requirement to make every prompt long.

3. Painting
   - Vintage floral still life.
   - Show minimal, better, and structured prompts.
   - Show output tabs: Prompt Only, Image Reference, SREF, Moodboard.
   - Painting has V7 and V8.1 comparison images. Use the V8.1 image as the main image and optionally show V7 as a compare/baseline card.

4. Drawing
   - European architectural sketch.
   - Show prompt levels and output tabs.
   - Teach linework, cross-hatching, graphite/ink, paper tone, and detail hierarchy.

5. Photo
   - Vintage editorial cafe photograph.
   - Show prompt levels and output tabs.
   - Teach era, wardrobe, setting, lighting, lens language, film grain, and realism.

6. Reference Systems
   - Three cards: Image Reference, SREF, Moodboard.
   - Explain when to use each.

7. Training Script
   - Steps: run minimal, run better, run structured, add image reference, add SREF, add moodboard, compare, record notes.

8. Asset Library
   - Show final images, moodboard screenshots, and moodboard source galleries by lane.

## Interactions to build

- Left sidebar navigation with logo in the top-left.
- Lesson tabs or cards for Painting, Drawing, Photo.
- Reference tabs inside each lesson: Prompt Only, Image Reference, SREF, Moodboard.
- Copy prompt buttons.
- Moodboard drawer/gallery for source images.
- Optional prompt anatomy highlighter for the structured prompt.

## Assets
Use the normalized paths in `data/lessons.json`.

Logo:
`/assets/logo/designs-direct-sail-logo.png`

Watercolor assets are intentionally not included.

## Visual style
- Clean documentation-style site.
- Left sidebar.
- Warm off-white background.
- Clear type, large headings, readable body copy.
- Card sections with subtle borders/shadows.
- Avoid overly flashy animations.
- The site should feel polished, calm, and useful.

## Definition of done

- Site runs locally.
- All tabs work.
- Copy prompt buttons work.
- All images load.
- The logo appears top-left.
- The site is responsive.
- No watercolor content appears.
- The lesson content is loaded from `data/lessons.json` or an equivalent data module.
