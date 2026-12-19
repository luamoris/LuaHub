<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-TextPreview

   Demonstrates named splatting and literal-path reading.

   PUBLIC:
   - Get-TextPreview -LiteralPath <string> [-First <int>]

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Reads a known text file using explicit options.
.PARAMETER LiteralPath
   Literal path to the text file.
.PARAMETER First
   Maximum returned line count.
.OUTPUTS
   System.String objects representing up to First lines from the file; an empty file returns no lines.
.EXAMPLE
   Get-TextPreview -LiteralPath '.\input.txt' -First 3
   Reads up to three lines from an existing UTF-8 text file.
.NOTES
   Throws for invalid parameter values, missing files and read failures.
#>
function Get-TextPreview
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateNotNullOrEmpty()]
      [string] $LiteralPath,

      [ValidateRange(1, 1000)]
      [int] $First = 10
   )

   $options = @{
      LiteralPath = $LiteralPath
      TotalCount = $First
      Encoding = 'UTF8'
      ErrorAction = 'Stop'
   }

   Get-Content @options

}
