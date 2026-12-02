# Content guide

- UI labels, navigation and shared interface copy: `messages/ru.json` and `messages/en.json`.
- Project text: `src/entities/project/model/data/ru.ts` and `src/entities/project/model/data/en.ts`.
- Shared screenshot paths: `src/entities/project/model/data/images.ts`.
- Skills: `src/entities/skill/model/data.ts` (to be added).
- Work experience: `src/entities/experience/model/data.ts` (to be added).

## Adding a project

1. Add the project to both locale data files, keeping the same `id`.
2. Put its screenshot in `public/images/projects/`.
3. Set the project's path once in `src/entities/project/model/data/images.ts`, for example `/images/projects/tepay.webp`.
4. Add GitHub or demo links to `links` only when those destinations are available.

The project card reads all content from typed data. Adding or updating a project does not require editing the section component. If `image` is `null`, the card displays a styled placeholder.

Keep the translation key structure identical across locales. Project content should be typed and should not be embedded directly into page components.
