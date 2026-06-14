@echo off
echo Starting VectorShift Application...

:: Start Backend in a new window
start "VectorShift Backend" cmd /k "cd /d %~dp0\backend && (if exist ..\.venv\Scripts\activate call ..\.venv\Scripts\activate) && (if exist .venv\Scripts\activate call .venv\Scripts\activate) && python -m pip install fastapi uvicorn networkx pydantic && python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000"

:: Start Frontend in a new window
start "VectorShift Frontend" cmd /k "cd /d %~dp0\frontend && call npm install && npm start"

echo Both frontend and backend are starting in separate windows! You can close this window.