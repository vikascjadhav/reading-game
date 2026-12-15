# Project guide

## Product

WordSprout is a static, English reading playground for children aged 5–6 who already read simple words and sentences. Prioritise independent decoding, pronunciation clues, fluency, vocabulary and comprehension. Alphabet practice stays optional.

## App structure

- `index.html` is the static entry point. Keep scripts and local assets compatible with GitHub Pages project paths.
- `app.js` handles hash navigation, screen rendering, browser speech, interaction feedback and locally saved progress.
- `content.js` holds the activity worlds, lesson steps and recommended learning sequence. Reuse its step types: `show`, `pick`, `change`, `quiet`, `build`, `split` and `read`. Sequence entries refer to lessons as `world-id/lesson-id`.
- `rulebook.js` holds the standalone Reading Rules page. Keep rule categories and examples separate from activity lesson data.
- `art.js` holds original SVG illustrations and interface icons. `assets/` holds local illustrations and fonts, including font licenses.
- `styles.css` contains the responsive visual system and reduced-motion rules.
- `.github/workflows/pages.yml` publishes a specific list of files. Add every new runtime file or directory to its artifact copy step.

## Learning content

- Write for a young, independent reader. Use familiar words, short directions and a clear example for each new pattern.
- Describe spelling clues as common patterns. Use words such as “often” when a pattern has exceptions, and show familiar exceptions when they help explain the clue.
- Preserve the existing learning progression. Introduce phonics concepts with examples, then give children word work and connected reading.
- Keep the Reading Rules page as a dedicated, browsable section. Update its category and rule counts through its data rather than hard-coding counts in the interface.
- Keep lesson IDs unique within each activity world. Check that learning-sequence entries reference existing lesson IDs.

## Interface and accessibility

- Keep activity cards and the Reading Rules feature as clear ways into learning. Use the existing hash routes and meaningful home and back links.
- Keep type large and legible. Make letter and word examples easy to read on small screens.
- Use semantic headings, native links and buttons, visible keyboard focus, accessible labels and feedback for interactive lessons.
- Keep each letter's related reading clues and examples together. Speak example words at a slow, clear pace for young readers.
- Keep animation brief and related to the learning action. Respect `prefers-reduced-motion`.
- Bundle runtime fonts and assets locally. Do not add a required backend, build service, analytics, credentials or external runtime dependency.

## GitHub Pages

- The site deploys from `main` through `.github/workflows/pages.yml`.
- Keep links and asset references relative so the site works under `/reading-game/`.
- Keep `_site/`, dependencies, generated output, local environment files and editor files out of Git.
- Read `README.md` for local serving and deployment setup.
