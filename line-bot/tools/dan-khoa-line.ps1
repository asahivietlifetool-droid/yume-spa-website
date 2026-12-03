# Dan 2 khoa LINE vao bot (Cloudflare) va tao mat khau trang /admin.
# Chay: powershell -ExecutionPolicy Bypass -File tools\dan-khoa-line.ps1
# Khoa dan vao KHONG hien len man hinh va KHONG luu vao tep nao.
$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $env:PATH = "D:\Asahi-CI\tools\node24;$env:PATH" }

Write-Host "`n[1/3] Channel secret" -ForegroundColor Cyan
Write-Host "  Mo: LINE Official Account Manager > Settings > Messaging API > Channel secret > bam nut Copy"
Write-Host "  Roi bam chuot phai vao cua so nay de dan, Enter."
npx wrangler secret put LINE_CHANNEL_SECRET

Write-Host "`n[2/3] Channel access token (long-lived)" -ForegroundColor Cyan
Write-Host "  Mo: LINE Developers > kenh YumeBeautySpa&Nail > Messaging API > cuoi trang 'Channel access token' > bam bieu tuong copy"
Write-Host "  Roi bam chuot phai vao cua so nay de dan, Enter."
npx wrangler secret put LINE_CHANNEL_ACCESS_TOKEN

Write-Host "`n[3/3] Tao mat khau trang /admin" -ForegroundColor Cyan
$rng = [Security.Cryptography.RandomNumberGenerator]::Create()
$b = New-Object byte[] 24; $rng.GetBytes($b)
$admin = [Convert]::ToBase64String($b).Replace('+','-').Replace('/','_').TrimEnd('=')
$admin | npx wrangler secret put ADMIN_TOKEN
Write-Host "`n  Mat khau trang https://yume-line-bot.<ten>.workers.dev/admin (dia chi that: Cloudflare > Workers & Pages > yume-line-bot) :" -ForegroundColor Yellow
Write-Host "  $admin" -ForegroundColor Yellow
Write-Host "  -> Luu vao trinh quan ly mat khau. KHONG gui qua chat, email hay ChatGPT." -ForegroundColor Yellow
Write-Host "`nXONG. Bao lai Claude: 'da dan khoa xong'." -ForegroundColor Green
