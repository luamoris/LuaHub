<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   MODULE: <ModuleName>

   <Define module responsibility.>

   PUBLIC:
   - Get-Entity

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

Set-StrictMode -Version 2.0

<#
.SYNOPSIS
   <Describe the public operation.>
.OUTPUTS
   <Define output types or state that no success output is returned.>
.EXAMPLE
   Get-Entity
   <Describe the expected result after importing the implemented module.>
.NOTES
   <Document important failures; the placeholder throws until implemented.>
#>
function Get-Entity
{

   [CmdletBinding()]
   param()

   throw 'Replace this placeholder with the authorized implementation.'

}

# ::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::

Export-ModuleMember -Function 'Get-Entity'
