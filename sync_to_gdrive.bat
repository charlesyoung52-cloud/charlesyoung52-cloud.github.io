@echo off
setlocal
set "SRC=D:\Platforms Online Course"
set "DST=G:\My Drive\Antigravity Projects\Platforms Online Course"

if not exist "%SRC%" (
    echo [ERROR] Source folder not found: "%SRC%"
    exit /b 1
)

if not exist "G:\My Drive\Antigravity Projects" (
    echo [WARN] Google Drive path not available: "G:\My Drive\Antigravity Projects"
    exit /b 0
)

robocopy "%SRC%" "%DST%" /MIR /COPY:DAT /R:2 /W:2 /NP /NFL /NDL
set "RC=%ERRORLEVEL%"
if %RC% LSS 8 (
    echo [OK] Synced ALL files "%SRC%" -^> "%DST%"
    exit /b 0
) else (
    echo [ERROR] Robocopy failed with exit code %RC%
    exit /b %RC%
)
