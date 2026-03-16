# Benefit Central Core Component Library

A comprehensive monorepo containing reusable React UI components, development tools, and testing infrastructure for Benefit Central applications. Built with TypeScript, Material-UI, and modern development tooling.

## 📦 Packages

This repository contains the following packages:

- [@optum-mcp/bc-component-lib](#optum-mcpbc-component-lib) - Core UI component library
- [Playground App](#playground-app) - Component development and testing environment

---

### Setup Instructions

```bash
# Clone the repository
git clone <repository-url>
cd benefit-central-core-component-library

# Load environment variables (required for NPM_TOKEN)
# For Mac/Linux:
source .env

# For Windows:
for /f "tokens=1,2 delims==" %a in (.env) do set %a=%b

# Install dependencies
yarn install
```

## @optum-mcp/bc-component-lib

**Location:** `packages/ui/`

A production-ready React component library built with Material-UI (MUI) and TypeScript. This package provides reusable, accessible, and customizable UI components for Benefit Central applications.

### Features

- 🎨 Built on Material-UI v7 for consistent design system
- 📘 Full TypeScript support with type definitions
- ♿ Accessibility-first component design
- 📦 Tree-shakeable ESM exports
- 🎯 Optimized for modern React 19

### Component Structure

Components follow a consistent colocation pattern for better maintainability:

```
BCComponent/
├── BCComponent.tsx          # Component implementation
├── BCComponent.test.tsx     # Unit tests
├── BCComponent.stories.tsx  # Storybook documentation
├── index.ts                 # Re-exports
├── examples/                # Usage examples for storybook
│   └── BCComponentDefault.example.tsx
└── types/                   # Type definitions (for complex components)
    └── BCComponentProps.ts
```

**Pattern Guidelines:**

- **Simple MUI components wrappers** (BCButton, BCBox) → Code in `index.tsx`
- **Complex components** (BCOverviewCard, BCTabsNavigation) → Code in `BCComponent.tsx` + re-export from `index.ts`
- Tests, stories, and examples are always colocated with the component

### Workspace Commands

```bash
# In workspace projects
yarn workspace @optum-mcp/bc-component-lib [command]

# Or use the shortcut
yarn pkg:ui [command]
```

### Available Scripts (UI Package)

- `yarn pkg:ui build` - Build the component library
- `yarn pkg:ui dev` - Watch mode for development
- `yarn pkg:ui lint` - Run ESLint checks
- `yarn pkg:ui lint:fix` - Auto-fix linting issues
- `yarn pkg:ui format` - Format code with Prettier
- `yarn pkg:ui format:check` - Check code formatting
- `yarn pkg:ui type-check` - Run TypeScript type checking

### Global Shortcuts Scripts (from root)

For convenience, these commands can be run from the repository root:

#### Testing

- `yarn test` - Run component library unit tests with coverage
- `yarn test:component BCButton` - Test a specific component with watch

#### Storybook

- `yarn storybook` - Start Storybook development server
- `yarn test:stories` - Run Storybook smoke tests

#### Other

- `yarn build` - Build all packages
- `yarn clean` - Clean all build artifacts
- `yarn lint` - Lint all workspaces
- `yarn format` - Format all workspaces

### Usage Example

```tsx
import { CustomButton } from "@optum-mcp/bc-component-lib";

export const MyComponent = () => {
  return <CustomButton label="Click Me" />;
};
```

---

## Playground App

**Location:** `apps/playground/`

An interactive development environment powered by Storybook and Vite for building, testing, and documenting UI components. This application provides a comprehensive testing environment with browser-based testing using Vitest and Playwright.

### Playground Features

- 📚 **Storybook v10.2** - Interactive component documentation and development
- 🧪 **Vitest with Browser Mode** - Real browser testing with Playwright/Chromium
- ♿ **Accessibility Testing** - Built-in a11y addon for WCAG compliance
- 📖 **Auto-generated Docs** - Automatic documentation from component stories
- 🎨 **Visual Testing** - Chromatic integration for visual regression testing

### Playground Installation

```bash
# In workspace projects
yarn workspace @optum-mcp/apps-playground [command]

# Or use the shortcut
yarn app:playground [command]
```

### Available Scripts

#### Development

- `yarn app:playground dev` - Start Vite dev server
- `yarn app:playground storybook` - Start Storybook dev server on port 6006
- `yarn app:playground preview` - Preview production build
- `yarn app:playground preview-storybook` - Preview built Storybook on port 4000

#### Building

- `yarn app:playground build` - Build production bundle
- `yarn app:playground build-storybook` - Build static Storybook

#### Testing Scripts

- `yarn app:playground test:stories` - Run Storybook smoke tests (automatic render tests for all stories)

**Note:** Unit tests are now located in `packages/ui` alongside components following the colocation pattern. Use `yarn pkg:ui test` or `yarn test` from root to run component tests.

#### Code Quality Tools

- `yarn app:playground lint` - Run ESLint checks
- `yarn app:playground lint:fix` - Auto-fix linting issues
- `yarn app:playground format` - Format code with Prettier
- `yarn app:playground format:check` - Check code formatting

### Testing Setup

The project uses Vitest with browser mode for comprehensive component testing:

#### Component Unit Tests

- **Location:** `packages/ui/src/components/**/[ComponentName].test.tsx`
- **Config:** `packages/ui/vitest.config.ts`
- **Runner:** Vitest 4.0 with browser mode
- **Browser:** Playwright Chromium (uses system Google Chrome via `channel: "chrome"` on Windows)
- **API:** `vitest-browser-react` for React component testing
- **Run:** `yarn app:playground test`
- **Interactive UI:** `yarn app:playground test:ui` (opens dashboard at `http://localhost:51204/__vitest__/`)

**Running Tests:**

```bash
# From root
yarn test                           # Run all tests once
yarn test:component BCOverviewCard  # Test specific component with watch

> **Windows Note:** The unit test config (`vitest.config.ts`) also uses `channel: "chrome"` in Playwright launch options, just like the story test config. See [Running Tests on Windows](#running-tests-on-windows) for details.

#### Story Tests (Visual Component Testing)

# From packages/ui
yarn pkg:ui test                    # Run all tests
yarn pkg:ui test:component BCButton # Watch mode for one component
yarn pkg:ui test:ui                 # Interactive test UI
```

Tests run in a real Chromium browser instance, providing high-fidelity testing with real DOM APIs. The colocation pattern keeps tests, stories, and components together for better maintainability.

#### Story Smoke Tests

- **Location:** `packages/ui/src/components/**/[ComponentName].stories.tsx`
- **Config:** `apps/playground/vitest.storybook.config.ts`
- **Plugin:** `@storybook/addon-vitest`
- **Purpose:** Automatically verify all stories render without errors

**Running Story Tests:**

```bash
# From root
yarn test:stories

# From apps/playground
yarn app:playground test:stories
```

Storybook stories are automatically converted into smoke tests, ensuring all documented component variations render successfully. This provides broad coverage without writing explicit tests.

> **Windows Note:** The story test config uses `channel: "chrome"` in Playwright launch options to use system-installed Google Chrome instead of the bundled Chromium, which may crash on Windows. See [Running Tests on Windows](#running-tests-on-windows) for details

#### Coverage Configuration

Coverage reports exclude:

- `**/*.stories.tsx` - Story files
- `**/*.example.tsx` - Example files
- `**/index.ts` - Re-export files
- `**/*.config.*` - Configuration files

Only `.tsx` component files are measured for coverage to focus on actual component logic rather than boilerplate.

### Storybook Configuration

Access the interactive component library:

```bash
yarn app:playground storybook
# Opens at http://localhost:6006
```

Storybook includes:

- **Component Stories** - Interactive examples of all components
- **Auto-docs** - Generated API documentation
- **A11y Addon** - Real-time accessibility checks
- **Vitest Integration** - Run tests directly in Storybook

---

## 🏗️ Monorepo Architecture

This repository uses Yarn 4 (Berry) workspaces with the following structure:

```bash
benefit-central-core-component-library/
├── packages/          # Reusable packages
│   └── ui/           # Core component library
├── apps/             # Applications
│   └── playground/   # Storybook + testing environment
├── tools/            # Build tools and utilities (future)
├── types/            # Shared TypeScript type definitions
└── static/           # Static assets (fonts, images)
```

### Technology Stack

#### Core

- **React 19.2** - UI framework
- **TypeScript 5.9** - Type safety
- **Material-UI 7** - Component foundation

#### Build & Dev Tools

- **Vite 7** - Fast build tool and dev server
- **Yarn 4 (Berry)** - Package management with workspaces

#### Testing

- **Vitest 4** - Unit and component testing
- **@vitest/browser** - Browser-mode testing
- **Playwright** - Browser automation
- **Testing Library** - User-centric testing utilities

#### Code Quality

- **ESLint 9** - Linting with flat config
- **Prettier 3** - Code formatting
- **TypeScript ESLint** - Type-aware linting
- **Husky** - Git hooks
- **lint-staged** - Pre-commit linting

#### Documentation & Storybook

- **Storybook 10.2** - Component development environment
- **@storybook/react-vite** - Vite integration
- **@storybook/addon-vitest** - Test integration
- **@storybook/addon-a11y** - Accessibility testing
- **@storybook/addon-docs** - Documentation generation
- **@chromatic-com/storybook** - Visual testing

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** 18+ or 20+
- **Yarn 4.12+** (Berry)
- **Git**

### Installation

```bash
# Clone the repository
git clone <repository-url>
cd benefit-central-core-component-library

# Install dependencies
yarn install
```

### Development Workflow

#### Working on UI Components

```bash
# Start Storybook for interactive development
yarn app:playground storybook

# In another terminal, watch UI package for changes
yarn pkg:ui dev
```

#### Running Tests

```bash
# Run all tests
yarn app:playground test

# Run tests with UI
yarn app:playground test:ui

# Run story tests (Storybook stories as tests)
yarn app:playground test:stories

# Run tests in watch mode (terminal)
cd apps/playground && yarn test --watch
```

#### Running Tests on Windows

Playwright's bundled Chromium may fail to launch on some Windows environments with the error:

> `browserType.launch: Target page, context or browser has been closed`

This is a known compatibility issue between the Playwright-bundled Chromium binary and certain Windows configurations. The project is configured to use the system-installed Google Chrome (`channel: "chrome"`) as a workaround.

**Prerequisites for Windows:**

1. **Google Chrome** must be installed on your machine (the standard desktop version).
2. **Playwright browsers** should still be installed for other tooling:
   ```powershell
   npx playwright install
   ```
3. **Environment variable** `NPM_TOKEN_CENTRAL` must be set before running `yarn` commands:

   ```powershell
   # Option 1: Load from .env file
   Get-Content .env | ForEach-Object {
     if ($_ -match '^([^#][^=]*)=(.*)$') {
       [System.Environment]::SetEnvironmentVariable($Matches[1].Trim(), $Matches[2].Trim(), 'Process')
     }
   }

   # Option 2: Set directly in your terminal session
   $env:NPM_TOKEN_CENTRAL = "<your-token>"
   ```

**Running tests on Windows:**

```powershell
# Unit tests (component tests) - single run
yarn app:playground test

# Story tests (Storybook stories as tests) - single run
yarn app:playground test:stories

# Vitest UI dashboard (interactive, stays alive in watch mode)
yarn app:playground test:ui
# Opens at http://localhost:51204/__vitest__/

# Or run directly with npx from the playground directory
cd apps/playground

# Unit tests (single run)
npx vitest --config vitest.config.ts --run

# Story tests (single run)
npx vitest --config vitest.storybook.config.ts

# Interactive UI dashboard (watch mode)
npx vitest --ui --config vitest.config.ts
```

> **Note:** `yarn app:playground test:ui` (or `vitest --ui`) launches an interactive dashboard in your browser and runs in **watch mode** so it stays alive for re-running tests as you edit files. The `vitest.config.ts` does not hardcode `watch: false` — Vitest automatically disables watch in CI/non-TTY environments.

**How it works:**

Both `vitest.config.ts` (unit tests) and `vitest.storybook.config.ts` (story tests) are configured with `channel: "chrome"` in the Playwright launch options, which tells Playwright to use your locally installed Google Chrome instead of the bundled Chromium binary. The `headless: true` option ensures tests run without opening a visible browser window.

**Troubleshooting Windows test failures:**

| Symptom                                                                                | Solution                                                                                                                              |
| -------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- |
| `browserType.launch: Target page, context or browser has been closed`                  | Ensure Google Chrome is installed; verify the `channel: "chrome"` setting in both `vitest.config.ts` and `vitest.storybook.config.ts` |
| `Environment variable not found (NPM_TOKEN_CENTRAL)`                                   | Set `$env:NPM_TOKEN_CENTRAL` in your PowerShell session before running yarn                                                           |
| `Vite unexpectedly reloaded a test` / flaky failures in BCDrawer, BCSelect, BCSnackbar | Ensure `optimizeDeps.include` in `vitest.storybook.config.ts` lists all MUI/third-party imports used by stories                       |
| `vitest --ui` browser shows "Connecting..." and never loads                            | Ensure `watch: false` is **not** hardcoded in `vitest.config.ts`; Vitest UI requires watch mode to stay alive                         |
| Click on disabled MUI MenuItem times out in Playwright                                 | Use `{ force: true }` in `.click()` — MUI disabled items have `pointer-events: none`, causing Playwright to wait indefinitely         |
| Stale Playwright temp directories                                                      | Run `Remove-Item "$env:TEMP\playwright_chromiumdev_profile-*" -Recurse -Force`                                                        |

#### Building for Production

```bash
# Build all packages
yarn build

# Build specific package
yarn pkg:ui build
yarn app:playground build
```

#### Code Quality Checks

```bash
# Lint all workspaces
yarn lint

# Fix linting issues
yarn lint:fix

# Format all code
yarn format

# Check formatting
yarn format:check
```

### VSCode Setup

This repository includes VSCode workspace settings for optimal development experience:

- ✅ **ESLint** - Real-time linting with auto-fix on save
- ✅ **Prettier** - Automatic formatting on save
- ✅ **TypeScript** - Intelligent code completion
- ✅ **Recommended Extensions** - Prompted on workspace open

Recommended extensions will be suggested automatically. Install them for the best experience.

---

## 📋 Available Scripts

### Root Level Commands

```bash
yarn commit         # Interactive commit with Commitizen
yarn lint           # Lint all workspaces
yarn lint:fix       # Fix linting issues in all workspaces
yarn format         # Format all workspaces
yarn format:check   # Check formatting in all workspaces
yarn build          # Build all packages (topological order)
yarn clean          # Clean all workspaces
```

### Workspace Shortcuts

```bash
yarn app:playground [script]  # Run playground scripts
yarn pkg:ui [script]          # Run UI package scripts
```

---

## 🧪 Testing Strategy

### Component Testing

- **Browser-mode testing** with Vitest + Playwright for accurate DOM behavior
- **Testing Library** for user-centric test patterns
- **Storybook integration** for visual and interaction testing

### Code Quality Practices

- **ESLint** with TypeScript rules and React best practices
- **Prettier** for consistent code formatting
- **Pre-commit hooks** with Husky and lint-staged
- **Type checking** with TypeScript strict mode

### Accessibility

- **a11y addon** in Storybook for WCAG compliance checks
- **Keyboard navigation** testing support
- **Screen reader** compatibility validation

---

## 📝 Contributing

### Code Style Guidelines

This project follows strict code quality standards:

1. **TypeScript** - All code must be fully typed
2. **ESLint** - Pass all linting rules
3. **Prettier** - Consistent formatting enforced
4. **Testing** - Components require test coverage
5. **Documentation** - Stories required for all UI components
6. **Accessibility** - WCAG 2.1 AA compliance minimum

### Pre-commit Checks

The following checks run automatically on commit:

- ESLint on TypeScript/React files
- Prettier on all supported files
- Type checking

### Making Commits

This project uses [Commitizen](https://github.com/commitizen/cz-cli) with [cz-conventional-changelog](https://github.com/commitizen/cz-conventional-changelog) for standardized commit messages.

#### Using Commitizen (Recommended)

Stage your changes and use the interactive commit tool:

```bash
# Stage your changes
git add .

# Use Commitizen for guided commit
yarn commit
```

The interactive prompt will guide you through:

1. **Type** - Select commit type (feat, fix, docs, style, refactor, test, chore)
2. **Scope** - Specify affected area (ui, playground, deps, etc.)
3. **Subject** - Write a concise description
4. **Body** - Optional detailed description
5. **Breaking Changes** - Optional breaking change notes
6. **Issues** - Optional issue references

#### Commit Types

- `feat` - New feature
- `fix` - Bug fix
- `docs` - Documentation changes
- `style` - Code style changes (formatting, semicolons, etc.)
- `refactor` - Code refactoring (no functional changes)
- `test` - Adding or updating tests
- `chore` - Maintenance tasks (deps, build, etc.)
- `perf` - Performance improvements
- `ci` - CI/CD configuration changes

#### Manual Commit Format

If not using Commitizen, follow this conventional commit format:

```bash
type(scope): subject

body (optional)

footer (optional)
```

**Examples:**

```bash
feat(ui): add CustomButton component with primary and secondary variants
fix(playground): resolve Storybook build error with Vite config
docs(readme): update installation instructions with NPM_TOKEN setup
test(ui): add CustomButton test coverage with user interaction tests
chore(deps): update Material-UI to v7 and React to v19
refactor(ui): simplify TextField component props interface
```

**Configuration:**

- Max header width: 150 characters
- Max line width: 150 characters
- Scope case-sensitive (disableScopeLowerCase: true)
- Subject must start with lowercase

### Commit Message Convention

> **Note:** Use `yarn commit` for an interactive guided commit experience instead of manually formatting commit messages.

---

## 👥 Contributors

### Core Team

### Project Managers

-

#### UX Designers

-

#### Architectures & Designers

-

#### Reviewers

-

#### Developers

- **Ashishkumar Chaudhary** - <ashishkumar_chaudhary@optum.com>
- **Ángela Rojas** - <rojas_angela@optum.com>
- **Shailesh Dhobale** - <shailesh_dhobale@optum.com>

### How to Contribute

Contributions are welcome! Please follow these steps:

1. Create a feature branch from `main`
2. Make your changes following code style guidelines
3. Write/update tests for your changes
4. Create/update Storybook stories for UI components
5. Ensure all tests and linting pass
6. Submit a pull request

---

## � Release Process

This project uses an automated release workflow that handles versioning, changelog generation, package publishing, and Storybook deployment with comprehensive validation and safety checks.

### Versioning Strategy

The project follows [Semantic Versioning](https://semver.org/) with an intelligent **branch-based versioning strategy**:

| Branch Pattern        | Version Bump | Example            | Use Case                                  |
| --------------------- | ------------ | ------------------ | ----------------------------------------- |
| `main`                | **Major**    | 1.0.0 → 2.0.0      | Production releases with breaking changes |
| `develop`             | **Minor**    | 1.0.0 → 1.1.0      | Development releases with new features    |
| `feature/*`, `feat/*` | **Minor**    | 1.0.0 → 1.1.0      | New features and enhancements             |
| `fix/*`, `hotfix/*`   | **Patch**    | 1.0.0 → 1.0.1      | Bug fixes and hotfixes                    |
| Custom version tag    | **Custom**   | Uses exact version | Manual version specification              |
| Other branches        | **Patch**    | 1.0.0 → 1.0.1      | Default for unmatched branches            |

> 💡 **Tip:** You can override automatic versioning by specifying a version number in your tag (e.g., `v2.5.0`)

### Creating a Release

#### Step 1: Ensure Branch is Synced

**⚠️ IMPORTANT:** Your branch must be synced with the latest `main` branch before creating a release:

```bash
# Fetch latest changes
git fetch origin main

# Merge main into your branch
git checkout <your-branch>
git merge origin/main

# Or rebase (if you prefer clean history)
git rebase origin/main

# Push changes
git push origin <your-branch>
```

> **Note:** Releases from `main` branch skip this check automatically.

#### Step 2: Prepare Your Changes

Ensure your changes are committed and pushed:

```bash
# Make your changes
git add .
yarn commit  # Use Commitizen for conventional commits

# Push to remote
git push origin <your-branch>
```

#### Step 3: Create a GitHub Release

1. **Navigate to GitHub**
   - Go to the repository on GitHub
   - Click **"Releases"** → **"Draft a new release"**

2. **Choose Tag Strategy**

   **Option A: Automatic Versioning (Recommended)**
   - **Tag:** Use a descriptive name without version number
   - Examples: `sprint-25-release`, `feature-new-component`, `hotfix-security`
   - The workflow will calculate the version based on your branch

   **Option B: Custom Version**
   - **Tag:** Specify exact version: `v1.2.3` or `1.2.3`
   - Use for major milestones or version alignment
   - ⚠️ The tag must be unique (not previously used)

3. **Select Target Branch**
   - Choose the branch to release from
   - This determines the automatic version bump (if applicable)

4. **Fill Release Details**
   - **Title:** Enter a descriptive title (e.g., "Sprint 25 Release - New DatePicker Component")
   - **Description:** Write comprehensive release notes (see format below)

5. **Publish Release**
   - Click **"Publish release"**
   - The automated workflow will start immediately

#### Tag Naming Examples

| Scenario                    | Branch                   | Tag Name Suggestions                                      | Resulting Version    |
| --------------------------- | ------------------------ | --------------------------------------------------------- | -------------------- |
| **Feature release**         | `feature/new-datepicker` | `feature-release`, `feature-datepicker`, `add-datepicker` | Auto: 1.6.0 (minor)  |
| **Hotfix**                  | `hotfix/security-patch`  | `security-fix`, `hotfix-patch`, `urgent-fix`              | Auto: 1.5.8 (patch)  |
| **Develop sprint release**  | `develop`                | `sprint-27`, `develop-release`, `Q1-2026-release`         | Auto: 2.1.0 (minor)  |
| **Develop with beta tag**   | `develop`                | `v2.1.0-beta.1`, `v2.1.0-rc.1`, `v2.1.0-alpha.1`          | Custom: 2.1.0-beta.1 |
| **Main production release** | `main`                   | `production-release`, `main-release`, `stable-release`    | Auto: 2.0.0 (major)  |
| **Main with version tag**   | `main`                   | `v3.0.0`, `v3.0.0-stable`, `release-3.0.0`                | Custom: 3.0.0        |
| **Custom version**          | `feature/new-api`        | `v2.5.0`, `v2.5.0-preview`                                | Custom: 2.5.0        |
| **Fix branch**              | `fix/button-click`       | `fix-button`, `bugfix-release`                            | Auto: 1.6.2 (patch)  |

> **💡 Tag Naming Tips:**
>
> - **Automatic versioning**: Use descriptive names without version numbers (e.g., `sprint-27`, `feature-release`)
> - **Custom versioning**: Include semantic version in tag (e.g., `v2.5.0`, `v3.0.0-beta.1`)
> - **Main branch**: Use `v{major}.0.0` for major releases or descriptive names for auto-bump
> - **Develop branch**: Use `sprint-{number}` or `v{x}.{y}.0-beta/rc` for pre-releases
> - **Pre-releases**: Append `-alpha`, `-beta`, or `-rc` suffixes (e.g., `v2.1.0-beta.1`)

#### Step 4: Automated Workflow

Once you publish the release, the automated workflow performs these steps:

##### Validation Phase

1. ✅ **Branch sync check** - Ensures branch is synced with `main` (except for `main` itself)
2. ✅ **Install dependencies** - Sets up the build environment
3. ✅ **Build package** - Compiles the component library
4. ✅ **Run tests** - Executes test suite (placeholder for future tests)
5. ✅ **Run linting** - Validates code quality
6. ✅ **Build Storybook** - Generates documentation
7. ✅ **Verify artifacts** - Ensures all build outputs exist

##### Version Management

1. ✅ **Determine version strategy** - Calculates version based on branch or uses custom version
2. ✅ **Check tag existence** - Validates custom version tags aren't duplicates
3. ✅ **Check registry** - Ensures version doesn't exist in Artifactory

##### Publishing Phase

1. ✅ **Update CHANGELOG.md** - Generates changelog from release notes
2. ✅ **Update package version** - Bumps version in package.json
3. ✅ **Commit changes** - Commits version and changelog updates with `[skip ci]`
4. ✅ **Publish to Artifactory** - Deploys package to JFrog registry
5. ✅ **Verify publication** - Confirms package is available in registry

##### Finalization

1. ✅ **Push changes** - Pushes commits back to branch
2. ✅ **Update release tag** - Updates tag to point to new commit
3. ✅ **Create published tag** - Creates `published-v{version}` tracking tag (for custom versions)
4. ✅ **Upload Storybook** - Saves Storybook as artifact (30 days retention)
5. ✅ **Add badges** - Updates release notes with version, branch, and type badges

##### Rollback Protection

1. ⚠️ **Rollback on failure** - Reverts local changes if publish fails

> **Note:** The workflow uses flat-square style badges that display version, branch name, and bump type on the release page.

### Version Bump Examples

#### Example 1: Feature Development (Automatic Minor)

```bash
Branch: feature/new-datepicker
Current version: 1.5.2
Tag: feature-datepicker-release
Result: 1.6.0 (automatic minor bump)
```

#### Example 2: Hotfix (Automatic Patch)

```bash
Branch: hotfix/security-patch
Current version: 1.6.0
Tag: security-hotfix
Result: 1.6.1 (automatic patch bump)
```

#### Example 3: Develop Branch (Automatic Minor)

```bash
Branch: develop
Current version: 2.0.0
Tag: sprint-27-release
Result: 2.1.0 (automatic minor bump)
```

#### Example 4: Main Branch (Automatic Major)

```bash
Branch: main
Current version: 1.6.1
Tag: major-release-v2
Result: 2.0.0 (automatic major bump)
```

#### Example 5: Custom Version from Any Branch

```bash
Branch: feature/new-api
Current version: 1.6.1
Tag: v2.5.0
Result: 2.5.0 (custom version - overrides automatic)
Creates tracking tag: published-v2.5.0
```

#### Example 6: Pre-release Version

```bash
Branch: develop
Current version: 2.0.0
Tag: v2.1.0-beta.1
Result: 2.1.0-beta.1 (custom pre-release version)
```

### Release Notes Best Practices

Your release description should include:

```markdown
## ✨ New Features

- Feature 1: Description
- Feature 2: Description

## 🐛 Bug Fixes

- Fix 1: Description
- Fix 2: Description

## 💥 Breaking Changes

- Breaking change 1: Description and migration steps
- Breaking change 2: Description and migration steps

## 📝 Documentation

- Documentation updates

## 🔧 Maintenance

- Dependency updates
- Internal improvements
```

### Post-Release Verification

After the release workflow completes successfully:

#### 1. Verify Package Publication

```bash
# Check if package is available in Artifactory
npm view @optum-mcp/bc-component-lib@{version}

# List all published versions
npm view @optum-mcp/bc-component-lib versions
```

#### 2. Review Updated Files

- **CHANGELOG.md** - Verify your release notes were added
- **packages/ui/package.json** - Confirm version was updated
- **GitHub Release Page** - Check badges and formatted changelog

#### 3. Download Storybook Documentation

- Go to the GitHub Actions run
- Find "Upload Storybook Artifacts" step
- Download the Storybook static build (available for 30 days)

#### 4. Check Version Tags

For custom version releases, verify tracking tags were created:

```bash
# List all published version tags
git tag -l "published-v*"

# View tag details
git show published-v{version}
```

These `published-v{version}` tags provide an audit trail and prevent future version conflicts.

#### 5. Verify Release Badges

Your release page should display three badges:

- ![Version](https://img.shields.io/badge/version-1.6.0-blue?style=flat-square) - Package version
- ![Branch](https://img.shields.io/badge/branch-feature%2Fnew--component-green?style=flat-square) - Source branch
- ![Type](https://img.shields.io/badge/type-minor-orange?style=flat-square) - Version bump type

### Best Practices

#### ✅ Do

- **Merge main first** - Always sync with main before releasing
- **Use automatic versioning** - Let the system handle version bumps for routine releases
- **Write clear release notes** - Follow the template format for consistency
- **Test builds locally** - Run `yarn build` and `yarn lint` before creating releases
- **Use custom versions for milestones** - Major versions (v2.0.0, v3.0.0) or alignment needs
- **Review the workflow logs** - Check for warnings or issues even if release succeeds

#### ❌ Don't

- **Don't skip branch sync** - Always merge main to avoid conflicts
- **Don't reuse version numbers** - Each version must be unique
- **Don't force-delete published tags** - Breaks audit trail
- **Don't create releases from stale branches** - Update your branch regularly
- **Don't ignore workflow warnings** - Address them in future releases

### Troubleshooting

#### ❌ "Branch is not synced with main"

**Problem:** Your branch is missing commits from the main branch.

**Solution:**

```bash
git checkout <your-branch>
git fetch origin main
git merge origin/main  # or: git rebase origin/main
git push origin <your-branch>
```

Then create a new release.

#### ❌ "Version tag already exists"

**Problem:** You're trying to use a custom version that's already been released.

**Solution:**

- Delete the existing GitHub release and create a new one with a different version
- Or use automatic versioning (don't specify x.y.z in the tag name)
- Check existing tags: `git tag -l` or view them on GitHub

#### ❌ "Version already exists in registry"

**Problem:** The calculated or specified version is already published to Artifactory.

**Solution:**

- This usually means a previous release succeeded
- Use a different version number
- Check published versions: `npm view @optum-mcp/bc-component-lib versions`

#### ❌ Release workflow fails during build

**Problem:** Build, lint, or test failures prevent publishing.

**Solution:**

- Check GitHub Actions logs for specific error messages
- Run builds locally first: `yarn pkg:ui build` and `yarn pkg:ui lint`
- Fix issues and push changes before creating a new release

#### ❌ Authentication or permission errors

**Problem:** JFrog or GitHub authentication fails.

**Solution:**

- Verify `GH_PUSH_TO_PROTECTED_BRANCH_PAT` secret is set and valid
- Check JFrog access token generation in workflow logs
- Contact repository administrators if secrets need updating

#### ⚠️ Publish succeeded but verification failed

**Problem:** Package was published but verification step failed.

**Solution:**

- Check Artifactory directly to confirm package exists
- The package is likely published successfully
- The rollback only affects local git changes, not published packages
- Wait a few minutes and verify: `npm view @optum-mcp/bc-component-lib@{version}`

### Quick Reference

#### When to Use Custom Versions

- ✅ Major milestones (v2.0.0, v3.0.0)
- ✅ Version alignment with partner libraries
- ✅ Pre-release versions (v1.0.0-beta.1)
- ❌ Routine feature releases (use automatic)
- ❌ Regular bug fixes (use automatic)

#### Release Checklist

- [ ] Branch is synced with `main`
- [ ] All changes committed and pushed
- [ ] Local builds pass (`yarn pkg:ui build`)
- [ ] Linting passes (`yarn pkg:ui lint`)
- [ ] Tests pass (if applicable)
- [ ] Release notes written
- [ ] Tag name chosen (automatic or custom)
- [ ] Target branch selected
- [ ] Release published on GitHub

#### Useful Commands

```bash
# Check current version
cat packages/ui/package.json | grep version

# Sync branch with main
git fetch origin main && git merge origin/main

# View existing tags
git tag -l

# Check published versions
npm view @optum-mcp/bc-component-lib versions

# Build locally before release
yarn pkg:ui build && yarn pkg:ui lint
```

For more detailed information, see [`.github/VERSION_STRATEGY.md`](.github/VERSION_STRATEGY.md).

---

## �📚 Documentation & Resources

### Project Documentation

- **Developer Guide**: [Platform Tools Developer Guide](https://github.com/optum-rx-innovation/platform-tools/blob/main/docs/developer-guide.md)
- **UI Package README**: [packages/ui/README.md](packages/ui/README.md)
- **Changelog**: [CHANGELOG.md](CHANGELOG.md)
- **Contributing Guide**: [CONTRIBUTING.md](CONTRIBUTING.md)

### External Resources

- [React Documentation](https://react.dev/)
- [Material-UI Documentation](https://mui.com/)
- [Storybook Documentation](https://storybook.js.org/)
- [Vitest Documentation](https://vitest.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

---

## 🔧 Troubleshooting

### Common Issues

#### Peer Dependency Warnings (YN0086)

Yarn may show peer dependency warnings during installation. These are typically harmless in monorepos due to dependency hoisting. If functionality works correctly, these can be safely ignored.

#### Storybook Build Errors

Ensure you're using the correct import paths:

```tsx
// ✅ Correct
import type { Meta } from "@storybook/react-vite";

// ❌ Incorrect
import type { Meta } from "@storybook/react";
```

#### Vitest Browser Tests Not Working in VSCode

The VSCode Vitest extension has limited browser-mode support. Use terminal commands instead:

```bash
yarn app:playground test
```

#### ESLint Not Showing Errors in VSCode

1. Open Command Palette (Cmd+Shift+P / Ctrl+Shift+P)
2. Run "ESLint: Restart ESLint Server"
3. Check Output panel → ESLint for error logs

---

## 📄 License

**UNLICENSED** - Internal Optum use only

---

## 🔗 Related Repositories

- [Platform Tools](https://github.com/optum-rx-innovation/platform-tools) - Build tools and development guides
- Benefit Central Backend - API services (link TBD)
- Benefit Central Portal - Main application (link TBD)

---

## Built with ❤️ by the Optum Rx Innovation Team
