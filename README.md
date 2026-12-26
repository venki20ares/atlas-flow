# AtlasFlow — Personal Map-First AI Travel Planner

A zero-build-step, single-page travel planner built with **HTML5**, **Tailwind CSS (CDN)**, **Vanilla ES6 JavaScript**, **Leaflet.js + OpenStreetMap + OSRM**, **SortableJS**, and the **Google Gemini API**.

## Deploy to GitHub Pages (2 Minutes)
1. Create a new repository on GitHub (e.g. `atlasflow-travel`).
2. Upload `index.html`, `styles.css`, `app.js`, and `README.md` to the repository root.
3. Go to **Settings → Pages**.
4. Under **Source**, choose **Deploy from a branch**, select `main` and `/ (root)`, then click **Save**.
5. Your app will be live at `https://<your-username>.github.io/atlasflow-travel/`.

## Get a Free Gemini API Key
1. Visit [Google AI Studio](https://aistudio.google.com/).
2. Click **Get API key → Create API key**.
3. Open **AtlasFlow → Settings**, paste your key, and click **Save Settings**.
4. *(Recommended)* In Google Cloud Console, restrict your API key to your GitHub Pages HTTP referrer (`https://<your-username>.github.io/*`).

## Privacy & Persistence
- All trips, visited places, bookings, and your API key are stored exclusively in your browser's `localStorage`.
- Use **Settings → Export Backup (.json)** to save or transfer your data across devices.
