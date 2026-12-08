# Nightly copy of Sidekick tasks and accounts onto D:.
$ErrorActionPreference = "Stop"
$project = "sidekick-team-25803"
$root = "D:\SidekickBackup"
$stamp = Get-Date -Format "yyyy-MM-dd"
$dir = Join-Path $root $stamp
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$log = Join-Path $root "backup.log"

function Write-Log($message) {
  $line = "{0} {1}" -f (Get-Date -Format "yyyy-MM-dd HH:mm:ss"), $message
  Add-Content -Path $log -Value $line -Encoding utf8
}

function Get-CloudToken {
  $gcloud = Get-Command gcloud -ErrorAction SilentlyContinue
  if (-not $gcloud) {
    $candidate = "$env:LOCALAPPDATA\Google\Cloud SDK\google-cloud-sdk\bin\gcloud.cmd"
    if (Test-Path $candidate) { $gcloud = $candidate } else { throw "gcloud is not installed." }
  } else {
    $gcloud = $gcloud.Source
  }
  $token = (& $gcloud auth print-access-token 2>$null)
  if (-not $token) { throw "gcloud is not signed in." }
  return ($token | Out-String).Trim()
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
  $path = Join-Path $dir "$name.json"
  $docs | ConvertTo-Json -Depth 30 | Set-Content -Path $path -Encoding utf8
  return $docs.Count
}

try {
  $token = Get-CloudToken
  $tasks = Export-FirestoreCollection "sidekick_tasks" $token
  $users = Export-FirestoreCollection "sidekick_users" $token
  Get-ChildItem $root -Directory | Where-Object {
    $_.Name -match '^\d{4}-\d{2}-\d{2}$' -and ([datetime]::ParseExact($_.Name, "yyyy-MM-dd", $null) -lt (Get-Date).Date.AddDays(-30))
  } | Remove-Item -Recurse -Force
  Write-Log "Saved $tasks tasks and $users accounts to $dir"
} catch {
  Write-Log $_.Exception.Message
  exit 1
}
