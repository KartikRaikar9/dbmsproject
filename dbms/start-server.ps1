# Quick Start Script for Showroom DBMS Project

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "  Vehicle Showroom Management System" -ForegroundColor Cyan
Write-Host "========================================" -ForegroundColor Cyan
Write-Host ""

# Check if .env exists
if (-not (Test-Path .env)) {
    Write-Host "⚠ .env file not found!" -ForegroundColor Yellow
    Write-Host "Creating .env file with default values..." -ForegroundColor Yellow
    Write-Host ""
    Write-Host "Please edit .env file with your MySQL credentials:" -ForegroundColor Yellow
    Write-Host "  DB_HOST=localhost" -ForegroundColor Gray
    Write-Host "  DB_USER=root" -ForegroundColor Gray
    Write-Host "  DB_PASSWORD=your_password" -ForegroundColor Gray
    Write-Host "  DB_NAME=showroom_db" -ForegroundColor Gray
    Write-Host "  PORT=3000" -ForegroundColor Gray
    Write-Host "  JWT_SECRET=your-secret-key" -ForegroundColor Gray
    Write-Host ""
}

# Check if node_modules exists
if (-not (Test-Path node_modules)) {
    Write-Host "⚠ Dependencies not installed!" -ForegroundColor Yellow
    Write-Host "Installing dependencies..." -ForegroundColor Yellow
    cmd /c npm install
    Write-Host ""
}

Write-Host "Starting server..." -ForegroundColor Green
Write-Host "Server will run on: http://localhost:3000" -ForegroundColor Green
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Gray
Write-Host ""

# Start the server
cmd /c npm start


