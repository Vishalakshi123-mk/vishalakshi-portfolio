# Vishalakshi Kalaburgi — Portfolio

Elegant, responsive React + Vite portfolio.

## Before you publish
1. Add your real profile photo at `public/assets/profile.jpg`.
2. Add your resume PDF at `public/assets/Vishalakshi-Resume.pdf`.
3. In `src/main.jsx`, replace `YOUR_EMAIL@gmail.com` with your email.
4. Replace the LinkedIn placeholder URL with your actual profile.
5. Update project GitHub links to their individual repositories if available.
6. Verify education/internship details and descriptions are accurate.

## Run locally
Install Node.js LTS from https://nodejs.org/
Open this folder in VS Code and run:

```bash
npm install
npm run dev
```

Open the URL Vite prints (usually http://localhost:5173).

## Build and test production
```bash
npm run build
npm run preview
```

## Push to GitHub
Create a new empty repository on https://github.com/new named `vishalakshi-portfolio`.
Then run these commands in the VS Code terminal in this project folder:

```bash
git init
git add .
git commit -m "Create personal portfolio"
git branch -M main
git remote add origin https://github.com/Vishalakshi123-mk/vishalakshi-portfolio.git
git push -u origin main
```

If GitHub says the remote already exists:
```bash
git remote set-url origin https://github.com/Vishalakshi123-mk/vishalakshi-portfolio.git
git push -u origin main
```

## Deploy with Vercel
1. Sign in at https://vercel.com using GitHub.
2. Choose Add New → Project and import `vishalakshi-portfolio`.
3. Framework should detect Vite. Build command: `npm run build`; output directory: `dist`.
4. Click Deploy. Vercel gives you a live URL.
5. Later updates: `git add .`, `git commit -m "Update portfolio"`, `git push`. Vercel redeploys automatically.

## Files
- `src/main.jsx` — portfolio content, project data, click-to-open project modal/photo, links
- `src/style.css` — design, layout, responsive styles
- `public/assets/profile.jpg` — your photo (add it)
- `public/assets/Vishalakshi-Resume.pdf` — resume PDF (add it)
