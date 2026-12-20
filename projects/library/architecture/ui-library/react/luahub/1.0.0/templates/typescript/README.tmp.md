# Example React UI

A minimal TypeScript React component library with plain CSS, a native button, and scoped theme overrides.

## Setup

Copy this starter into the new project; remove the `.tmp` marker from every filename, including nested files; rename `gitignore.tmp.txt` to `.gitignore` instead. Populate the empty package name, version and description and update consumer imports; choose license and compatibility ranges, and keep it `private` until publication is authorized. This is a starter, not a production-ready library or proven compatibility matrix.

Use a supported Node.js version compatible with the selected build tools (Node.js 22 is a suitable example for these illustrative ranges). Run:

```sh
npm install
npm test
npm run build
npm run pack:local
```

The `private` `src/build.ts` bundler entry collects the shared and component styles while `src/index.ts` defines the public exports. This keeps CSS side-effect imports out of emitted public declarations. When adding a styled component, register its stylesheet in the build entry as well as exporting the component. The Vite build extracts the CSS into `build/dist/styles.css`. TypeScript emits declarations alongside it. The npm package is ESM; React and its subpaths remain external. Dependency ranges are illustrative and must be verified for the real project.

## Consumer

```tsx
import { Button } from "example-react-ui";
import "example-react-ui/styles.css";

<Button>Save</Button>
```

The stylesheet is an explicit import, loaded once by the consumer. CSS variables are namespaced. Set `data-example-theme="dark"` on the intended parent or override the documented variables in a consumer stylesheet. No provider is needed. The button exposes normal native non-ref props and defaults to `type="button"`.

## Package verification

Create a separate consumer project, install the generated archive from `build/packages` and compatible React / React DOM (and matching @types/react and @types/react-dom for TypeScript consumers). Copy the files under `tests/package` into that consumer (rename the template markers). The ordinary `npm test` script selects `tests/integration` only and must not run this installed-package check before the package exists. Run the MJS file with `node --test consumer.test.mjs`, typecheck the TSX file with the consumer compiler/configuration, and render it through a compatible browser bundler to verify CSS and themes. Repeat across the actual React peer range. The sample SSR test alone does not establish hydration or RSC compatibility.

Storybook and Playwright can be added if needed; neither is required. Do not publish from this starter before selecting actual package identity, license and supporting evidence.

API contract: Button is stateless and supports native non-ref button props, children, className and the primary/secondary variant. It defaults to `type=button`; consumers can explicitly select submit or reset. Native disabled semantics suppress activation, and no DOM ref forwarding is promised. Caller callbacks remain owned by the caller. The template does not claim hydration or React Server Components support; verify those capabilities separately before advertising them.

The declared Node.js range is for the build/test toolchain. React 18.3 and 19 peer ranges are intended compatibility targets, not a passed matrix. The prepared files have not been compiled, tested, packed, installed, rendered in a browser or checked with a visual/accessibility runner by their inclusion here. Package verification, keyboard behavior, CSS/theme cascade and visual states remain separate authorized checks.
