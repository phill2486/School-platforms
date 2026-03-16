@echo off
REM Windows Batch Script for Development Server
REM Handles NODE_OPTIONS properly for Windows Command Prompt

echo Starting Next.js Development Server (Windows)...
echo.

REM Set NODE_OPTIONS for memory optimization
set NODE_OPTIONS=--max-old-space-size=4096

REM Try Turbo mode first
echo Attempting to start with Turbo mode...
next dev --turbo

REM If that fails, the user can manually run the safe mode
echo.
echo If Turbo mode failed, run: npm run dev:safe
pause