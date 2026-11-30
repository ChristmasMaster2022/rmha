param(
  [string]$BackupDir = "./backups",
  [string]$StorageDir = "./storage"
)

$ErrorActionPreference = "Stop"
$timestamp = Get-Date -Format "yyyyMMdd_HHmmss"
New-Item -ItemType Directory -Force -Path $BackupDir | Out-Null

if ($env:DATABASE_URL) {
  Write-Host "Creating PostgreSQL dump using DATABASE_URL..."
  $outFile = Join-Path $BackupDir "rmha_db_$timestamp.sql"
  pg_dump $env:DATABASE_URL > $outFile
} else {
  $running = docker ps --format "{{.Names}}" 2>$null | Where-Object { $_ -eq "rmha-postgres" }
  if ($running) {
    Write-Host "Creating PostgreSQL dump from rmha-postgres..."
    $outFile = Join-Path $BackupDir "rmha_db_$timestamp.sql"
    docker exec rmha-postgres pg_dump -U postgres rmha > $outFile
  } else {
    Write-Warning "DATABASE_URL is not set and rmha-postgres is not running. Skipping DB dump."
  }
}

if (Test-Path $StorageDir) {
  Write-Host "Archiving local storage..."
  $zipPath = Join-Path $BackupDir "rmha_storage_$timestamp.zip"
  Compress-Archive -Path (Join-Path $StorageDir "*") -DestinationPath $zipPath -Force
}

Write-Host "Backup completed in $BackupDir"
