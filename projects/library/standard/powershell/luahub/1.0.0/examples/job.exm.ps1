<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   FUNCTION: Get-BackgroundSquare

   Demonstrates bounded waiting and owned-job cleanup; requires a host supporting Start-Job.

   PUBLIC:
   - Get-BackgroundSquare -Number <int>

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

<#
.SYNOPSIS
   Runs an isolated pure calculation using a child-process job.
.PARAMETER Number
   Integer input within the accepted range.
.OUTPUTS
   Calculated square.
.EXAMPLE
   Get-BackgroundSquare -Number 12
   Returns 144 after the owned background job completes.
.NOTES
   Throws for job creation failures, a timeout, unsuccessful completion or result retrieval failures.
   Cleanup failures are thrown when no earlier failure exists; otherwise a warning preserves the original error.
#>
function Get-BackgroundSquare
{

   [CmdletBinding()]
   param(
      [Parameter(Mandatory)]
      [ValidateRange(0, 10000)]
      [int] $Number
   )

   $job = Start-Job -ArgumentList $Number -ErrorAction Stop -ScriptBlock {

      param([int] $Value)

      $ErrorActionPreference = 'Stop'
      $Value * $Value

   }

   $failure = $null
   try
   {

      $null = Wait-Job -Job $job -Timeout 30 -ErrorAction Stop
      if ($job.State -ne 'Completed')
      {

         throw "Job did not complete successfully: $($job.State)."

      }

      Receive-Job -Job $job -ErrorAction Stop

   }
   catch
   {

      $failure = $_
      throw

   }
   finally
   {

      try
      {

         Remove-Job -Job $job -Force -ErrorAction Stop

      }
      catch
      {

         if ($null -eq $failure)
         {

            throw

         }

         Write-Warning 'Job cleanup also failed; inspect the owned job.'

      }

   }

}
