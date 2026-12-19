<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-FileSummary

   Produces file metadata without incidental output.

   PUBLIC:
   - Get-FileSummary -LiteralPath <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Converts file paths into structured metadata.
.PARAMETER LiteralPath
   Existing file path; accepts pipeline input.
.OUTPUTS
   PSCustomObject with Name and Length.
.EXAMPLE
   @('a.txt', 'b.txt') | Get-FileSummary
   Returns one metadata record per existing file.
.NOTES
   Throws for missing paths, non-file items and metadata access failures.
#>
function Get-FileSummary
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory, ValueFromPipeline)]
      [ValidateNotNullOrEmpty()]
      [string] $LiteralPath
   )

   process
   {

      $item = Get-Item -LiteralPath $LiteralPath -ErrorAction Stop
      if ($item -isnot [System.IO.FileInfo])
      {

         throw 'Expected a filesystem file.'

      }

      [pscustomobject] @{
         Name = $item.Name
         Length = $item.Length
      }

   }

}
