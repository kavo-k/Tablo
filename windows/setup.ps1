param(
 [Parameter(Mandatory=$true)][ValidatePattern('^[a-p]{32}$')][string]$ExtensionId,
 [ValidatePattern('^(Default|Profile [0-9]+)$')][string]$Profile='Default',
 [switch]$Uninstall
)
$ErrorActionPreference='Stop'
if ($ExtensionId -cnotmatch '^[a-p]{32}$') { throw 'Invalid extension ID' }
$key='HKCU:\Software\Google\Chrome\NativeMessagingHosts\local.tablo.theme'
$dir=Join-Path $env:LOCALAPPDATA "Tablo\$ExtensionId"
$file=Join-Path $dir 'host.json'
if ((Test-Path $key) -and (Get-Item $key).GetValue('') -ne $file) {
 throw 'A different Tablo host is registered. Remove that registration before installing.'
}
if ($Uninstall) {
 if (Test-Path $key) { Remove-Item -LiteralPath $key }
 foreach ($name in 'host.json','TabloTheme.cs','TabloTheme.exe') {
  $target=Join-Path $dir $name
  if (Test-Path -LiteralPath $target) { Remove-Item -LiteralPath $target }
 }
 return
}
$compiler=Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319\csc.exe'
if (!(Test-Path $compiler)) { throw '.NET Framework compiler not found' }
New-Item -ItemType Directory -Force -Path $dir | Out-Null
$src=Join-Path $dir 'TabloTheme.cs'
$exe=Join-Path $dir 'TabloTheme.exe'
$code=Get-Content (Join-Path $PSScriptRoot 'TabloTheme.cs') -Raw
$code.Replace('EXTENSION_ID',$ExtensionId).Replace('PROFILE_FOLDER',$Profile) | Set-Content $src -Encoding UTF8
& $compiler /nologo /target:exe /r:System.Web.Extensions.dll /r:System.Drawing.dll "/out:$exe" $src
if ($LASTEXITCODE) {throw 'Build failed'}
$manifest=@{name='local.tablo.theme';description='Tablo theme reader';path=$exe;type='stdio';allowed_origins=@("chrome-extension://$ExtensionId/")}
[IO.File]::WriteAllText($file,($manifest | ConvertTo-Json),[Text.UTF8Encoding]::new($false))
if (!(Test-Path $key)) {New-Item $key -Force | Out-Null}
Set-Item -Path $key -Value $file
