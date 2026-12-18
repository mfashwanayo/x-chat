<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://ai.google.dev/static/site-assets/images/share-ais-513315318.png" />
</div>

# X Chat

A social application with an Express backend and a React/Vite frontend.

## Run locally

**Prerequisites:** Node.js

1. Install dependencies:

   `npm install`

2. Create your local environment file:

   **Windows PowerShell**
   ```powershell
   Copy-Item .env.example .env
   ```

   **macOS / Linux**
   ```bash
   cp .env.example .env
   ```

3. Open `.env` and replace `your_gemini_api_key_here` with your Gemini API key:

   ```env
   GEMINI_API_KEY=your_real_key_goes_here
   ```

4. Start the app:

   `npm run dev`

The Gemini key is read by the Express server only. Do not put it in frontend code, use a `VITE_` variable for it, or commit your real `.env` file.

## Deploy on Render

Set `GEMINI_API_KEY` as a secret environment variable for the web service in the Render Dashboard. Do not add the real key to `render.yaml` or to GitHub. The repository's `render.yaml` declares this variable as a secret that must be supplied during deployment.
