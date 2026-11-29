@echo off
setlocal
cd /d "%~dp0"
if not exist "%~dp0Cartolina_Casardi_PC_e_Telefono.html" goto missing
start "" "%~dp0Cartolina_Casardi_PC_e_Telefono.html"
exit /b
:missing
echo Estrai tutto lo ZIP in una cartella. Il file HTML completo deve essere accanto a questo avvio.
pause
exit /b 1
