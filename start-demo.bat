@echo off
setlocal

cd /d "%~dp0"
set "URL=http://127.0.0.1:8123"

where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed or is not available on PATH.
  echo Install the current LTS version from https://nodejs.org/ and try again.
  echo.
  pause
  exit /b 1
)

powershell -NoProfile -Command "try { $response = Invoke-WebRequest -UseBasicParsing '%URL%'; if ($response.StatusCode -ge 200) { exit 0 } else { exit 1 } } catch { exit 1 }"
if not errorlevel 1 (
  start "" "%URL%"
  exit /b 0
)

start "Streamit Demo Server" cmd /k "cd /d ""%~dp0"" && node ""%~dp0serve-static.js"""
timeout /t 2 /nobreak >nul
start "" "%URL%"

exit /b 0
