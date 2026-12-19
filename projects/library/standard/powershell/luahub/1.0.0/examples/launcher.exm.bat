@echo off
setlocal
powershell.exe -NoProfile -File "%~dp0dispatcher.exm.ps1" -Mode Environment
exit /b %ERRORLEVEL%
