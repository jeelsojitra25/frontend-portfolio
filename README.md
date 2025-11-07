# Jeel Sojitra Portfolio Frontend

Modern React + Vite + Tailwind UI that talks to the Spring Boot backend hosted at `https://springboot-portfolio.onrender.com`.

## Stack
- Vite + React 19
- Tailwind CSS 3.4
- Framer Motion for micro-animations
- `react-scroll` for smooth navigation

## Configuration
Create a `.env` file if you want to use a different backend URL:
```bash
VITE_BACKEND_URL=https://springboot-portfolio.onrender.com
```
If the variable is missing, the app falls back to the Render deployment above.

## Local Development
```bash
npm install
npm run dev
```
Open http://localhost:5173 to view the site.

## Production Build
```bash
npm run build
npm run preview # optional sanity check
```
Upload the `dist/` folder to Netlify or Vercel.

## Deployment Cheatsheet
1. Push this folder to GitHub.
2. On Netlify or Vercel, create a new site from that repo.
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Add `VITE_BACKEND_URL` environment variable if you ever change backends.

## API Samples
`GET /api/projects`
```json
[
  {
    "id": 1,
    "title": "Spring Boot Portfolio",
    "description": "Full-stack personal site with Spring Boot & Thymeleaf.",
    "githubUrl": "https://github.com/jeelsojitra/portfolio",
    "tags": ["spring", "java", "thymeleaf"]
  },
  {
    "id": 2,
    "title": "Unity FPS Game",
    "description": "First-person sandbox with custom AI.",
    "githubUrl": "https://github.com/jeelsojitra/unity-fps",
    "tags": ["unity", "csharp", "game-ai"]
  }
]
```

`POST /api/contact`
```json
{
  "name": "Visitor Name",
  "email": "visitor@example.com",
  "message": "Loved your work!"
}
```
Returns `{"status":"ok"}` (or a 200/201 response) on success.

## Run & Deploy Commands
```bash
npm install            # install deps
npm run dev            # local preview
npm run build          # production bundle
npm run preview        # serve the dist folder locally
```

Deploy to Netlify/Vercel by pointing to `npm run build` + `dist/`.
# frontend-portfolio
