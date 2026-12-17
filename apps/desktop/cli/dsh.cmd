@echo off
setlocal DisableDelayedExpansion
set "ELECTRON_RUN_AS_NODE=1"
set "AQH_APP=%~dp0..\..\..\app"
if exist "%~dp0..\..\..\app.asar" set "AQH_APP=%~dp0..\..\..\app.asar"
"%~dp0..\..\..\..\aoqiHarness.exe" --expose-internals "%AQH_APP%\dsh\node_modules\@deepseek-ai\dsh-desktop-host\lib\cli.js" %*
exit /b %errorlevel%
