# For a computer without Git.
#   tools\sync.ps1 get  E:\some\empty-folder    download the newest main
#   tools\sync.ps1 pack E:\that\folder          check it, then make site.zip next to the folder
# Upload site.zip to the repository root; the "Unpack site.zip" workflow does the rest.
# Videos (dist/media/video) are left out of the zip (browser upload limit 10 MB):
# upload a new or changed video to that folder on GitHub directly.
param([Parameter(Mandatory)][ValidateSet('get','pack')]$Action,[Parameter(Mandatory)][string]$Folder)
$ErrorActionPreference='Stop'
$repo='boynezsker2011-cyber/byliveparty-web'
Add-Type -AssemblyName System.IO.Compression, System.IO.Compression.FileSystem
function Get-Head { (Invoke-RestMethod "https://api.github.com/repos/$repo/commits/main" -Headers @{'User-Agent'='curl'}).sha }
$Folder=[IO.Path]::GetFullPath($Folder).TrimEnd('\')
if($Action -eq 'get'){
  if((Test-Path $Folder) -and (Get-ChildItem $Folder -Force)){ throw "Folder is not empty: $Folder" }
  $sha=Get-Head; $tmp="$Folder.download"; $zip="$tmp.zip"
  if(Test-Path $tmp){ throw "Left over from an earlier run: $tmp" }
  $ProgressPreference='SilentlyContinue'
  Invoke-WebRequest "https://codeload.github.com/$repo/zip/$sha" -OutFile $zip -UseBasicParsing
  [IO.Compression.ZipFile]::ExtractToDirectory($zip,$tmp); Remove-Item $zip
  if(Test-Path $Folder){ Remove-Item $Folder }
  Move-Item (Get-ChildItem $tmp -Directory)[0].FullName $Folder; Remove-Item $tmp
  [IO.File]::WriteAllText("$Folder\BASE",$sha); "Downloaded $sha to $Folder"
} else {
  $base=[IO.File]::ReadAllText("$Folder\BASE").Trim()
  if((Get-Head) -ne $base){ throw 'GitHub has newer commits. Run get into a new folder and redo the edit there.' }
  node "$Folder\tools\check.cjs" --online; if($LASTEXITCODE){ throw 'Checks failed, nothing packed.' }
  $out=Join-Path (Split-Path $Folder) 'site.zip'; if(Test-Path $out){ Remove-Item $out }
  $z=[IO.Compression.ZipFile]::Open($out,'Create')
  try { Get-ChildItem $Folder -Recurse -File -Force | ForEach-Object {
    $n=$_.FullName.Substring($Folder.Length+1).Replace('\','/')
    if($n -notmatch '^(\.github|\.git|node_modules|\.openai|bio-project|dist/media/video)/|^site\.zip$|\.log$|(^|/)\.env'){ [void][IO.Compression.ZipFileExtensions]::CreateEntryFromFile($z,$_.FullName,$n) } } } finally { $z.Dispose() }
  "Made $out ($((Get-Item $out).Length) bytes) from $base"
}