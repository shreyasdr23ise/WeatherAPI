Param([int]$Port=8000)
Push-Location $PSScriptRoot
if (Get-Command npx -ErrorAction SilentlyContinue) {
  npx http-server -p $Port
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
  python -m http.server $Port
} else {
  Write-Error "Neither npx nor python found. Install Node.js or Python to run the server."
}
Pop-Location
