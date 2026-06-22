@echo off
pushd "%~dp0"
set PORT=%1
if "%PORT%"=="" set PORT=8000
where npx >nul 2>&1
if %ERRORLEVEL%==0 (
  start "" cmd /c "npx http-server -p %PORT%"
) else (
  where python >nul 2>&1
  if %ERRORLEVEL%==0 (
    start "" cmd /c "python -m http.server %PORT%"
  ) else (
    echo Neither npx nor python found. Please run start-server scripts manually.
    pause
    popd
    exit /b 1
  )
)
timeout /t 1 >nul
start "" "http://127.0.0.1:%PORT%/"
popd
