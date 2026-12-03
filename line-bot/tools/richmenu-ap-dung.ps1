# Tao 4 rich menu theo ngon ngu (ja/vi/en/tl) tren LINE. Giam doc tu dan Channel access token (khong hien, khong luu).
# Chay: powershell -ExecutionPolicy Bypass -File tools\richmenu-ap-dung.ps1
$ErrorActionPreference = "Stop"
Set-Location (Join-Path $PSScriptRoot "..")
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { $env:PATH = "D:\Asahi-CI\tools\node24;$env:PATH" }
Write-Host "Dan Channel access token (LINE Developers > kenh YumeBeautySpa&Nail > Messaging API > cuoi trang > bieu tuong copy)." -ForegroundColor Cyan
Write-Host "Bam chuot phai de dan, roi Enter (chu se khong hien)." -ForegroundColor Cyan
$sec = Read-Host -AsSecureString "Token"
$ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec)
$env:LINE_CHANNEL_ACCESS_TOKEN = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr)
[Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr)
try {
  node tools/richmenu.mjs --apply | Tee-Object -FilePath richmenu\ket-qua-ap-dung.txt
} finally {
  Remove-Item Env:LINE_CHANNEL_ACCESS_TOKEN -ErrorAction SilentlyContinue
}
Write-Host "XONG. Bao lai Claude: 'richmenu xong'." -ForegroundColor Green
