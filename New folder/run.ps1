# Run this script after installing Node.js from https://nodejs.org
Set-Location $PSScriptRoot

Write-Host "Installing dependencies..." -ForegroundColor Cyan
npm install
if ($LASTEXITCODE -ne 0) {
    Write-Host "npm install failed. Is Node.js installed? Get it from https://nodejs.org" -ForegroundColor Red
    exit 1
}

Write-Host "`nStarting dev server..." -ForegroundColor Green
npm run dev
