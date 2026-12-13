@echo off
title M. Karthik Portfolio - Clean Install
echo Cleaning old Next.js build files and dependencies...
if exist node_modules rmdir /s /q node_modules
if exist .next rmdir /s /q .next
if exist package-lock.json del /f /q package-lock.json
call npm cache verify
if errorlevel 1 goto failed
call npm install
if errorlevel 1 goto failed
echo.
echo Installation complete. Start the website with: npm run dev
pause
exit /b 0
:failed
echo.
echo Installation failed. Check Node.js 20.9+ and your internet connection.
pause
exit /b 1
