# Rename module.exm.psm1 and this manifest to ProjectLabel.psm1/.psd1.
@{
   RootModule = 'ProjectLabel.psm1'
   ModuleVersion = '1.0.0'
   Description = 'Read-only project label helpers.'
   PowerShellVersion = '5.1'
   FunctionsToExport = @('Get-ProjectLabel')
   CmdletsToExport = @()
   VariablesToExport = @()
   AliasesToExport = @()
}
