# Junaid Ashraf portfolio (React + Vite)

## Run it
    npm install
    npm run dev        # local dev server
    npm run build      # production files in dist/
    npm run preview    # serve the production build

## Where things are
- `src/data/content.js`: nav, projects, certificates, "What I do" cards, email and links. Edit text here.
- `src/components/`: one component per section (Header, Hero, About, Skills, Projects, Work, Experience, Certificates, Contact, Footer).
- `src/hooks/useMoonScroll.js`: makes the moon set as you scroll.
- `src/hooks/useScrollSpy.js`: highlights the current section in the menu.
- `src/styles.css`: all styling, including the phone layout.
- `public/`: gameplay video and project photos.

## Run with Docker

```bash
docker build -t junaid-portfolio .
docker run -d --name portfolio -p 8080:80 junaid-portfolio
```

Open http://localhost:8080

## Deploy
Upload the contents of `dist/` to any static host (Netlify, Vercel, GitHub Pages).
