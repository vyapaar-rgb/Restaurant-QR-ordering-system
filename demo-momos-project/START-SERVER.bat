@echo off
title DEMO MOMOS - Smart QR Table Ordering Server
echo ================================================================
echo   DEMO MOMOS - Smart QR Code Table Ordering System
echo   WhatsApp: 7838956429
echo ================================================================
cd /d "%~dp0app"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Opening standalone demo-momos.html instead...
  start "" "%~dp0demo-momos.html"
  exit /b
)
echo Starting local server...
node server.js
pause
