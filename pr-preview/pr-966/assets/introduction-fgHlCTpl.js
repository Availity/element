import{j as t,M as o,k as i}from"./iframe-CgWeiHbC.js";import{useMDXComponents as l}from"./index-Dut6K2ei.js";import"./preload-helper-PPVm8Dsz.js";const m=`# @availity/mui-toggle-button

> Availity MUI ToggleButton component to be used with @availity/element design system.

[![Version](https://img.shields.io/npm/v/@availity/mui-toggle-button.svg?style=for-the-badge)](https://www.npmjs.com/package/@availity/mui-toggle-button)
[![NPM Downloads](https://img.shields.io/npm/dt/@availity/mui-toggle-button.svg?style=for-the-badge)](https://www.npmjs.com/package/@availity/mui-toggle-button)
[![Dependency Status](https://img.shields.io/librariesio/release/npm/@availity/mui-toggle-button?style=for-the-badge)](https://github.com/Availity/element/blob/main/packages/toggle-button/package.json)

## Documentation

This package extends the MUI ToggleButton component: [MUI ToggleButton Docs](https://mui.com/components/toggle-button/)

Live demo and documentation in our [Storybook](https://availity.github.io/element/?path=/docs/components-togglebutton-introduction--docs)

Availity standards for design and usage can be found in the [Availity Design Guide](https://design.availity.com/2e36e50c7)

## Installation

### Import Through @availity/element (Recommended)

#### NPM

\`\`\`bash
npm install @availity/element
\`\`\`

#### Yarn

\`\`\`bash
yarn add @availity/element
\`\`\`

### Direct Import

#### NPM

_This package has a few peer dependencies. Add \`@mui/material\` & \`@emotion/react\` to your project if not already installed._

\`\`\`bash
npm install @availity/mui-toggle-button
\`\`\`

#### Yarn

\`\`\`bash
yarn add @availity/mui-toggle-button
\`\`\`

### Usage

#### Import through @availity/element

\`\`\`tsx
import { ToggleButton } from '@availity/element';
\`\`\`

#### Direct import

\`\`\`tsx
import { ToggleButton } from '@availity/mui-toggle-button';
\`\`\`
`,u=`# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [3.0.1](https://github.com/Availity/element/compare/@availity/mui-toggle-button@3.0.0...@availity/mui-toggle-button@3.0.1) (2026-09-17)

### Dependency Updates

* \`mui-icon\` updated to version \`3.0.0\`
## [3.0.0](https://github.com/Availity/element/compare/@availity/mui-toggle-button@2.0.2...@availity/mui-toggle-button@3.0.0) (2026-06-16)

### Dependency Updates

* \`mui-icon\` updated to version \`2.0.2\`

### ⚠ BREAKING CHANGES

* CJS builds removed, packages are ESM-only.

- Convert all packages to ESM (type: module)
- Replace Jest with Vitest for all test targets
- Migrate ESLint to v9 flat config (eslint.config.js)
- Build output ESM-only (removed CJS dist/index.js require path)
- Upgrade @tanstack/react-query from v4 to v5
- Upgrade @availity/api-axios to v13
- Drop Node 20 support (engines: ^22.0.0 || ^24.0.0)
- Bump React to 19.2.7, MUI to 7.3.11, TypeScript to 5.9.3
- Simplify CI caching with built-in yarn cache action + Nx cache
- Modernize nx.json configuration
- Update husky hooks to use yarn directly
- Replace lint-staged nx affected with direct eslint

### Features

* migrate to ESM, Vitest, and ESLint 9 flat config ([cc22bb4](https://github.com/Availity/element/commit/cc22bb4a230bc1f3b190f187c4e61249d015b25b))

## [2.0.2](https://github.com/Availity/element/compare/@availity/mui-toggle-button@2.0.1...@availity/mui-toggle-button@2.0.2) (2026-02-02)

### Dependency Updates

* \`mui-icon\` updated to version \`2.0.1\`
## [2.0.1](https://github.com/Availity/element/compare/@availity/mui-toggle-button@2.0.0...@availity/mui-toggle-button@2.0.1) (2025-12-03)

### Dependency Updates

* \`mui-icon\` updated to version \`2.0.0\`
## [2.0.0](https://github.com/Availity/element/compare/@availity/mui-toggle-button@1.0.4...@availity/mui-toggle-button@2.0.0) (2025-11-17)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.4\`

### ⚠ BREAKING CHANGES

* @mui/material upgraded to v7
* @mui/x-* upgraded to v8
* react upgraded to v19

### Features

* upgrade material and react dependencies ([51602a4](https://github.com/Availity/element/commit/51602a48c5304db6f61e2c7e772c9a3a4aa3f65c))

## [1.0.4](https://github.com/Availity/element/compare/@availity/mui-toggle-button@1.0.3...@availity/mui-toggle-button@1.0.4) (2025-10-30)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.3\`
## [1.0.3](https://github.com/Availity/element/compare/@availity/mui-toggle-button@1.0.2...@availity/mui-toggle-button@1.0.3) (2025-04-30)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.2\`
## [1.0.2](https://github.com/Availity/element/compare/@availity/mui-toggle-button@1.0.1...@availity/mui-toggle-button@1.0.2) (2025-04-11)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.1\`
## [1.0.1](https://github.com/Availity/element/compare/@availity/mui-toggle-button@1.0.0...@availity/mui-toggle-button@1.0.1) (2025-03-07)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.0\`
## [1.0.0](https://github.com/Availity/element/compare/@availity/mui-toggle-button@1.0.0-alpha.0...@availity/mui-toggle-button@1.0.0) (2025-02-25)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.0\`

### ⚠ BREAKING CHANGES

* upgrade to @mui/material v6

### Miscellaneous Chores

* element v1 release ([a6e3567](https://github.com/Availity/element/commit/a6e35671185b9f13d25c7a39c4488ecb8774633e))

## [1.0.0-alpha.0](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.2.0...@availity/mui-toggle-button@1.0.0-alpha.0) (2025-02-24)


### ⚠ BREAKING CHANGES

* upgraded to @mui/material v6
* **element:** upgraded to @mui/material v6

### Features

* **element:** upgrade to @mui/material v6 ([cb958bb](https://github.com/Availity/element/commit/cb958bba99a4f1ee6dab323f0ff54b69e6fd3493))
* upgrade @mui/material ([571453a](https://github.com/Availity/element/commit/571453a34b21c344594ab4c03bc497d19aba942b))
* upgrade to MUI v6 ([7febd6f](https://github.com/Availity/element/commit/7febd6fd4fd58e87e1c97a832cea3b4595a35d58))

## [0.2.0](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.19...@availity/mui-toggle-button@0.2.0) (2025-02-04)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.19\`

### Features

* configure package.json to allow esm to be used ([5a5393d](https://github.com/Availity/element/commit/5a5393de761f52608e714dd94a05106937dd95db))

## [0.1.19](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.18...@availity/mui-toggle-button@0.1.19) (2025-01-27)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.18\`
## [0.1.18](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.17...@availity/mui-toggle-button@0.1.18) (2025-01-22)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.17\`
## [0.1.17](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.16...@availity/mui-toggle-button@0.1.17) (2025-01-06)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.16\`
## [0.1.16](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.15...@availity/mui-toggle-button@0.1.16) (2025-01-03)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.15\`
## [0.1.15](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.14...@availity/mui-toggle-button@0.1.15) (2024-12-09)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.14\`
## [0.1.14](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.13...@availity/mui-toggle-button@0.1.14) (2024-10-31)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.13\`
## [0.1.13](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.12...@availity/mui-toggle-button@0.1.13) (2024-08-08)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.12\`
## [0.1.12](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.11...@availity/mui-toggle-button@0.1.12) (2024-08-05)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.11\`
## [0.1.11](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.10...@availity/mui-toggle-button@0.1.11) (2024-07-22)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.10\`
## [0.1.10](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.9...@availity/mui-toggle-button@0.1.10) (2024-04-19)

### Dependency Updates

* \`mui-icon\` updated to version \`0.1.9\`
## [0.1.9](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.8...@availity/mui-toggle-button@0.1.9) (2024-04-04)


### Performance Improvements

* **mui-toggle-button:** use path imports for material deps ([1e9bf41](https://github.com/Availity/element/commit/1e9bf418541859cd6162950b22a0b22a1dff6b9a))

## [0.1.8](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.7...@availity/mui-toggle-button@0.1.8) (2024-02-20)

## [0.1.7](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.6...@availity/mui-toggle-button@0.1.7) (2023-11-21)

## [0.1.6](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.5...@availity/mui-toggle-button@0.1.6) (2023-11-07)

## [0.1.5](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.4...@availity/mui-toggle-button@0.1.5) (2023-10-06)

## [0.1.4](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.3...@availity/mui-toggle-button@0.1.4) (2023-08-22)

### Bug Fixes

- **mui-toggle-button:** export subcomponents ([49228f4](https://github.com/Availity/element/commit/49228f43d8f90bef8c1d31f7a95a9af2ce631592))

## [0.1.3](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.2...@availity/mui-toggle-button@0.1.3) (2023-08-21)

### Bug Fixes

- **mui-toggle-button:** fix color contrast issues for 508 compliance ([9e6ec3e](https://github.com/Availity/element/commit/9e6ec3e6451efa9638c10a427bba8aac87b3c419))

## [0.1.2](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.1...@availity/mui-toggle-button@0.1.2) (2023-08-11)

## [0.1.1](https://github.com/Availity/element/compare/@availity/mui-toggle-button@0.1.0...@availity/mui-toggle-button@0.1.1) (2023-08-11)

## 0.1.0 (2023-08-11)

### Features

- **mui-toggle-button:** init commit ([df6c00f](https://github.com/Availity/element/commit/df6c00fb753ea5f77ed7d5055a0289e2858d2235))
- **mui-toggle-button:** toggle-button-group init commit ([4992bba](https://github.com/Availity/element/commit/4992bbaf1eef8e42fa7b16bb5d7a3d7d50c40dfd))
`;function a(e){return t.jsxs(t.Fragment,{children:[t.jsx(o,{title:"Components/ToggleButton/Introduction"}),`
`,t.jsx(i,{children:m}),`
`,t.jsx(i,{children:u})]})}function s(e={}){const{wrapper:n}={...l(),...e.components};return n?t.jsx(n,{...e,children:t.jsx(a,{...e})}):a()}export{s as default};
