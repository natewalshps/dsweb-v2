# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Running Tests

### Unit Tests

```bash
yarn test
```

### Story Tests (Storybook)

```bash
yarn test:stories
```

### Vitest UI Dashboard

```bash
yarn test:ui
```

Opens an interactive Vitest UI dashboard at `http://localhost:51204/__vitest__/` in watch mode. You can re-run tests, filter by file, and inspect results interactively.

> **Note:** The `vitest.config.ts` does not hardcode `watch: false` so that `vitest --ui` can stay alive. Vitest automatically disables watch mode in CI/non-TTY environments.

### Running Tests on Windows

Playwright's bundled Chromium binary may fail to launch on some Windows environments. Both `vitest.config.ts` and `vitest.storybook.config.ts` are configured to use system-installed Google Chrome (`channel: "chrome"`) as a workaround.

**Prerequisites:**

- **Google Chrome** must be installed on your machine.
- The `NPM_TOKEN_CENTRAL` environment variable must be set before running `yarn` commands.

```powershell
# Set the environment variable in PowerShell
$env:NPM_TOKEN_CENTRAL = "<your-token>"

# Run unit tests (single run)
yarn test

# Run story tests (single run)
yarn test:stories

# Open interactive Vitest UI dashboard (watch mode)
yarn test:ui

# Or run directly with npx
npx vitest --config vitest.config.ts --run
npx vitest --config vitest.storybook.config.ts
npx vitest --ui --config vitest.config.ts
```

**Troubleshooting:**

| Symptom                                                               | Solution                                                                                        |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `browserType.launch: Target page, context or browser has been closed` | Ensure Google Chrome is installed and `channel: "chrome"` is in both vitest configs             |
| `vitest --ui` browser shows "Connecting..."                           | Ensure `watch: false` is **not** hardcoded in `vitest.config.ts`                                |
| Click on disabled MUI MenuItem times out                              | Use `{ force: true }` in Playwright `.click()` — MUI disabled items have `pointer-events: none` |

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from "eslint-plugin-react-x";
import reactDom from "eslint-plugin-react-dom";

export default defineConfig([
  globalIgnores(["dist"]),
  {
    files: ["**/*.{ts,tsx}"],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs["recommended-typescript"],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ["./tsconfig.node.json", "./tsconfig.app.json"],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
]);
```
