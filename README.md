# Weather App

Simple static Weather App using Open-Meteo (no API key required).

Files:

- index.html - main UI
- app.js - client logic (fetches geocoding + weather)
- styles.css - styles

Run locally:

Open `index.html` in a browser or run a static server, e.g.:

```powershell
# from the folder
python -m http.server 8000
# or with node
npx http-server -p 8000
```

Notes:
- The app uses `https://geocoding-api.open-meteo.com` and `https://api.open-meteo.com`.
- Geolocation requires HTTPS or localhost in some browsers.
