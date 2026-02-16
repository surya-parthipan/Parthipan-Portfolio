# Deployment Guide

This portfolio is built with **TanStack Start**, a modern framework that uses **Server-Side Rendering (SSR)** for better SEO and performance. Because it requires a server environment (Node.js or Bun) to run its backend features (like initial data loading and API routes), it **cannot be hosted on standard GitHub Pages** (which only supports static HTML/CSS/JS files).

## Recommended Hosting (Free & Easy)

The best way to host this project for free is using **Vercel** or **Netlify**. Both platforms support this tech stack out of the box and integrate directly with GitHub.

### Option 1: Vercel (Recommended)

1.  **Push your code to GitHub:**
    ```bash
    git init
    git add .
    git commit -m "Initial commit"
    # Create a new repository on GitHub.com
    # Run the commands shown by GitHub, e.g.:
    git branch -M main
    git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git
    git push -u origin main
    ```

2.  **Deploy on Vercel:**
    *   Go to [Vercel.com](https://vercel.com) and sign up/login.
    *   Click **"Add New..."** -> **"Project"**.
    *   Select your GitHub repository.
    *   **Framework Preset:** It should auto-detect "Vite" or "Other". 
    *   **Build Command:** `npm run build:node` (or just `npm run build` if using the default preset).
    *   **Output Directory:** `dist` (or `.output` depending on the build).
    *   **Environment Variables:** Copy the contents of your `.env` file here (e.g., `APPWRITE_ENDPOINT`, `APPWRITE_PROJECT_ID`).
    *   Click **Deploy**.

### Option 2: Netlify

1.  Push your code to GitHub (same as above).
2.  Go to [Netlify.com](https://netlify.com).
3.  Click **"Add new site"** -> **"Import an existing project"**.
4.  Select GitHub and choose your repository.
5.  **Build Command:** `npm run build:node`.
6.  **Publish directory:** `.output/public` or `dist/client`.
7.  Add your Environment Variables in "Site settings" -> "Environment variables".
8.  Click **Deploy site**.

## Why not GitHub Pages?
GitHub Pages is designed for **static websites** (HTML/CSS/JS only). Since your portfolio uses server functions (in `src/server`), deploying it there would break:
*   Dynamic routing
*   SEO meta tags generation (SSR)
*   API integration (Appwrite auth, etc.)

If you *absolutely must* use GitHub Pages, you would need to significantly refactor the application to be a "Client-Side Only" (SPA) app, losing the performance and SEO benefits of the current architecture.
