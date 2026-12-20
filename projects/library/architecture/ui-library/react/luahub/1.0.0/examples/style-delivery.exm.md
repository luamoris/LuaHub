# Style delivery

The starter chooses one extracted public stylesheet. A consumer imports `example-react-ui/styles.css` once; JavaScript exports are separately tree-shakeable, but unused selectors in a combined CSS file are not automatically eliminated.

For a library requiring independent CSS imports, define explicit package style subpaths and include the shared variables stylesheet where needed. Check exported paths after packaging and test the actual cascade in a separate consumer. CSS variables should use library-specific prefixes. A scoped selector can override only those variables, allowing multiple differently themed surfaces. A portal outside that scope needs an intentional way to inherit the chosen theme.
