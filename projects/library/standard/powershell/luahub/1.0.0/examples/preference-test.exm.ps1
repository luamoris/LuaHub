<#

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

   TEST: Set-ThemePreference

   Verifies mutation, preview and invalid parameter behavior.

   PUBLIC:
   - Pester 5 test definitions

:::::::::: :::::::::: :::::::::: :::::::::: :::::::::: :::::::::: ::::::::::

#>

# Requires Pester 5; rename to Preference.Tests.ps1 for discovery.
BeforeAll {

   . (Join-Path $PSScriptRoot 'should-process.exm.ps1')

}

Describe 'Set-ThemePreference' {

   It 'updates the caller-owned theme' {

      $preference = @{ Theme = 'Dark' }
      Set-ThemePreference -Preference $preference -Theme Light
      $preference.Theme | Should -Be 'Light'

   }

   It 'preserves the theme in preview mode' {

      $preference = @{ Theme = 'Dark' }
      Set-ThemePreference -Preference $preference -Theme Light -WhatIf
      $preference.Theme | Should -Be 'Dark'

   }

   It 'rejects unsupported themes without mutation' {

      $preference = @{ Theme = 'Dark' }

      { Set-ThemePreference -Preference $preference -Theme Blue } |
         Should -Throw

      $preference.Theme | Should -Be 'Dark'

   }

}
