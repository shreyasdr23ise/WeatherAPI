# Weather App

A simple, elegant static weather app using the free **Open-Meteo API** (no API key required). Get real-time weather for any city or your approximate location.

## Features

✅ **Search by City** — Type a city name and get live weather  
✅ **Geolocation** — Use your device location for precise weather (with browser permission)  
✅ **Approximate Location** — Use your IP address if geolocation is blocked  
✅ **Real Place Names** — Reverse geocoding shows actual city names  
✅ **Wind & Direction** — Current wind speed, direction, and local time  
✅ **No API Key** — Built on free open APIs  
✅ **Runs Anywhere** — Pure HTML/CSS/JavaScript, no backend needed  

## Files

| File | Purpose |
|------|---------|
| `index.html` | Main UI structure |
| `app.js` | Client-side logic (geocoding, weather fetch, geolocation) |
| `styles.css` | Responsive design |
| `README.md` | This file |

## Quick Start

### Option 1: Run from the folder (Easiest)
Double-click:
```
run-and-open.bat
```
Your browser will open `http://127.0.0.1:8000` automatically.

### Option 2: Start manually
**With Node.js:**
```powershell
cd D:\Weather-App
npx http-server -p 8000
# Then open http://127.0.0.1:8000
```

**With Python 3:**
```powershell
cd D:\Weather-App
python -m http.server 8000
# Then open http://127.0.0.1:8000
```

### Option 3: Open the shortcut
Double-click `open-url.url` (requires server already running on port 8000).

## Usage

1. **Search for a city:** Enter city name and press Enter or click "Search"
2. **Use your location:** Click "Use My Location" and allow browser permission
3. **Use approximate location:** Click "Use Approximate Location" (uses IP geolocation)

## Technical Details

- **Geocoding API:** `geocoding-api.open-meteo.com` (search cities)
- **Reverse Geocoding:** Open-Meteo + Nominatim fallback (lookup place from coordinates)
- **Weather API:** `api.open-meteo.com` (current weather data)
- **IP Location:** `ipapi.co` (approximate location fallback)
- **Browser Support:** Modern browsers with Fetch API support

## Important Notes

⚠️ **Always use HTTP (not file://)** — Browser security blocks fetch calls when opened as `file://`  
⚠️ **Geolocation requires permission** — First-time use will prompt for location access  
⚠️ **Port 8000 must be free** — Change the port number if needed
