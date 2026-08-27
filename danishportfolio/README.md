# 🚀 Deployment Architecture & Overview

This directory contains clean, isolated, and ready-to-deploy versions of your project for **Vercel** (Frontend) and **Render** (Backend).

```
deploy/
├── frontend/             # 💻 Frontend Application (Ready for Vercel)
│   ├── public/           # Static assets, images, 3D gltf models, pdfs
│   ├── src/              # React components, styles, animations
│   ├── index.html        # HTML entry point
│   ├── package.json      # Frontend dependencies & build scripts
│   ├── vite.config.js    # Vite & Tailwind configuration
│   ├── vercel.json       # Vercel SPA routing & caching rules
│   ├── .env.example      # Frontend environment variables template
│   ├── .gitignore        # Frontend gitignore
│   └── README.md         # Step-by-step Vercel guide
│
└── backend/              # ⚙️ Backend API Service (Ready for Render)
    ├── server.js         # Express server with LeetCode proxy & health checks
    ├── package.json      # Backend dependencies & start scripts
    ├── render.yaml       # Render Blueprint configuration
    ├── .env.example      # Backend environment variables template
    ├── .gitignore        # Backend gitignore
    └── README.md         # Step-by-step Render guide
```

---

## ⚡ Quick Deployment Walkthrough

### Step 1: Deploy Backend to Render First
1. Go to [Render Dashboard](https://dashboard.render.com).
2. Create a **New Web Service** pointing to `deploy/backend`.
3. Set:
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
4. Copy your live Render URL (e.g. `https://portfolio-backend-xyz.onrender.com`).

---

### Step 2: Deploy Frontend to Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard).
2. Import project pointing to `deploy/frontend`.
3. Add your environment variables in Vercel settings:
   - `VITE_GITHUB_TOKEN`: *(Optional)* Your GitHub Token
   - `VITE_SERVICE_ID`: EmailJS Service ID
   - `VITE_TEMPLATE_ID`: EmailJS Template ID
   - `VITE_PUBLIC_KEY`: EmailJS Public Key
   - `VITE_BACKEND_URL`: Your Render Backend URL from Step 1
4. Deploy!

---

### Step 3: Link Backend CORS to Frontend
1. Back in Render, edit the `FRONTEND_URL` environment variable to match your new Vercel domain (e.g. `https://your-portfolio.vercel.app`).
