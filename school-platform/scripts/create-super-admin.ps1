#!/usr/bin/env pwsh

<#
.SYNOPSIS
    PowerShell script to create a super admin user for the school platform

.DESCRIPTION
    This script sets environment variables and runs the Node.js super admin creation script.
    It's designed to work with PowerShell on Windows.

.PARAMETER Email
    The email address for the super admin user

.PARAMETER Password
    The password for the super admin user

.PARAMETER Name
    The display name for the super admin user

.EXAMPLE
    .\scripts\create-super-admin.ps1 -Email "admin@example.com" -Password "SecurePass123" -Name "Admin User"

.EXAMPLE
    .\scripts\create-super-admin.ps1
    # Will prompt for email, password, and name interactively
#>

param(
    [Parameter(Mandatory=$false)]
    [string]$Email,
    
    [Parameter(Mandatory=$false)]
    [string]$Password,
    
    [Parameter(Mandatory=$false)]
    [string]$Name
)

# Set working directory to script's parent directory
$ScriptDir = Split-Path -Parent $MyInvocation.MyCommand.Path
$ProjectRoot = Split-Path -Parent $ScriptDir
Set-Location $ProjectRoot

Write-Host "🚀 Super Admin Creation Script (PowerShell)" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Cyan
Write-Host ""

# Check if .env file exists
$EnvFile = Join-Path $ProjectRoot ".env"
if (-not (Test-Path $EnvFile)) {
    Write-Host "❌ Error: .env file not found at $EnvFile" -ForegroundColor Red
    Write-Host "Please ensure the .env file exists with DATABASE_URL configuration." -ForegroundColor Yellow
    exit 1
}

# Check if Node.js script exists
$NodeScript = Join-Path $ProjectRoot "scripts\create-super-admin-simple.js"
if (-not (Test-Path $NodeScript)) {
    Write-Host "❌ Error: Node.js script not found at $NodeScript" -ForegroundColor Red
    exit 1
}

# Get user input if parameters not provided
if (-not $Email) {
    $Email = Read-Host "📧 Enter super admin email"
    if (-not $Email) {
        Write-Host "❌ Email is required" -ForegroundColor Red
        exit 1
    }
}

if (-not $Password) {
    $SecurePassword = Read-Host "🔑 Enter super admin password" -AsSecureString
    $Password = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($SecurePassword))
    if (-not $Password) {
        Write-Host "❌ Password is required" -ForegroundColor Red
        exit 1
    }
}

if (-not $Name) {
    $Name = Read-Host "👤 Enter super admin name"
    if (-not $Name) {
        Write-Host "❌ Name is required" -ForegroundColor Red
        exit 1
    }
}

# Validate email format
if ($Email -notmatch "^[^\s@]+@[^\s@]+\.[^\s@]+$") {
    Write-Host "❌ Invalid email format" -ForegroundColor Red
    exit 1
}

Write-Host ""
Write-Host "🔄 Setting environment variables..." -ForegroundColor Yellow

# Set environment variables for the Node.js process
$env:EMAIL = $Email
$env:PASSWORD = $Password
$env:NAME = $Name

Write-Host "✓ Environment variables set" -ForegroundColor Green
Write-Host ""
Write-Host "🔄 Running Node.js script..." -ForegroundColor Yellow

# Run the Node.js script
try {
    & node $NodeScript
    $ExitCode = $LASTEXITCODE
    
    if ($ExitCode -eq 0) {
        Write-Host ""
        Write-Host "✅ Super admin creation completed successfully!" -ForegroundColor Green
        Write-Host ""
        Write-Host "📋 Next Steps:" -ForegroundColor Cyan
        Write-Host "1. Start the development server: npm run dev" -ForegroundColor White
        Write-Host "2. Navigate to: http://localhost:3000/admin/login" -ForegroundColor White
        Write-Host "3. Login with your credentials" -ForegroundColor White
    } else {
        Write-Host ""
        Write-Host "❌ Super admin creation failed with exit code: $ExitCode" -ForegroundColor Red
        exit $ExitCode
    }
} catch {
    Write-Host ""
    Write-Host "❌ Error running Node.js script: $($_.Exception.Message)" -ForegroundColor Red
    exit 1
} finally {
    # Clear sensitive environment variables
    Remove-Item Env:EMAIL -ErrorAction SilentlyContinue
    Remove-Item Env:PASSWORD -ErrorAction SilentlyContinue
    Remove-Item Env:NAME -ErrorAction SilentlyContinue
}