param([switch]$CatchUp, [switch]$EmailOnly)

# Nightly Sidekick copy: local folder, Firestore history, and Google Drive.
$ErrorActionPreference = "Stop"
$project = "sidekick-team-25803"
$driveAccount = "deviprasana.mishra@pdcloudex.com"
$root = "D:\SidekickBackup"
$stamp = Get-Date -Format "yyyy-MM-dd"
$dir = Join-Path $root $stamp
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$log = Join-Path $root "backup.log"
$here = Split-Path -Parent $MyInvocation.MyCommand.Path

function Write-Log($message) {
  $line = "{0} {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $message
  Add-Content -Path $log -Value $line -Encoding utf8
}

function Get-Gcloud {
  $gcloud = Get-Command gcloud -ErrorAction SilentlyContinue
  if ($gcloud) { return $gcloud.Source }
  $candidate = "$env:LOCALAPPDATA\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
  if (Test-Path $candidate) { return $candidate }
  throw "gcloud is not installed."
}

function Get-AccountToken($account) {
  $gcloud = Get-Gcloud
  try {
    $previous = $ErrorActionPreference
    $ErrorActionPreference = "Continue"
    $token = & $gcloud auth print-access-token --account=$account 2>$null
    $code = $LASTEXITCODE
    $ErrorActionPreference = $previous
    if ($code -ne 0 -or -not $token) { return "" }
    return ($token | Out-String).Trim()
  } catch {
    return ""
  }
}

function Backup-FiledToday {
  if (-not (Test-Path $log)) { return $false }
  $day = [regex]::Escape((Get-Date -Format "yyyy-MM-dd"))
  return [bool](Select-String -Path $log -Pattern "^$day .*Filed in Google Drive\." -Quiet)
}

function Export-FirestoreCollection($name, $token) {
  $docs = @()
  $page = $null
  do {
    $uri = "https://firestore.googleapis.com/v1/projects/$project/databases/%28default%29/documents/${name}?pageSize=300"
    if ($page) { $uri += "&pageToken=$([uri]::EscapeDataString($page))" }
    $resp = Invoke-RestMethod -Headers @{
      Authorization = "Bearer $token"
      "X-Goog-User-Project" = $project
    } -Uri $uri
    if ($resp.documents) { $docs += @($resp.documents) }
    $page = $resp.nextPageToken
  } while ($page)
  if ($docs.Count -eq 0) { $json = "[]" }
  else { $json = $docs | ConvertTo-Json -Depth 30 -Compress }
  [System.IO.File]::WriteAllText((Join-Path $dir "$name.json"), $json)
  return $docs.Count
}

try {
  $firestoreToken = Get-AccountToken "deviprasan25803@gmail.com"
  if (-not $firestoreToken) { throw "gcloud is not signed in." }
  $node = (Get-Command node -ErrorAction SilentlyContinue).Source
  if (-not $node) {
    $candidate = "$env:ProgramFiles\nodejs\node.exe"
    if (Test-Path $candidate) { $node = $candidate } else { throw "node is not installed." }
  }
  if ($EmailOnly -or ($CatchUp -and (Backup-FiledToday))) {
    Export-FirestoreCollection "sidekick_users" $firestoreToken | Out-Null
    $env:SIDEKICK_FIRESTORE_TOKEN = $firestoreToken
    $env:SIDEKICK_EMAIL_ONLY = "1"
    $publish = & $node (Join-Path $here "backup-publish.cjs") $dir
    Remove-Item Env:SIDEKICK_FIRESTORE_TOKEN -ErrorAction SilentlyContinue
    Remove-Item Env:SIDEKICK_EMAIL_ONLY -ErrorAction SilentlyContinue
    if ($LASTEXITCODE -ne 0) { throw "Sign-in email check failed." }
    $result = $publish | ConvertFrom-Json
    if ($result.authError) { Write-Log $result.authError }
    elseif ([int]$result.authSynced -gt 0) { Write-Log "Updated $($result.authSynced) sign-in email(s)." }
    exit 0
  }
  $taskCount = Export-FirestoreCollection "sidekick_tasks" $firestoreToken
  $userCount = Export-FirestoreCollection "sidekick_users" $firestoreToken
  $env:SIDEKICK_FIRESTORE_TOKEN = $firestoreToken
  $env:SIDEKICK_DRIVE_TOKEN = Get-AccountToken $driveAccount
  Remove-Item Env:SIDEKICK_EMAIL_ONLY -ErrorAction SilentlyContinue
  $publish = & $node (Join-Path $here "backup-publish.cjs") $dir
  Remove-Item Env:SIDEKICK_FIRESTORE_TOKEN -ErrorAction SilentlyContinue
  Remove-Item Env:SIDEKICK_DRIVE_TOKEN -ErrorAction SilentlyContinue
  if ($LASTEXITCODE -ne 0) { throw "Backup publish failed." }
  $result = $publish | ConvertFrom-Json
  Get-ChildItem $root -Directory | Where-Object {
    $_.Name -match '^\d{4}-\d{2}-\d{2}$' -and ([datetime]::ParseExact($_.Name, "yyyy-MM-dd", $null) -lt (Get-Date).Date.AddDays(-30))
  } | Remove-Item -Recurse -Force
  $driveNote = if ($result.drive -eq "saved") { "Filed in Google Drive." } else { $result.driveError }
  $authNote = if ($result.authError) { " $($result.authError)" } elseif ([int]$result.authSynced -gt 0) { " Updated $($result.authSynced) sign-in email(s)." } else { "" }
  Write-Log "Saved $taskCount tasks and $userCount accounts to $dir. History updated. $driveNote$authNote"
  if ($result.drive -ne "saved") { exit 2 }
} catch {
  Remove-Item Env:SIDEKICK_FIRESTORE_TOKEN -ErrorAction SilentlyContinue
  Remove-Item Env:SIDEKICK_DRIVE_TOKEN -ErrorAction SilentlyContinue
  Remove-Item Env:SIDEKICK_EMAIL_ONLY -ErrorAction SilentlyContinue
  Write-Log $_.Exception.Message
  exit 1
}
