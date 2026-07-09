# Mandarin Master - Development Startup Script
# This script starts both backend and frontend servers in separate windows

Write-Host "Starting Mandarin Master Development Servers..." -ForegroundColor Cyan

# Resolve paths relative to this script so it always starts THIS project
$ProjectRoot = Split-Path -Parent $MyInvocation.MyCommand.Path
$BackendPath = Join-Path $ProjectRoot "backend"
$FrontendPath = Join-Path $ProjectRoot "frontend"
$FrontendPort = 3100

# Start Backend in new window
Write-Host "Starting Backend Server (Port 5000)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$BackendPath'; Write-Host 'Backend Server' -ForegroundColor Green; npm run dev"

# Wait a moment for backend to initialize
Start-Sleep -Seconds 3

# Start Frontend in new window
Write-Host "Starting Frontend Server (Port $FrontendPort)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$FrontendPath'; Write-Host 'Frontend Server' -ForegroundColor Blue; npm run dev"

# Wait for servers to start
Start-Sleep -Seconds 5

Write-Host ""
Write-Host "Servers starting in separate windows!" -ForegroundColor Green
Write-Host "Backend:  http://localhost:5000" -ForegroundColor Yellow
Write-Host "Frontend: http://localhost:$FrontendPort" -ForegroundColor Yellow
Write-Host ""
Write-Host "Opening browser in 3 seconds..." -ForegroundColor Cyan
Start-Sleep -Seconds 3

# Open browser
Start-Process "http://localhost:$FrontendPort"

Write-Host ""
Write-Host "All done! Close this window when servers are running." -ForegroundColor Green
