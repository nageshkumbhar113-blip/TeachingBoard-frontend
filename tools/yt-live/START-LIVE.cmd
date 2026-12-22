@echo off
title NKs Live server
cd /d "%~dp0"
rem keeps the tool running: if it ever stops, it starts again after 10 seconds; what it says goes to live-log.txt
:loop
echo ==== %date% %time% start >> live-log.txt
node server.cjs >> live-log.txt 2>&1
echo ==== %date% %time% stopped (code %errorlevel%) >> live-log.txt
timeout /t 10 /nobreak >nul
goto loop
