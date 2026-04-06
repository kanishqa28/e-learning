@echo off
echo Checking port 3000...

:: Check if Node.js is installed
node -v >nul 2>&1
if %errorlevel% neq 0 (
    echo Error: Node.js is not installed or not in your PATH.
    echo Please install Node.js from https://nodejs.org/
    pause
    exit /b
)

:: Robustly kill any process listening on port 3000
for /f "tokens=5" %%a in ('netstat -aon ^| findstr "LISTENING" ^| findstr ":3000"') do (
    echo Port 3000 is busy. Killing process %%a...
    taskkill /F /PID %%a >nul 2>&1
)

echo Starting server...
:: Start server in a new window (Visible for debugging)
start "E-Learning Server" cmd /c "node server.js || pause"

echo Waiting for server to initialize...
timeout /t 3 /nobreak >nul

echo Opening application in browser...
start http://localhost:3000

echo Done!
pause
