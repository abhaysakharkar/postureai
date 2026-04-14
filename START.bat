@echo off
title PostureAI Server
echo.
echo  Starting PostureAI...
echo  Requires Node.js (nodejs.org) — checking...
echo.

where node >nul 2>&1
if %ERRORLEVEL% NEQ 0 (
    echo  ERROR: Node.js not found!
    echo.
    echo  Please install Node.js from: https://nodejs.org
    echo  Then double-click this file again.
    echo.
    pause
    exit /b 1
)

echo  Node.js found. Starting server...
echo.
node "%~dp0server.js"
pause
