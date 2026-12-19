<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-DisplayIdentifier

   Demonstrates exclusive parameter sets.

   PUBLIC:
   - Get-DisplayIdentifier -Name <string> or -Id <int>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Selects a display identifier by name or integer ID.
.PARAMETER Name
   Nonempty name.
.PARAMETER Id
   Positive integer identifier.
.OUTPUTS
   PSCustomObject with Kind and Value.
.EXAMPLE
   Get-DisplayIdentifier -Name 'LuaHub'
   Returns a record with Kind 'Name' and Value 'LuaHub'.
.EXAMPLE
   Get-DisplayIdentifier -Id 7
   Returns a record with Kind 'Id' and Value 7.
.NOTES
   Parameter binding rejects combined parameter sets, empty names and IDs outside the declared range.
#>
function Get-DisplayIdentifier
{

   [CmdletBinding(DefaultParameterSetName = 'ByName', PositionalBinding = $false)]
   param(
      [Parameter(Mandatory, ParameterSetName = 'ByName')]
      [ValidateNotNullOrEmpty()]
      [string] $Name,

      [Parameter(Mandatory, ParameterSetName = 'ById')]
      [ValidateRange(1, 2147483647)]
      [int] $Id
   )

   if ($PSCmdlet.ParameterSetName -eq 'ById')
   {

      return [pscustomobject] @{ Kind = 'Id'; Value = $Id }

   }

   return [pscustomobject] @{ Kind = 'Name'; Value = $Name }

}
