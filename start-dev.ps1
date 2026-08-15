$ErrorActionPreference = 'Stop'
Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass

if (Get-Command docker -ErrorAction SilentlyContinue) {
  Write-Host 'Starting MongoDB with Docker...'
  docker compose up -d mongo
} else {
  Write-Warning 'Docker was not found on PATH. Install Docker Desktop or start MongoDB manually.'
}

Write-Host 'Starting backend...'
Start-Process powershell -ArgumentList '-NoExit', '-Command', 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; cd "D:\Movie Recommendation System"; npm run dev'

Write-Host 'Starting frontend...'
Start-Process powershell -ArgumentList '-NoExit', '-Command', 'Set-ExecutionPolicy -Scope Process -ExecutionPolicy Bypass; cd "D:\Movie Recommendation System\web"; npm install; npm run start'

Write-Host 'Started backend and frontend.'
Write-Host 'Open http://localhost:3000 for frontend and http://localhost:4000 for backend.'
