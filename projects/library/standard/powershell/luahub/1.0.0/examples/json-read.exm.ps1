<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-LabelConfiguration

   Demonstrates semantic validation for trusted JSON, not duplicate-key detection or an untrusted JSON validator.

   PUBLIC:
   - Get-LabelConfiguration -LiteralPath <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Reads a trusted local UTF-8 JSON label configuration.
.PARAMETER LiteralPath
   Existing JSON file with a nonempty string Name property.
.OUTPUTS
   PSCustomObject.
.EXAMPLE
   Get-LabelConfiguration -LiteralPath '.\label.json'
   Reads an existing trusted UTF-8 JSON object such as {"Name":"LuaHub"}.
.NOTES
   Throws for read or JSON parsing failures and for a missing, blank or non-string Name property.
   This example does not validate untrusted JSON or detect duplicate keys.
#>
function Get-LabelConfiguration
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateNotNullOrEmpty()]
      [string] $LiteralPath
   )

   $raw = Get-Content -LiteralPath $LiteralPath -Raw -Encoding UTF8 -ErrorAction Stop
   $record = ConvertFrom-Json -InputObject $raw -ErrorAction Stop

   if ($record -isnot [pscustomobject] -or
       $null -eq $record.PSObject.Properties['Name'] -or
       $record.Name -isnot [string] -or
       [string]::IsNullOrWhiteSpace($record.Name))
   {

      throw 'Expected a nonempty string Name property.'

   }

   return $record

}
