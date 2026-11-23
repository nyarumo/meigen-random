$ErrorActionPreference = "Stop"
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 8765
$url = "http://127.0.0.1:$port/"

try {
  $probe = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 1
  if ($probe.StatusCode -eq 200) { exit 0 }
} catch {}

$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add($url)
$listener.Start()

while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $req = $ctx.Request
  $res = $ctx.Response
  $path = [Uri]::UnescapeDataString($req.Url.LocalPath)
  if ($path -eq "/") { $path = "/index.html" }
  $rel = $path.TrimStart("/").Replace("/", "\")
  $file = Join-Path $root $rel
  if (-not (Test-Path -LiteralPath $file) -or (Get-Item -LiteralPath $file).PSIsContainer) {
    $res.StatusCode = 404
    $bytes = [Text.Encoding]::UTF8.GetBytes("404")
    $res.OutputStream.Write($bytes, 0, $bytes.Length)
    $res.Close()
    continue
  }
  $ext = [IO.Path]::GetExtension($file).ToLowerInvariant()
  $ctype = switch ($ext) {
    ".html" { "text/html; charset=utf-8" }
    ".js" { "application/javascript; charset=utf-8" }
    ".css" { "text/css; charset=utf-8" }
    ".png" { "image/png" }
    ".webmanifest" { "application/manifest+json" }
    ".json" { "application/json" }
    ".svg" { "image/svg+xml" }
    ".ico" { "image/x-icon" }
    default { "application/octet-stream" }
  }
  $bytes = [IO.File]::ReadAllBytes($file)
  $res.ContentType = $ctype
  $res.ContentLength64 = $bytes.Length
  $res.OutputStream.Write($bytes, 0, $bytes.Length)
  $res.Close()
}
