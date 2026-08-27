# 🌐 Portfolio Backend (Render Deployment Guide)

This folder contains the standalone backend proxy service designed to run on **Render** (as a Web Service). It handles LeetCode GraphQL queries, CORS management, and health checks.

---

## 📋 Features
- **Express 4 + Node.js** lightweight backend
- **CORS handling** for your Vercel frontend URL
- **LeetCode GraphQL Proxy** to bypass browser CORS restrictions
- **Health Check endpoints** (`/` and `/health`) for Render liveness verification

---

## 🛠️ Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Setup environment variables:**
   ```bash
   cp .env.example .env
   ```

3. **Start local development server:**
   ```bash
   npm run dev
   ```
   Server will start at `http://localhost:5000`.

---

## 🚀 Deploy to Render

### Option 1: Via Render Dashboard (Web Service)

1. Push this folder to a GitHub repository (or use the repository if deploying via Root Directory setting).
2. Log in to [render.com](https://render.com) and click **"New +"** -> **"Web Service"**.
3. Connect your GitHub repository.
4. Fill in the settings:
   - **Name:** `portfolio-backend` (or your choice)
   - **Region:** Any (e.g., *Oregon (US West)* or *Frankfurt (EU)*)
   - **Branch:** `main`
   - **Root Directory:** `deploy/backend` (or `./` if this folder is in its own repository)
   - **Runtime:** `Node`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance Type:** `Free`
5. Under **Environment Variables**:
   - `FRONTEND_URL`: `https://your-portfolio.vercel.app` (or `*` to allow all origins)
6. Click **Create Web Service**.
7. Once deployed, Render will provide you with a URL like:
   `https://portfolio-backend-xxxx.onrender.com`

---

### Option 2: Via Render Blueprint (`render.yaml`)

1. In the Render Dashboard, click **"New +"** -> **"Blueprint"**.
2. Select your repository. Render will automatically detect `render.yaml` and configure the build and start commands for you.

---

## 📡 Available Endpoints

- `GET /` - Root status message
- `GET /health` - Health check status
- `POST /leetcode` or `POST /api/leetcode` - GraphQL proxy for LeetCode queries (accepts `{ username }` or custom `{ query, variables }`)
- `GET /leetcode/:username` - Quick profile stats endpoint
