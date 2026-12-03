# Tao mat khau trang /admin cua bot (secret ADMIN_TOKEN tren Cloudflare) va in ra MOT LAN.
# Chay: powershell -ExecutionPolicy Bypass -File tools\tao-mat-khau-admin.ps1
$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $env:PATH = "D:\Asahi-CI\tools\node24;$env:PATH" }
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$b = New-Object byte[] 24; $rng.GetBytes($b)
$admin = [Convert]::ToBase64String($b).Replace('+','-').Replace('/','_').TrimEnd('=')
$admin | npx wrangler secret put ADMIN_TOKEN
Write-Host ""
Write-Host "  Trang quan ly: https://yume-line-bot.<ten>.workers.dev/admin (dia chi that: Cloudflare > Workers & Pages > yume-line-bot)" -ForegroundColor Yellow
Write-Host "  Mat khau (chi hien mot lan): $admin" -ForegroundColor Yellow
Write-Host "  -> Luu vao trinh quan ly mat khau / ghi chu rieng. KHONG gui qua chat, email hay ChatGPT." -ForegroundColor Yellow
Write-Host "  Luu xong thi dong cua so nay." -ForegroundColor Green
