@echo off
pushd "%~dp0"
set PORT=%1
if "%PORT%"=="" set PORT=8000
where npx >nul 2>&1
if %ERRORLEVEL%==0 (
  npx http-server -p %PORT%
) else (
  where python >nul 2>&1
  if %ERRORLEVEL%==0 (
    python -m http.server %PORT%
  ) else (
    echo Neither npx nor python found. Install Node.js or Python to run the server.
    pause
  )
)
popd
