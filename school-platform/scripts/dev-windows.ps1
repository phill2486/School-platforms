# PowerShell Script for Development Server
# Handles NODE_OPTIONS properly for Windows PowerShell

Write-Host "Starting Next.js Development Server (PowerShell)..." -ForegroundColor Green
Write-Host ""

# Set NODE_OPTIONS for memory optimization
$env:NODE_OPTIONS = "--max-old-space-size=4096"

# Try Turbo mode first
Write-Host "Attempting to start with Turbo mode..." -ForegroundColor Yellow
try {
    & npx next dev --turbo
} catch {
    Write-Host "Turbo mode failed. Trying safe mode..." -ForegroundColor Red
    & npx next dev
}

Write-Host ""
Write-Host "If issues persist, run: npm run dev:safe" -ForegroundColor Cyan