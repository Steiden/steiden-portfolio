# Content guide

- UI labels and all localized section copy: `messages/ru.json` and `messages/en.json`.
- Project records: `src/entities/project/model/data/ru.ts` and `src/entities/project/model/data/en.ts`.
- Shared screenshot paths: `src/entities/project/model/data/images.ts`.

## Adding a project

1. Add the project to both locale data files, keeping the same `id`.
2. Put its screenshot in `public/images/projects/`.
3. Set the project's path once in `src/entities/project/model/data/images.ts`, for example `/images/projects/tepay.webp`.
4. Add GitHub or demo links to `links` only when those destinations are available.

The project card reads all content from typed data. Adding or updating a project does not require editing the section component. If its image path is `null`, the card displays a styled placeholder.

## Updating the portfolio content

Keep the translation key structure identical in `messages/ru.json` and `messages/en.json`. Skills and experience are stored in these locale dictionaries. Update both languages together so the page remains complete after switching locales.

## Contact details

Public contact destinations are centralized in `src/shared/config/contacts.ts` and reused by the Contact section and Footer. Update this file if the Telegram, VK, email, or GitHub address changes.
