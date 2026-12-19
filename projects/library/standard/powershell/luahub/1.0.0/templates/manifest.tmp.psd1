# Replace all placeholders; save as the actual module manifest.
@{
   RootModule = '<ModuleName>.psm1'
   ModuleVersion = '<Version>'
   Description = '<Module description>'
   PowerShellVersion = '5.1'
   FunctionsToExport = @('<PublicCommand>')
   CmdletsToExport = @()
   VariablesToExport = @()
   AliasesToExport = @()
}
