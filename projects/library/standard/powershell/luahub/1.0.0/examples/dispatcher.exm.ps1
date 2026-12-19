<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   SCRIPT: Diagnostic Dispatcher

   Selects a named operation and defines a process exit contract.

   PUBLIC:
   - -Mode Environment | Location

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Dispatches independent read-only diagnostic operations.
.PARAMETER Mode
   Selected diagnostic operation.
.OUTPUTS
   PSCustomObject with Edition and Version in Environment mode, or Root in Location mode.
.EXAMPLE
   .\dispatcher.exm.ps1 -Mode Environment
   Returns the current PowerShell edition and version.
.NOTES
   Unsupported modes fail parameter validation. Operation failures are written to the error stream.
   Exit code 0 indicates success; a caught operation failure returns exit code 1.
#>
#Requires -Version 5.1

[CmdletBinding(PositionalBinding = $false)]
param(
   [Parameter(Mandatory)]
   [ValidateSet('Environment', 'Location')]
   [string] $Mode
)

Set-StrictMode -Version 2.0
$ErrorActionPreference = 'Stop'

try
{

   switch ($Mode)
   {

      'Environment'
      {

         [pscustomobject] @{
            Edition = $PSVersionTable.PSEdition
            Version = $PSVersionTable.PSVersion.ToString()
         }

      }
      'Location'
      {

         [pscustomobject] @{ Root = $PSScriptRoot }

      }

   }

}
catch
{

   Write-Error -ErrorRecord $_ -ErrorAction Continue
   exit 1

}

exit 0
