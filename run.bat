@echo off
echo ===================================================
echo     Starting Renaicon Application...
echo ===================================================

echo.
echo 1. Starting Backend Server (Port 8001)...
start "Renaicon Backend" cmd /k "cd backend && python manage.py runserver 8001"

echo.
echo 2. Starting Frontend Server (Port 8000)...
start "Renaicon Frontend" cmd /k "python -m http.server 8000"

echo.
echo ===================================================
echo    Application is running!
echo ===================================================
echo.
echo Frontend: http://localhost:8000
echo Backend:  http://localhost:8001
echo Admin:    http://localhost:8001/admin
echo.
echo Keep the two new terminal windows open.
echo Press any key to exit this launcher...
pause >nul
