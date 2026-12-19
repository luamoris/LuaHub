<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: ConvertTo-Utf8Bytes

   Demonstrates explicit encoding and non-enumerated array output.

   PUBLIC:
   - ConvertTo-Utf8Bytes -Text <string>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Encodes text as UTF-8 bytes without a BOM.
.PARAMETER Text
   Text to encode; empty input is accepted.
.OUTPUTS
   System.Byte[] as a single pipeline object.
.EXAMPLE
   ConvertTo-Utf8Bytes -Text 'LuaHub'
   Returns one byte-array object containing the UTF-8 bytes.
.NOTES
   Null input is rejected. Invalid Unicode surrogate sequences cause encoding to fail.
#>
function ConvertTo-Utf8Bytes
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [AllowEmptyString()]
      [string] $Text
   )

   $encoding = [System.Text.UTF8Encoding]::new($false, $true)
   $bytes = $encoding.GetBytes($Text)

   return ,$bytes

}
