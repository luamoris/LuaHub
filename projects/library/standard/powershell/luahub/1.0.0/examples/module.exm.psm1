<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: ProjectLabel

   Exposes an explicitly declared command.

   PUBLIC:
   - Get-ProjectLabel -Name <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

Set-StrictMode -Version 2.0

<#
.SYNOPSIS
   Formats a label without changing external state.
.PARAMETER Name
   Display name.
.OUTPUTS
   System.String.
.EXAMPLE
   Get-ProjectLabel -Name ' LuaHub '
   Returns 'LuaHub' after importing the module.
.NOTES
   Null or empty names fail parameter validation; whitespace-only names produce an empty string.
#>
function Get-ProjectLabel
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateNotNullOrEmpty()]
      [string] $Name
   )

   return $Name.Trim()

}

# ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::

Export-ModuleMember -Function 'Get-ProjectLabel'
