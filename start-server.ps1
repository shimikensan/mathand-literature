# Máy chủ web cục bộ nhẹ cho ứng dụng Bé Vui Học Lớp 1 (Không cần cài Node.js hay Python)
param(
  [int]$Port = 8085
)

$Root = Split-Path -Parent $MyInvocation.MyCommand.Path
$Listener = [System.Net.Sockets.TcpListener]::new([System.Net.IPAddress]::Loopback, $Port)
$Listener.Start()

Write-Host "======================================================" -ForegroundColor Cyan
Write-Host " Be Vui Hoc Lop 1 dang chay tai: http://localhost:$Port" -ForegroundColor Green
Write-Host " Nhan Ctrl+C de dung may chu." -ForegroundColor Yellow
Write-Host "======================================================" -ForegroundColor Cyan

$MimeTypes = @{
  ".html" = "text/html; charset=utf-8"
  ".css"  = "text/css; charset=utf-8"
  ".js"   = "application/javascript; charset=utf-8"
  ".json" = "application/json; charset=utf-8"
  ".svg"  = "image/svg+xml"
  ".png"  = "image/png"
  ".ico"  = "image/x-icon"
}

try {
  while ($true) {
    $Client = $Listener.AcceptTcpClient()
    try {
      $Stream = $Client.GetStream()
      $Reader = New-Object System.IO.StreamReader($Stream, [System.Text.Encoding]::ASCII, $false, 1024, $true)
      $RequestLine = $Reader.ReadLine()
      while ($true) {
        $HeaderLine = $Reader.ReadLine()
        if ([string]::IsNullOrEmpty($HeaderLine)) { break }
      }

      if ($RequestLine -match "^GET\s+([^\s]+)\s+HTTP") {
        $RawPath = [System.Uri]::UnescapeDataString(($Matches[1] -split '\?')[0])
        if ($RawPath -eq "/") { $RawPath = "/index.html" }
        $SafeRel = $RawPath.TrimStart('/').Replace('/', '\')
        $FullPath = [System.IO.Path]::GetFullPath((Join-Path $Root $SafeRel))

        if ($FullPath.StartsWith($Root) -and (Test-Path $FullPath -PathType Leaf)) {
          $Bytes = [System.IO.File]::ReadAllBytes($FullPath)
          $Ext = [System.IO.Path]::GetExtension($FullPath).ToLower()
          $Mime = if ($MimeTypes.ContainsKey($Ext)) { $MimeTypes[$Ext] } else { "application/octet-stream" }
          $Header = "HTTP/1.1 200 OK`r`nContent-Type: $Mime`r`nContent-Length: $($Bytes.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($Bytes, 0, $Bytes.Length)
        } else {
          $NotFound = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
          $Header = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($NotFound.Length)`r`nConnection: close`r`n`r`n"
          $HeaderBytes = [System.Text.Encoding]::ASCII.GetBytes($Header)
          $Stream.Write($HeaderBytes, 0, $HeaderBytes.Length)
          $Stream.Write($NotFound, 0, $NotFound.Length)
        }
      }
      $Stream.Flush()
    } catch {
    } finally {
      $Client.Close()
    }
  }
} finally {
  $Listener.Stop()
}
