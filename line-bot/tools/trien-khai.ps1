# Trien khai Yume LINE bot len Cloudflare Workers (giai doan B).
# Chay trong PowerShell tai thu muc line-bot:   powershell -ExecutionPolicy Bypass -File tools\trien-khai.ps1
# Giam doc tu: dang nhap Cloudflare (trinh duyet tu mo) va dan Channel secret / Channel access token khi duoc hoi.
# Script KHONG luu khoa vao tep nao. Chu trong tep nay khong dau de PowerShell 5.1 doc dung.
param([switch]$SkipInstall, [switch]$SkipSecrets)
$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")

$nodeCmd = Get-Command node -ErrorAction SilentlyContinue
if (-not $nodeCmd) {
  if (Test-Path "D:\Asahi-CI\tools\node24\node.exe") { $env:PATH = "D:\Asahi-CI\tools\node24;$env:PATH" }
  else { throw "Chua co Node.js. Cai Node 20+ (nodejs.org) roi chay lai." }
}

Write-Host "`n[1/6] Kiem tra gia khop menu-data.js va chay test..." -ForegroundColor Cyan
node tools/build-kb.mjs --check
if ($LASTEXITCODE -ne 0) { throw "kb-data.js lech menu-data.js -> chay: node tools/build-kb.mjs" }
node --test "test/*.test.js"
if ($LASTEXITCODE -ne 0) { throw "Co test loi -> dung lai, khong deploy." }

if (-not $SkipInstall) {
  Write-Host "`n[2/6] Cai thu vien (wrangler, Anthropic SDK)..." -ForegroundColor Cyan
  npm install --no-audit --no-fund
}

Write-Host "`n[3/6] Dang nhap Cloudflare: trinh duyet se mo, giam doc tu dang nhap va bam Allow." -ForegroundColor Cyan
npx wrangler login

Write-Host "`n[4/6] Deploy Worker (BOT_MODE=faq, AI tat)..." -ForegroundColor Cyan
npx wrangler deploy

if (-not $SkipSecrets) {
  Write-Host "`n[5/6] Dat khoa bi mat (chu go vao se KHONG hien len man hinh)." -ForegroundColor Cyan
  Write-Host "  - LINE_CHANNEL_SECRET: LINE Developers > kenh > Basic settings > Channel secret"
  npx wrangler secret put LINE_CHANNEL_SECRET
  Write-Host "  - LINE_CHANNEL_ACCESS_TOKEN: LINE Developers > Messaging API > Channel access token (long-lived) > Issue"
  npx wrangler secret put LINE_CHANNEL_ACCESS_TOKEN

  $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
  $b = New-Object byte[] 24; $rng.GetBytes($b)
  $admin = [Convert]::ToBase64String($b).Replace('+','-').Replace('/','_').TrimEnd('=')
  $b2 = New-Object byte[] 24; $rng.GetBytes($b2)
  $salt = [Convert]::ToBase64String($b2)
  $admin | npx wrangler secret put ADMIN_TOKEN
  $salt | npx wrangler secret put LOG_SALT
  Write-Host "`n  Mat khau trang /admin (ADMIN_TOKEN): $admin" -ForegroundColor Yellow
  Write-Host "  -> Luu vao trinh quan ly mat khau. KHONG gui qua chat, email hay ChatGPT." -ForegroundColor Yellow
}

Write-Host "`n[6/6] Xong. Viec tiep theo (xem docs\HUONG-DAN-GIAM-DOC.md, buoc B5):" -ForegroundColor Cyan
Write-Host "  - Webhook URL = dia chi workers.dev o tren + /webhook   (vd. https://yume-line-bot.<ten>.workers.dev/webhook)"
Write-Host "  - Trang quan ly = dia chi workers.dev + /admin"
Write-Host "  - Dan Webhook URL vao LINE Developers > Messaging API > Webhook settings > Verify > bat Use webhook."
