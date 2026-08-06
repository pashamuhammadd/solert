# @solert/config

Shared, non-executable configuration presets consumed by every app and package
in the monorepo: base `tsconfig.json` variants (`nextjs.json`, `node-library.json`)
and the base ESLint flat config.

This package intentionally has no runtime code — it exists so that
compiler/linter configuration lives in one place instead of being copy-pasted
across `apps/*` and `packages/*`.

## Usage

```jsonc
// apps/web/tsconfig.json
{
  "extends": "@solert/config/tsconfig/nextjs.json"
}
```

```js
// apps/web/eslint.config.js
import base from '@solert/config/eslint/base.js';
export default [...base];
```
