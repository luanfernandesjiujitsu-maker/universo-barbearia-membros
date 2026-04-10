@echo off
color 0e
echo ========================================================
echo   CONFIGURANDO ACESSO AO CELULAR (BARBEARIA)
echo ========================================================
echo.
echo [1/3] Fechando outros servidores na porta 3000...
for /f "tokens=5" %%a in ('netstat -aon ^| findStr "LISTENING" ^| findStr ":3000"') do taskkill /f /pid %%a 2>nul

echo [2/3] Descobrindo seu IP local...
set "IP_ADDR=Indisponivel"
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4"') do (
    set "IP_ADDR=%%a"
    goto :found
)
:found
set "IP_ADDR=%IP_ADDR: =%"
echo Seu endereco IP e: %IP_ADDR%

echo.
echo [3/3] Iniciando o Servidor da Barbearia...
echo.
echo ========================================================
echo   INSTRUCOES PARA O CELULAR:
echo   1. Conecte o celular na MESMA REDE WI-FI do PC.
echo   2. No navegador do celular, digite:
echo.
echo   http://%IP_ADDR%:3000
echo.
echo ========================================================
echo.
node server.js
