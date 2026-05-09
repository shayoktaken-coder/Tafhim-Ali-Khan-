# 🚀 WalletWatch Deployment Guide

This app is ready to be deployed on **Netlify**.

## 🛠 Deployment Steps

1. **Push to GitHub**: Push your code to a GitHub repository.
2. **Connect to Netlify**:
   - Log in to Netlify and click **"Add new site"** > **"Import an existing project"**.
   - Choose your GitHub repository.
3. **Configure Build Settings**:
   - **Build Command**: `npm run build`
   - **Publish Directory**: `dist`
   - *Note: These are already defined in the `netlify.toml` file.*
4. **Set Environment Variables**:
   - Go to **Site Settings** > **Environment variables**.
   - Add a new variable:
     - **Key**: `GEMINI_API_KEY`
     - **Value**: Your Google Gemini API Key.
5. **Deploy**: Click **"Deploy site"**.

## 🔒 Security Note
This application currently uses the Gemini API key on the client-side (embedded during the build process via Vite). For a high-security production environment, it is recommended to move AI processing to a backend proxy (like Netlify Functions) to keep your API key hidden from the browser.
