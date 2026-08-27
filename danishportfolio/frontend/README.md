# 🚀 Portfolio Frontend (Vercel Deployment Guide)

This folder contains the complete, standalone frontend application built with React, Vite, TailwindCSS, Three.js, and Framer Motion.

---

## 📋 Features
- **Vite + React 19** optimized production builds
- **Tailwind CSS v4** styling
- **Interactive 3D / 2D Canvas components**
- **Vercel-ready SPA routing & caching headers** via `vercel.json`

---

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment variables:**
   Copy `.env.example` to `.env` and fill in your keys:
   ```bash
   cp .env.example .env
   ```

3. **Run local development server:**
   ```bash
   npm run dev
   ```

4. **Build and preview production build:**
   ```bash
   npm run build
   npm run preview
   ```

---

## 🌐 Deploy to Vercel

### Option 1: Via Vercel Dashboard (Recommended)

1. Push this folder to a GitHub repository (or select this root folder if deploying from a monorepo).
2. Go to [vercel.com/dashboard](https://vercel.com/dashboard) and click **"Add New Project"**.
3. Import your GitHub repository.
4. Configure the project settings:
   - **Framework Preset:** `Vite`
   - **Root Directory:** `./` (or `deploy/frontend` if deploying from the monorepo root)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
   - **Install Command:** `npm install`
5. Under **Environment Variables**, add:
   - `VITE_GITHUB_TOKEN`: *(Optional)* Your GitHub Personal Access Token
   - `VITE_SERVICE_ID`: Your EmailJS Service ID
   - `VITE_TEMPLATE_ID`: Your EmailJS Template ID
   - `VITE_PUBLIC_KEY`: Your EmailJS Public Key
   - `VITE_BACKEND_URL`: *(Optional)* Your Render backend URL (e.g. `https://your-backend-app.onrender.com`)
6. Click **Deploy**.

---

### Option 2: Via Vercel CLI

1. Install Vercel CLI globally (if not already installed):
   ```bash
   npm i -g vercel
   ```
2. Navigate into `deploy/frontend` and run:
   ```bash
   vercel
   ```
3. For production deployment:
   ```bash
   vercel --prod
   ```
