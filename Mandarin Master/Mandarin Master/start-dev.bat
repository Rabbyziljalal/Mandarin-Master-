@echo off
echo Starting Mandarin Master Servers...
echo.

set "PROJECT_ROOT=%~dp0"
set "BACKEND_PATH=%PROJECT_ROOT%backend"
set "FRONTEND_PATH=%PROJECT_ROOT%frontend"
set "FRONTEND_PORT=3100"

REM Start Backend
echo Starting Backend on Port 5000...
start "Backend Server" cmd /k "cd /d "%BACKEND_PATH%" && npm run dev"

REM Wait 3 seconds
timeout /t 3 /nobreak > nul

REM Start Frontend
echo Starting Frontend on Port %FRONTEND_PORT%...
start "Frontend Server" cmd /k "cd /d "%FRONTEND_PATH%" && npm run dev"

REM Wait 5 seconds
timeout /t 5 /nobreak > nul

REM Open browser
echo.
echo Opening browser...
start http://localhost:%FRONTEND_PORT%

echo.
echo Servers are starting in separate windows!
echo Backend:  http://localhost:5000
echo Frontend: http://localhost:%FRONTEND_PORT%
echo.
pause
