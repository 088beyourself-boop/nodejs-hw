# nodejs-hw

Express and MongoDB server for the Node.js homework.

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https://github.com/088beyourself-boop/nodejs-hw/tree/05-mail-and-img)

## Run locally

```bash
npm install
npm run dev
```

Copy `.env.example` to `.env` if the environment file is missing.

## Endpoints

- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/refresh`
- `POST /auth/logout`
- `POST /auth/request-reset-email`
- `POST /auth/reset-password`
- `PATCH /users/me/avatar`
- `GET /notes`
- `GET /notes/:noteId`
- `POST /notes`
- `PATCH /notes/:noteId`
- `DELETE /notes/:noteId`
