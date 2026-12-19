<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-Entity

   <Adapt the function name and contract.>

   PUBLIC:
   - Get-Entity -Name <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   <Describe the command.>
.PARAMETER Name
   <Describe accepted names.>
.OUTPUTS
   <Define output type.>
.EXAMPLE
   Get-Entity -Name 'Example'
   <Describe the expected result after implementing the command.>
.NOTES
   <Document important validation and operation failures; the placeholder throws until implemented.>
#>
function Get-Entity
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateNotNullOrEmpty()]
      [string] $Name
   )

   throw 'Replace this placeholder with the authorized implementation.'

}
