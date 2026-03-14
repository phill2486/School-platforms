@echo off
setlocal enabledelayedexpansion

REM Super Admin Creation Script (Windows Batch)
REM This script sets environment variables and runs the Node.js super admin creation script

echo 🚀 Super Admin Creation Script (Windows Batch)
echo ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
echo.

REM Change to project root directory
cd /d "%~dp0\.."

REM Check if .env file exists
if not exist ".env" (
    echo ❌ Error: .env file not found
    echo Please ensure the .env file exists with DATABASE_URL configuration.
    pause
    exit /b 1
)

REM Check if Node.js script exists
if not exist "scripts\create-super-admin-simple.js" (
    echo ❌ Error: Node.js script not found
    pause
    exit /b 1
)

REM Get user input
set /p EMAIL="📧 Enter super admin email: "
if "!EMAIL!"=="" (
    echo ❌ Email is required
    pause
    exit /b 1
)

set /p PASSWORD="🔑 Enter super admin password: "
if "!PASSWORD!"=="" (
    echo ❌ Password is required
    pause
    exit /b 1
)

set /p NAME="👤 Enter super admin name: "
if "!NAME!"=="" (
    echo ❌ Name is required
    pause
    exit /b 1
)

echo.
echo 🔄 Running Node.js script...

REM Run the Node.js script with environment variables
node scripts\create-super-admin-simple.js

if %ERRORLEVEL% equ 0 (
    echo.
    echo ✅ Super admin creation completed successfully!
    echo.
    echo 📋 Next Steps:
    echo 1. Start the development server: npm run dev
    echo 2. Navigate to: http://localhost:3000/admin/login
    echo 3. Login with your credentials
) else (
    echo.
    echo ❌ Super admin creation failed
)

REM Clear environment variables
set EMAIL=
set PASSWORD=
set NAME=

echo.
pause