@echo off
echo 🚀 Starting Fast Development Server...
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

REM Set Node.js memory limit
set NODE_OPTIONS=--max-old-space-size=4096

REM Start Next.js with Turbo
echo 💡 Using Turbo mode for faster builds
echo 🧠 Memory limit set to 4GB
echo.

npx next dev --turbo