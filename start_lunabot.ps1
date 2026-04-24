# LunaBot Startup Script

# 1. Start Backend
Write-Host "Starting LunaBot Backend (FastAPI)..." -ForegroundColor Blue
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd backend; python -m uvicorn main:app --reload --port 8000"

# 2. Start Frontend
Write-Host "Starting LunaBot Dashboard (Next.js)..." -ForegroundColor Green
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd frontend; npm run dev"

Write-Host "------------------------------------------------"
Write-Host "LunaBot System Initializing..."
Write-Host "Mission Control: http://localhost:3000"
Write-Host "Backend API: http://localhost:8000"
Write-Host "------------------------------------------------"
