import{j as n,M as m,k as i}from"./iframe-CgWeiHbC.js";import{useMDXComponents as u}from"./index-Dut6K2ei.js";import"./preload-helper-PPVm8Dsz.js";const o=`# @availity/mui-menu

> Availity MUI Menu component to be used with @availity/element design system.

[![Version](https://img.shields.io/npm/v/@availity/mui-menu.svg?style=for-the-badge)](https://www.npmjs.com/package/@availity/mui-menu)
[![NPM Downloads](https://img.shields.io/npm/dt/@availity/mui-menu.svg?style=for-the-badge)](https://www.npmjs.com/package/@availity/mui-menu)
[![Dependency Status](https://img.shields.io/librariesio/release/npm/@availity/mui-menu?style=for-the-badge)](https://github.com/Availity/element/blob/main/packages/menu/package.json)

## Documentation

This package extends the MUI Menu component: [MUI Menu Docs](https://mui.com/components/menu/)

Live demo and documentation in our [Storybook](https://availity.github.io/element/?path=/docs/components-menu-introduction--docs)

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
npm install @availity/mui-menu
\`\`\`

#### Yarn

\`\`\`bash
yarn add @availity/mui-menu
\`\`\`

### Usage

#### Import through @availity/element

\`\`\`tsx
import { Menu } from '@availity/element';
\`\`\`

#### Direct import

\`\`\`tsx
import { Menu } from '@availity/mui-menu';
\`\`\`
`,p=`# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [3.0.2](https://github.com/Availity/element/compare/@availity/mui-menu@3.0.1...@availity/mui-menu@3.0.2) (2026-09-17)

### Dependency Updates

* \`mui-icon\` updated to version \`3.0.1\`
* \`mui-button\` updated to version \`3.0.1\`
## [3.0.1](https://github.com/Availity/element/compare/@availity/mui-menu@3.0.0...@availity/mui-menu@3.0.1) (2026-09-14)

### Dependency Updates

* \`mui-button\` updated to version \`3.0.0\`
## [3.0.0](https://github.com/Availity/element/compare/@availity/mui-menu@2.0.2...@availity/mui-menu@3.0.0) (2026-06-16)

### Dependency Updates

* \`mui-icon\` updated to version \`2.0.2\`
* \`mui-button\` updated to version \`2.0.2\`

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

## [2.0.2](https://github.com/Availity/element/compare/@availity/mui-menu@2.0.1...@availity/mui-menu@2.0.2) (2026-02-02)

### Dependency Updates

* \`mui-icon\` updated to version \`2.0.1\`
* \`mui-button\` updated to version \`2.0.1\`
## [2.0.1](https://github.com/Availity/element/compare/@availity/mui-menu@2.0.0...@availity/mui-menu@2.0.1) (2025-12-03)

### Dependency Updates

* \`mui-icon\` updated to version \`2.0.0\`
* \`mui-button\` updated to version \`2.0.0\`
## [2.0.0](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.7...@availity/mui-menu@2.0.0) (2025-11-17)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.7\`
* \`mui-button\` updated to version \`1.0.7\`

### ⚠ BREAKING CHANGES

* @mui/material upgraded to v7
* @mui/x-* upgraded to v8
* react upgraded to v19

### Features

* upgrade material and react dependencies ([51602a4](https://github.com/Availity/element/commit/51602a48c5304db6f61e2c7e772c9a3a4aa3f65c))

## [1.0.7](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.6...@availity/mui-menu@1.0.7) (2025-10-30)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.6\`
* \`mui-button\` updated to version \`1.0.6\`
## [1.0.6](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.5...@availity/mui-menu@1.0.6) (2025-04-30)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.5\`
* \`mui-button\` updated to version \`1.0.5\`
## [1.0.5](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.4...@availity/mui-menu@1.0.5) (2025-04-21)

### Dependency Updates

* \`mui-button\` updated to version \`1.0.4\`
## [1.0.4](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.3...@availity/mui-menu@1.0.4) (2025-04-14)

### Dependency Updates

* \`mui-button\` updated to version \`1.0.3\`
## [1.0.3](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.2...@availity/mui-menu@1.0.3) (2025-04-11)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.2\`
* \`mui-button\` updated to version \`1.0.2\`
## [1.0.2](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.1...@availity/mui-menu@1.0.2) (2025-04-08)

### Dependency Updates

* \`mui-button\` updated to version \`1.0.1\`
## [1.0.1](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.0...@availity/mui-menu@1.0.1) (2025-03-07)

### Dependency Updates

* \`mui-icon\` updated to version \`1.0.0\`
* \`mui-button\` updated to version \`1.0.0\`
## [1.0.0](https://github.com/Availity/element/compare/@availity/mui-menu@1.0.0-alpha.0...@availity/mui-menu@1.0.0) (2025-02-25)

### Dependency Updates

* \`mui-icon\` updated to version \`0.3.0\`
* \`mui-button\` updated to version \`0.3.0\`

### ⚠ BREAKING CHANGES

* upgrade to @mui/material v6

### Miscellaneous Chores

* element v1 release ([a6e3567](https://github.com/Availity/element/commit/a6e35671185b9f13d25c7a39c4488ecb8774633e))

## [1.0.0-alpha.0](https://github.com/Availity/element/compare/@availity/mui-menu@0.3.0...@availity/mui-menu@1.0.0-alpha.0) (2025-02-24)


### ⚠ BREAKING CHANGES

* upgraded to @mui/material v6
* **element:** upgraded to @mui/material v6

### Features

* **element:** upgrade to @mui/material v6 ([cb958bb](https://github.com/Availity/element/commit/cb958bba99a4f1ee6dab323f0ff54b69e6fd3493))
* upgrade @mui/material ([571453a](https://github.com/Availity/element/commit/571453a34b21c344594ab4c03bc497d19aba942b))
* upgrade to MUI v6 ([7febd6f](https://github.com/Availity/element/commit/7febd6fd4fd58e87e1c97a832cea3b4595a35d58))

## [0.3.0](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.16...@availity/mui-menu@0.3.0) (2025-02-04)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.16\`
* \`mui-button\` updated to version \`0.2.16\`

### Features

* configure package.json to allow esm to be used ([5a5393d](https://github.com/Availity/element/commit/5a5393de761f52608e714dd94a05106937dd95db))

## [0.2.16](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.15...@availity/mui-menu@0.2.16) (2025-01-27)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.15\`
* \`mui-button\` updated to version \`0.2.15\`
## [0.2.15](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.14...@availity/mui-menu@0.2.15) (2025-01-22)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.14\`
* \`mui-button\` updated to version \`0.2.14\`
## [0.2.14](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.13...@availity/mui-menu@0.2.14) (2025-01-06)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.13\`
* \`mui-button\` updated to version \`0.2.13\`
## [0.2.13](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.12...@availity/mui-menu@0.2.13) (2025-01-03)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.12\`
* \`mui-button\` updated to version \`0.2.12\`
## [0.2.12](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.11...@availity/mui-menu@0.2.12) (2024-12-09)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.11\`
* \`mui-button\` updated to version \`0.2.11\`
## [0.2.11](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.10...@availity/mui-menu@0.2.11) (2024-10-31)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.10\`
* \`mui-button\` updated to version \`0.2.10\`
## [0.2.10](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.9...@availity/mui-menu@0.2.10) (2024-08-08)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.9\`
* \`mui-button\` updated to version \`0.2.9\`
## [0.2.9](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.8...@availity/mui-menu@0.2.9) (2024-08-05)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.8\`
* \`mui-button\` updated to version \`0.2.8\`
## [0.2.8](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.7...@availity/mui-menu@0.2.8) (2024-07-22)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.7\`
* \`mui-button\` updated to version \`0.2.7\`
## [0.2.7](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.6...@availity/mui-menu@0.2.7) (2024-04-19)

### Dependency Updates

* \`mui-icon\` updated to version \`0.2.6\`
* \`mui-button\` updated to version \`0.2.6\`
## [0.2.6](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.5...@availity/mui-menu@0.2.6) (2024-04-15)

### Dependency Updates

* \`mui-button\` updated to version \`0.6.6\`
## [0.2.5](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.4...@availity/mui-menu@0.2.5) (2024-04-04)

### Dependency Updates

* \`mui-icon\` updated to version \`0.8.1\`
* \`mui-button\` updated to version \`0.6.5\`

### Performance Improvements

* **mui-menu:** use path imports for material deps ([5aa6657](https://github.com/Availity/element/commit/5aa665701d8b74acf94cb83a22b986ff37217170))

## [0.2.4](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.3...@availity/mui-menu@0.2.4) (2024-03-15)

### Dependency Updates

* \`mui-icon\` updated to version \`0.8.0\`
* \`mui-button\` updated to version \`0.6.4\`
## [0.2.3](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.2...@availity/mui-menu@0.2.3) (2024-02-22)

### Dependency Updates

* \`mui-icon\` updated to version \`0.7.5\`
* \`mui-button\` updated to version \`0.6.3\`
## [0.2.2](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.1...@availity/mui-menu@0.2.2) (2024-02-20)

### Dependency Updates

* \`mui-icon\` updated to version \`0.7.4\`
* \`mui-button\` updated to version \`0.6.2\`
## [0.2.1](https://github.com/Availity/element/compare/@availity/mui-menu@0.2.0...@availity/mui-menu@0.2.1) (2024-01-12)

### Dependency Updates

* \`mui-button\` updated to version \`0.6.1\`
## [0.2.0](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.8...@availity/mui-menu@0.2.0) (2024-01-12)


### Features

* **mui-menu:** add legacy theme ([20bccf5](https://github.com/Availity/element/commit/20bccf543b091540140cdab66e4fcace4fe13c15))

## [0.1.8](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.7...@availity/mui-menu@0.1.8) (2023-12-04)

### Dependency Updates

* \`mui-button\` updated to version \`0.6.0\`
## [0.1.7](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.6...@availity/mui-menu@0.1.7) (2023-11-16)

### Dependency Updates

- \`mui-icon\` updated to version \`0.7.3\`
- \`mui-button\` updated to version \`0.5.1\`

## [0.1.6](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.5...@availity/mui-menu@0.1.6) (2023-11-08)

### Dependency Updates

- \`mui-button\` updated to version \`0.5.0\`

## [0.1.5](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.4...@availity/mui-menu@0.1.5) (2023-11-08)

### Dependency Updates

- \`mui-icon\` updated to version \`0.7.2\`
- \`mui-button\` updated to version \`0.4.5\`

## [0.1.4](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.3...@availity/mui-menu@0.1.4) (2023-11-07)

## [0.1.3](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.2...@availity/mui-menu@0.1.3) (2023-10-12)

## [0.1.2](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.1...@availity/mui-menu@0.1.2) (2023-10-06)

## [0.1.1](https://github.com/Availity/element/compare/@availity/mui-menu@0.1.0...@availity/mui-menu@0.1.1) (2023-08-23)

## 0.1.0 (2023-06-06)

### Features

- **mui-menu:** add menu component ([5cc8b1f](https://github.com/Availity/element/commit/5cc8b1f15e0aa987135e0bbac99943f2f46f6287))
- **mui-menu:** omit menu props ([b81152a](https://github.com/Availity/element/commit/b81152a0f7804d34055962617f32194b02f2557f))
`;function a(e){return n.jsxs(n.Fragment,{children:[n.jsx(m,{title:"Components/Menu/Introduction"}),`
`,n.jsx(i,{children:o}),`
`,n.jsx(i,{children:p})]})}function s(e={}){const{wrapper:t}={...u(),...e.components};return t?n.jsx(t,{...e,children:n.jsx(a,{...e})}):a()}export{s as default};
