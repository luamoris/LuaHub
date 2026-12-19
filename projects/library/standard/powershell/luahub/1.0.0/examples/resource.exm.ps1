<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-ContentDigest

   Demonstrates nested resource ownership and guaranteed disposal.

   PUBLIC:
   - Get-ContentDigest -LiteralPath <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Calculates SHA-256 for an existing file.
.PARAMETER LiteralPath
   Existing filesystem file.
.OUTPUTS
   Lowercase SHA-256 digest.
.EXAMPLE
   Get-ContentDigest -LiteralPath '.\input.txt'
   Returns the lowercase SHA-256 digest of an existing file.
.NOTES
   Throws for missing or non-file paths, file access failures and hashing failures.
   Owned stream and algorithm resources are disposed when their enclosing operation exits.
#>
function Get-ContentDigest
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateNotNullOrEmpty()]
      [string] $LiteralPath
   )

   $item = Get-Item -LiteralPath $LiteralPath -ErrorAction Stop
   if ($item -isnot [System.IO.FileInfo])
   {

      throw 'Expected a filesystem file.'

   }

   $stream = [System.IO.File]::OpenRead($item.FullName)
   try
   {

      $algorithm = [System.Security.Cryptography.SHA256]::Create()
      try
      {

         $bytes = $algorithm.ComputeHash($stream)
         return ([BitConverter]::ToString($bytes)).Replace('-', '').ToLowerInvariant()

      }
      finally
      {

         $algorithm.Dispose()

      }

   }
   finally
   {

      $stream.Dispose()

   }

}
