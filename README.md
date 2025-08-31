# React Portfolio (Vite + Tailwind + Framer Motion)

A ready-to-use portfolio website. Follow these steps from scratch:

## 1) Prerequisites
- Install Node.js LTS: https://nodejs.org/
- Create a GitHub account and an **empty repository** for this project.

## 2) Get the Starter
- Download the ZIP you received or clone your repo and copy these files into it.

## 3) Install & Run
```bash
npm install
npm run dev
```
- Open the shown local URL (e.g., http://localhost:5173).
- To test on your phone: `npm run dev -- --host` and use your laptop's IP.

## 4) Customize
- Edit content in `src/components/*` (About, Projects, Contact, etc.).
- Update links (email, LinkedIn, GitHub), and your name.
- Add screenshots/images into `public` and reference them in your components.

## 5) Deploy to GitHub Pages (via Actions)
1. Commit and push to your GitHub repo:
   ```bash
   git init
   git add .
   git commit -m "initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. In your repo: **Settings → Pages** → Set Source to **GitHub Actions**.
3. The included workflow `.github/workflows/deploy.yml` will build and publish automatically on every push to `main`.

> Note: The workflow sets Vite's `base` automatically for project pages. For a username page (repo named `<username>.github.io`), it will deploy at the root and work out of the box.

## 6) Custom Domain (optional)
- In repo **Settings → Pages**, set your custom domain (e.g. `www.example.com`) and enable **Enforce HTTPS**.
- In your domain DNS:
  - `www` → CNAME → `<username>.github.io`
  - Apex (optional) `@` → A records to:
    - 185.199.108.153
    - 185.199.109.153
    - 185.199.110.153
    - 185.199.111.153

## 7) Make Changes
Just edit, commit, and push. GitHub Actions will rebuild and redeploy automatically.
