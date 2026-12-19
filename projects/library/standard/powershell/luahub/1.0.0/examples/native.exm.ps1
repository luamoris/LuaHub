<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Invoke-VersionProbe

   Illustrates exit-code handling for a trusted executable supplied by its canonical full path.

   PUBLIC:
   - Invoke-VersionProbe -Executable <string> [-VersionArgument <string>]

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Invokes an explicitly selected native version probe.
.PARAMETER Executable
   Full trusted executable path.
.PARAMETER VersionArgument
   Documented version switch.
.OUTPUTS
   Captured native success output.
.EXAMPLE
   Invoke-VersionProbe -Executable 'C:\TrustedTools\git.exe' -VersionArgument '--version'
   Uses an existing, independently trusted installation at its canonical full path.
.NOTES
   Throws for an unavailable or noncanonical executable path, invocation failures or a nonzero exit code.
   The caller must establish executable trust before invocation.
#>
function Invoke-VersionProbe
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateNotNullOrEmpty()]
      [string] $Executable,

      [ValidateSet('--version', '-version')]
      [string] $VersionArgument = '--version'
   )

   $item = Get-Item -LiteralPath $Executable -ErrorAction Stop
   if ($item -isnot [System.IO.FileInfo] -or
       $Executable -cne $item.FullName)
   {

      throw 'Expected an absolute trusted executable path.'

   }

   $arguments = @($VersionArgument)
   # Local preference permits this function to interpret the tool's exit code.
   $PSNativeCommandUseErrorActionPreference = $false
   $ErrorActionPreference = 'Stop'

   $output = & $item.FullName @arguments
   $exitCode = $LASTEXITCODE
   if ($exitCode -ne 0)
   {

      throw "Version probe failed with exit code $exitCode."

   }

   return $output

}
