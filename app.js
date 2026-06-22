/* Weather App - app.js (module) */

const $ = id => document.getElementById(id);

let searchBtn, geoBtn, approxBtn, cityInput, result, placeEl, currentEl, detailsEl, errorEl;

function showError(msg, html=false) {
  if(!errorEl){ console.error('Error before init:', msg); return }
  if(html){ errorEl.innerHTML = msg; } else { errorEl.textContent = msg; }
  errorEl.classList.remove('hidden');
  if(result) result.classList.add('hidden');
}

function clearError() {
  if(!errorEl) return;
  errorEl.classList.add('hidden');
  errorEl.textContent = '';
  errorEl.innerHTML = '';
}

function showWeather(placeName, weather, extras={}){
  clearError();
  const label = placeName || 'Current location';
  if(placeEl) placeEl.textContent = label;
  if(currentEl) currentEl.innerHTML = `<div class="temp">${weather.temperature}°C</div>
    <div class="cond">Wind ${weather.windspeed} km/h • ${weather.weathercode ?? ''}</div>`;
  if(detailsEl) detailsEl.innerHTML = `<div>Wind direction: ${weather.winddirection}°</div>
    <div>Time: ${weather.time}</div>`;
  if(result) result.classList.remove('hidden');
}

async function geocodeCity(city){
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(url);
  if(!res.ok) throw new Error('Geocoding failed');
  const data = await res.json();
  if(!data.results || data.results.length===0) throw new Error('Location not found');
  const r = data.results[0];
  return {lat: r.latitude, lon: r.longitude, name: `${r.name}${r.admin1 ? ', '+r.admin1 : ''}${r.country ? ', '+r.country : ''}`};
}

async function reverseGeocode(lat, lon){
  try{
    const url = `https://geocoding-api.open-meteo.com/v1/reverse?latitude=${lat}&longitude=${lon}&count=1`;
    const res = await fetch(url);
    if(res.ok){
      const data = await res.json();
      if(data.results && data.results.length>0){
        const r = data.results[0];
        return `${r.name}${r.admin1 ? ', '+r.admin1 : ''}${r.country ? ', '+r.country : ''}`;
      }
    }
  }catch(e){ }

  try{
    const nominatimUrl = `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${lat}&lon=${lon}`;
    const nom = await fetch(nominatimUrl, {headers:{'Accept':'application/json'}});
    if(nom.ok){
      const json = await nom.json();
      const city = json.address?.city || json.address?.town || json.address?.village || json.address?.county || json.address?.state;
      const country = json.address?.country;
      if(city || country){
        return `${city || ''}${city && country ? ', ' : ''}${country || ''}`.trim();
      }
    }
  }catch(e){ }

  return null;
}

async function fetchWeather(lat, lon){
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&timezone=auto`;
  const res = await fetch(url);
  if(!res.ok) throw new Error('Weather fetch failed');
  const data = await res.json();
  if(!data.current_weather) throw new Error('No current weather data');
  return data.current_weather;
}

async function searchByCity(){
  if(!cityInput) return showError('UI not initialized');
  const city = cityInput.value.trim();
  if(!city) return showError('Please enter a city name');
  try{
    clearError();
    if(placeEl) placeEl.textContent = 'Loading...';
    if(searchBtn) searchBtn.disabled = true;
    const loc = await geocodeCity(city);
    const weather = await fetchWeather(loc.lat, loc.lon);
    showWeather(loc.name, weather);
  }catch(e){
    showError(e.message || 'Unknown error');
  }finally{
    if(searchBtn) searchBtn.disabled = false;
  }
}

async function ipFallback(){
  try{
    clearError();
    showError('Detecting approximate location via IP...', false);
    const r = await fetch('https://ipapi.co/json/');
    if(!r.ok) throw new Error('IP lookup failed');
    const j = await r.json();
    const lat = j.latitude || j.lat;
    const lon = j.longitude || j.lon;
    const name = j.city ? `${j.city}${j.region ? ', '+j.region : ''}${j.country_name ? ', '+j.country_name : ''}` : 'Approximate location (IP)';
    if(!lat || !lon) throw new Error('IP location unavailable');
    const weather = await fetchWeather(lat, lon);
    showWeather(name, weather);
  }catch(e){
    showError('IP-based location failed: ' + (e.message || 'unknown'));
  }
}

function renderGeoHelp(){
  const msg = `Location access is blocked. To enable, open your browser's site settings for this page and allow Location. <br><br>
  After enabling, click <strong>Retry</strong> below. Or use an approximate location via your IP address.`;
  showError(msg, true);
  const btn = document.createElement('button');
  btn.id = 'geoRetryBtn';
  btn.textContent = 'Retry';
  btn.style.marginTop = '8px';
  btn.style.marginRight = '8px';
  btn.addEventListener('click', () => { clearError(); attemptGeolocation(); });
  errorEl.appendChild(btn);
  const ipBtn = document.createElement('button');
  ipBtn.id = 'geoIpBtn';
  ipBtn.textContent = 'Use approximate location (IP)';
  ipBtn.style.marginTop = '8px';
  ipBtn.addEventListener('click', () => { clearError(); ipFallback(); });
  errorEl.appendChild(ipBtn);
}

function attemptGeolocation(){
  if(!navigator.geolocation) return showError('Geolocation not supported by your browser');
  navigator.geolocation.getCurrentPosition(async pos => {
    try{
      clearError();
      const lat = pos.coords.latitude;
      const lon = pos.coords.longitude;
      const name = await reverseGeocode(lat, lon) || 'Current location';
      const weather = await fetchWeather(lat, lon);
      showWeather(name, weather);
    }catch(e){
      showError(e.message || 'Error fetching weather for location');
    }
  }, err => {
    if(err && err.code === 1){
      renderGeoHelp();
    } else {
      showError('Could not get location: ' + (err.message || 'unknown'));
    }
  }, {enableHighAccuracy:true, timeout:10000});
}

async function useGeolocation(){
  if(!navigator.geolocation) return showError('Geolocation not supported');
  try{
    if(navigator.permissions && navigator.permissions.query){
      const p = await navigator.permissions.query({name:'geolocation'});
      if(p.state === 'denied'){
        return renderGeoHelp();
      }
    }
  }catch(e){ }
  attemptGeolocation();
}

window.addEventListener('DOMContentLoaded', () => {
  searchBtn = $('searchBtn');
  geoBtn = $('geoBtn');
  approxBtn = $('approxBtn');
  cityInput = $('cityInput');
  result = $('result');
  placeEl = $('place');
  currentEl = $('current');
  detailsEl = $('details');
  errorEl = $('error');

  if(!searchBtn || !cityInput || !geoBtn || !approxBtn){
    console.error('Required UI elements missing');
    return;
  }

  searchBtn.addEventListener('click', searchByCity);
  cityInput.addEventListener('keydown', e => { if(e.key === 'Enter') searchByCity(); });
  geoBtn.addEventListener('click', useGeolocation);
  approxBtn.addEventListener('click', ipFallback);
});
