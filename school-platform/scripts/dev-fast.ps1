#!/usr/bin/env pwsh

<#
.SYNOPSIS
    Fast Development Server for Windows PowerShell

.DESCRIPTION
    Starts the Next.js development server with Turbo mode and optimized memory settings
#>

Write-Host "🚀 Starting Fast Development Server..." -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Set Node.js memory limit
$env:NODE_OPTIONS = "--max-old-space-size=4096"

Write-Host "💡 Using Turbo mode for faster builds" -ForegroundColor Yellow
Write-Host "🧠 Memory limit set to 4GB" -ForegroundColor Yellow
Write-Host ""

# Start Next.js with Turbo
try {
    & npx next dev --turbo
} catch {
    Write-Host "❌ Failed to start development server: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
}