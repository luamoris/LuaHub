<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Set-ThemePreference

   Guards a caller-owned state change with ShouldProcess.

   PUBLIC:
   - Set-ThemePreference -Preference <dictionary> -Theme <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Updates an in-memory preference record.
.PARAMETER Preference
   Mutable dictionary owned by the caller.
.PARAMETER Theme
   Supported theme value.
.OUTPUTS
   None. The command modifies the caller-owned dictionary without success output.
.EXAMPLE
   Set-ThemePreference -Preference @{ Theme = 'Dark' } -Theme Light -WhatIf
   Previews the change without modifying the dictionary.
.NOTES
   Unsupported theme values fail validation. A read-only or incompatible dictionary can reject assignment.
   An already matching theme returns without mutation; a declined confirmation also leaves the record unchanged.
#>
function Set-ThemePreference
{

   [CmdletBinding(SupportsShouldProcess, ConfirmImpact = 'Medium')]
   param(
      [Parameter(Mandatory)]
      [System.Collections.IDictionary] $Preference,

      [Parameter(Mandatory)]
      [ValidateSet('Dark', 'Light')]
      [string] $Theme
   )

   if ($Preference['Theme'] -eq $Theme)
   {

      return

   }

   if ($PSCmdlet.ShouldProcess('Caller preference record', "Set theme to $Theme"))
   {

      $Preference['Theme'] = $Theme

   }

}
