# Hasan's Triage Room — Deployment Guide

This portfolio is built with **Vite + React + TypeScript + Tailwind CSS** as a single-page application and can be hosted for free on **GitHub Pages** or **Vercel**.

---

## 1. Local Development
```bash
npm install
npm run dev
```
Open `http://localhost:5173` in your browser.

---

## 2. GitHub Pages Free Hosting

### Step A: Push to GitHub
1. Create a public repository on GitHub named `hasans-triage-room` (or `<your-username>.github.io`).
2. Run in terminal:
```bash
git init
git add .
git commit -m "feat: Hasan's Triage Room v1.0"
git branch -M main
git remote add origin https://github.com/<your-username>/<repo-name>.git
git push -u origin main
```

### Step B: GitHub Actions Workflow
The project includes a ready GitHub Action `.github/workflows/deploy.yml` that builds and deploys `dist/` automatically on every push to `main`.

In your GitHub repository:
- Go to **Settings** → **Pages**
- Under **Build and deployment** → **Source**, select **GitHub Actions**.

---

## 3. Vercel Hosting (Alternative)
Simply import your GitHub repository into [Vercel](https://vercel.com):
- Framework Preset: **Vite**
- Root Directory: `./`
- Build Command: `npm run build`
- Output Directory: `dist`
