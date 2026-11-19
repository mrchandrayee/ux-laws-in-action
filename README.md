# UX Laws in Action — Interactive Lab

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/ux-laws-in-action/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive, dependency-free recreation based on the uploaded 107-second screen recording.

## What the video actually shows
The recording is a UI/UX principles explainer. It does **not** display source code. The visible final summary says “Eighteen laws. Three parts.” and lists six laws in Part 3:

1. **Jakob's law** — put things where other apps do.
2. **Steering law** — wide rows keep the submenu open.
3. **Prägnanz** — fewer shapes survive small sizes.
4. **Working memory** — show recent items, don't make them recall.
5. **Active user** — teach the moment a feature is used.
6. **Default effect** — pre-select the choice that protects them.

The project recreates the video’s dark navy/cyan visual language, side-by-side comparisons, short explanations, metrics, and summary list. It adds interactive controls to make the concepts explorable.

## Run locally
No install or build step is required.

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — page structure and six principle demos
- `styles.css` — responsive dark UI styling
- `app.js` — navigation and interactive demos

## Accuracy note
There is no HTML, CSS, or JavaScript source shown in the recording. This is therefore a complete runnable implementation inspired by the visible screen content, not an extraction of original source code. The 42% and 82% figures are copied from the video comparison and are presented as figures shown in that video, not independently verified research.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
