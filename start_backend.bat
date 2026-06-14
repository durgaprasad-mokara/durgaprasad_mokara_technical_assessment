@echo off
echo Starting VectorShift FastAPI Backend...
cd /d "%~dp0\backend"
if exist ..\.venv\Scripts\activate call ..\.venv\Scripts\activate
if exist .venv\Scripts\activate call .venv\Scripts\activate
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload --host 127.0.0.1 --port 8000
pause