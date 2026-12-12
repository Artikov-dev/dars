@echo off
chcp 65001 >nul
echo ==================================================
echo   TASK 19: MEDIATOR PATTERN (UNIVERSITY CHAT)
echo ==================================================
node --experimental-strip-types Main.ts
echo.
echo Brauzer versiyasi: index.html
start "" index.html
echo ==================================================
pause
