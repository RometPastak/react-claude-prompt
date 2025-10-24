# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is the TEDI Design System React component library (`@tedi-design-system/react`), providing reusable, accessible UI components for React applications. The library ships two separate component sets: `tedi` (core TEDI components) and `community` (extended/specialized components including map components).

## Development Commands

### Starting Development
```bash
npm run start              # Start Storybook dev server on port 4400
```

### Building
```bash
npm run build             # Build the library (outputs to dist/)
npm run build:sb          # Build Storybook static site
```

### Testing
```bash
npm test                  # Run Jest tests
npm run test:coverage     # Run tests with coverage report
```

Run a single test file:
```bash
npm test -- path/to/test-file.spec.tsx
```

Run tests matching a pattern:
```bash
npm test -- --testNamePattern="your test name"
```

### Linting
```bash
npm run lint              # Auto-fix stylelint and eslint issues
npm run lint:ci           # Run linters without fixing (CI mode)
```

### Release
```bash
npm run release           # Run semantic-release (automated versioning)
npm run chromatic         # Run Chromatic visual regression tests
```

## Architecture

### Dual Export System

The library exports two distinct component sets through separate entry points:

- **`@tedi-design-system/react/tedi`**: Core TEDI components (Button, TextField, Select, etc.)
  - Entry: `src/tedi/index.ts`
  - Output: `dist/tedi.es.js` and `dist/tedi.cjs.js`

- **`@tedi-design-system/react/community`**: Extended components including map components
  - Entry: `src/community/index.ts`
  - Output: `dist/community.es.js` and `dist/community.cjs.js`

Both sets share similar architecture patterns but have different component variants (e.g., `tedi/Button` vs `community/Button` with different props/styles).

### Component Structure

Components follow a consistent pattern:
```
component-name/
├── component-name.tsx       # Main component implementation
├── component-name.stories.tsx  # Storybook stories
├── component-name.spec.tsx  # Jest tests
├── component-name.module.scss  # Component styles
└── index.tsx                # Re-exports
```

Key architectural patterns:
- **Polymorphic components**: Many components use the `as` prop to render as different HTML elements
- **Breakpoint support**: Components in `tedi` support responsive props via `BreakpointSupport` wrapper
- **Shared helpers**: Common utilities in `src/tedi/helpers` and `src/community/helpers`
- **Provider pattern**: Style and accessibility providers wrap the component tree

### Styling

- **SCSS Modules**: All styles use CSS Modules with SCSS (`.module.scss`)
- **Design tokens**: Core styles come from `@tedi-design-system/core` package
- **Scoped naming**: CSS modules generate scoped class names: `[local]-[hash:8]`

### Testing

- **Coverage requirements**: 80% minimum coverage for branches, functions, lines, and statements
- **Test environment**: jsdom with React Testing Library
- **Coverage scope**: Only `src/tedi/components/**` is measured for coverage
- **Story files excluded**: `*.stories.tsx` files are ignored in coverage

## Git Workflow

### Branches
- **`main`**: Production releases
- **`rc`**: Release candidate/pre-release branch (currently active)

### Commit Conventions

This repo uses Conventional Commits with strict enforcement via commitlint:

- **Format**: `type(scope): Subject Message #issue-number`
- **Subject requirements**:
  - Minimum 10 characters
  - Must reference an issue number
  - Start case formatting (e.g., "Add New Feature")
- **Types**: `feat`, `fix`, `chore`, `docs`, `refactor`, `test`, `ci`, etc.
- **Scopes**: Component name or package area (e.g., `button`, `select`, `common`, `react`)

Examples:
```
feat(button): Add New Icon Prop Support #123
fix(select): Fix Label Accessibility Issue #456
```

### Pre-commit Hooks

- **lint-staged**: Auto-runs stylelint and eslint on staged files
- **commitlint**: Validates commit message format

## Build Configuration

### Vite Build
- **Module preservation**: `preserveModules: true` for better tree-shaking
- **Dual formats**: ESM (`.es.js`) and CommonJS (`.cjs.js`)
- **Type definitions**: Generated via `vite-plugin-dts` to `dist/src/`
- **External dependencies**: React, react-dom, and dayjs are peer dependencies (not bundled)
- **Font copying**: Fonts from `@tedi-design-system/core` are copied to dist

### TypeScript Configs
- **`tsconfig.lib.json`**: Library compilation settings
- **`tsconfig.spec.json`**: Test file settings
- **`tsconfig.base.json`**: Shared base configuration

## Peer Dependencies

Critical peer dependencies that consumers must install:
- `react@18.3.1`
- `react-dom@18.3.1`
- `dayjs@^1.11.10`

**Important**: dayjs was moved to peerDependencies to avoid version conflicts (issue #367).

## Storybook

- **Port**: 4400
- **Config location**: `.storybook/`
- **Addons**: a11y, designs, essentials, mdx-gfm
- **Theme**: Custom TEHIK theme (`tehik-theme.js`)
- **Visual testing**: Integrated with Chromatic for visual regression testing

## Key Dependencies

- **UI libraries**: MUI (Material-UI) for some base components, Floating UI for tooltips/popovers
- **Forms**: Formik + Yup for form handling and validation
- **Tables**: TanStack Table (formerly React Table)
- **Drag & Drop**: dnd-kit for sortable/draggable components
- **Rich text**: Draft.js for text editor component
- **Date/Time**: MUI X Date Pickers (requires dayjs peer dependency)

## Semantic Versioning

This project uses semantic-release for automated versioning:
- **Tag format**: `react-${version}`
- **Changelog**: Auto-generated in `CHANGELOG.md`
- **NPM publishing**: Published from `dist/` directory to `@tedi-design-system/react`
- **Branch config**: Both `main` and `rc` (prerelease) branches supported

## Important Notes

- When adding new components, export them in the appropriate index file (`src/tedi/index.ts` or `src/community/index.ts`)
- Storybook stories are required for visual documentation but excluded from test coverage
- Always run the build after making changes to verify the library builds correctly
- Font paths in CSS are replaced during build: `//fonts//g` → `./fonts/`
