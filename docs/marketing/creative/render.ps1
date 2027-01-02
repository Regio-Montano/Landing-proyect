param([switch]$Videos)
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing
Add-Type -Path (Join-Path $PSScriptRoot 'Studio.cs') -ReferencedAssemblies System.Drawing
[Studio]::Run($PSScriptRoot, [bool]$Videos)
if (!$Videos) { [Studio]::Thumbnails($PSScriptRoot) }
