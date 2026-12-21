import{j as e,M as a,k as i}from"./iframe-Ck8A6HX2.js";import{useMDXComponents as d}from"./index-CWLI11Ts.js";import"./preload-helper-PPVm8Dsz.js";const m=`# @availity/mui-codemod

> Availity MUI Codemods to be used when upgrading major versions of @availity/element.

[![Version](https://img.shields.io/npm/v/@availity/mui-codemod.svg?style=for-the-badge)](https://www.npmjs.com/package/@availity/mui-codemod)
[![NPM Downloads](https://img.shields.io/npm/dt/@availity/mui-codemod.svg?style=for-the-badge)](https://www.npmjs.com/package/@availity/mui-codemod)
[![Dependency Status](https://img.shields.io/librariesio/release/npm/@availity/mui-codemod?style=for-the-badge)](https://github.com/Availity/element/blob/main/packages/codemod/package.json)

## Documentation

This package extends the MUI v6 Codemods: [MUI Codemod Docs](https://mui.com/material-ui/migration/upgrade-to-v6/)

## Usage

### Migrate Grid props

\`npx @availity/mui-codemod@latest v1.0.0/grid-v2-props <path/to/folder>\`

### Migrate sx props

\`npx @availity/mui-codemod@latest v1.0.0/sx-props <path/to/folder>\`

### Migrate system props

\`npx @availity/mui-codemod@latest v1.0.0/system-props <path/to/folder>\`
`,p=`# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [2.0.14](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.13...@availity/mui-codemod@2.0.14) (2026-12-18)

### Dependency Updates

* \`element\` updated to version \`2.0.13\`
## [2.0.13](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.12...@availity/mui-codemod@2.0.13) (2026-12-07)

### Dependency Updates

* \`element\` updated to version \`2.0.12\`
## [2.0.12](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.11...@availity/mui-codemod@2.0.12) (2026-12-04)

### Dependency Updates

* \`element\` updated to version \`2.0.11\`
## [2.0.11](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.10...@availity/mui-codemod@2.0.11) (2026-11-23)

### Dependency Updates

* \`element\` updated to version \`2.0.10\`
## [2.0.10](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.9...@availity/mui-codemod@2.0.10) (2026-11-04)

### Dependency Updates

* \`element\` updated to version \`2.0.9\`
## [2.0.9](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.8...@availity/mui-codemod@2.0.9) (2026-10-29)

### Dependency Updates

* \`element\` updated to version \`2.0.8\`
## [2.0.8](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.7...@availity/mui-codemod@2.0.8) (2026-10-23)

### Dependency Updates

* \`element\` updated to version \`2.0.7\`
## [2.0.7](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.6...@availity/mui-codemod@2.0.7) (2026-10-01)

### Dependency Updates

* \`element\` updated to version \`2.0.6\`
## [2.0.6](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.5...@availity/mui-codemod@2.0.6) (2026-09-22)

### Dependency Updates

* \`element\` updated to version \`2.0.5\`
## [2.0.5](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.4...@availity/mui-codemod@2.0.5) (2026-09-17)

### Dependency Updates

* \`element\` updated to version \`2.0.4\`
* \`mui-layout\` updated to version \`2.0.4\`
* \`mui-typography\` updated to version \`2.0.4\`
## [2.0.4](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.3...@availity/mui-codemod@2.0.4) (2026-09-15)

### Dependency Updates

* \`element\` updated to version \`2.0.3\`
## [2.0.3](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.2...@availity/mui-codemod@2.0.3) (2026-09-14)

### Dependency Updates

* \`element\` updated to version \`2.0.2\`
## [2.0.2](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.1...@availity/mui-codemod@2.0.2) (2026-08-05)

### Dependency Updates

* \`element\` updated to version \`2.0.1\`
## [2.0.1](https://github.com/Availity/element/compare/@availity/mui-codemod@2.0.0...@availity/mui-codemod@2.0.1) (2026-06-24)

### Dependency Updates

* \`element\` updated to version \`2.0.0\`
## [2.0.0](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.88...@availity/mui-codemod@2.0.0) (2026-06-16)

### Dependency Updates

* \`element\` updated to version \`1.0.88\`
* \`mui-layout\` updated to version \`1.0.88\`
* \`mui-typography\` updated to version \`1.0.88\`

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

## [1.0.88](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.87...@availity/mui-codemod@1.0.88) (2026-06-03)

### Dependency Updates

* \`element\` updated to version \`1.0.87\`
## [1.0.87](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.86...@availity/mui-codemod@1.0.87) (2026-06-03)

### Dependency Updates

* \`element\` updated to version \`1.0.86\`
## [1.0.86](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.85...@availity/mui-codemod@1.0.86) (2026-05-27)

### Dependency Updates

* \`element\` updated to version \`1.0.85\`
## [1.0.85](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.84...@availity/mui-codemod@1.0.85) (2026-05-22)

### Dependency Updates

* \`element\` updated to version \`1.0.84\`
## [1.0.84](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.83...@availity/mui-codemod@1.0.84) (2026-04-17)

### Dependency Updates

* \`element\` updated to version \`1.0.83\`
## [1.0.83](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.82...@availity/mui-codemod@1.0.83) (2026-03-16)

### Dependency Updates

* \`element\` updated to version \`1.0.82\`
## [1.0.82](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.81...@availity/mui-codemod@1.0.82) (2026-03-03)

### Dependency Updates

* \`element\` updated to version \`1.0.81\`
## [1.0.81](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.80...@availity/mui-codemod@1.0.81) (2026-02-11)

### Dependency Updates

* \`element\` updated to version \`1.0.80\`
## [1.0.80](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.79...@availity/mui-codemod@1.0.80) (2026-02-10)

### Dependency Updates

* \`element\` updated to version \`1.0.79\`
## [1.0.79](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.78...@availity/mui-codemod@1.0.79) (2026-02-05)

### Dependency Updates

* \`element\` updated to version \`1.0.78\`
## [1.0.78](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.77...@availity/mui-codemod@1.0.78) (2026-02-03)

### Dependency Updates

* \`element\` updated to version \`1.0.77\`
## [1.0.77](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.76...@availity/mui-codemod@1.0.77) (2026-02-02)

### Dependency Updates

* \`element\` updated to version \`1.0.76\`
## [1.0.76](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.75...@availity/mui-codemod@1.0.76) (2026-01-27)

### Dependency Updates

* \`element\` updated to version \`1.0.75\`
## [1.0.75](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.74...@availity/mui-codemod@1.0.75) (2026-01-22)

### Dependency Updates

* \`element\` updated to version \`1.0.74\`
## [1.0.74](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.73...@availity/mui-codemod@1.0.74) (2026-01-21)

### Dependency Updates

* \`element\` updated to version \`1.0.73\`
## [1.0.73](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.72...@availity/mui-codemod@1.0.73) (2025-12-31)

### Dependency Updates

* \`element\` updated to version \`1.0.72\`
## [1.0.72](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.71...@availity/mui-codemod@1.0.72) (2025-12-23)

### Dependency Updates

* \`element\` updated to version \`1.0.71\`
## [1.0.71](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.70...@availity/mui-codemod@1.0.71) (2025-12-09)

### Dependency Updates

* \`element\` updated to version \`1.0.70\`
## [1.0.70](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.69...@availity/mui-codemod@1.0.70) (2025-12-03)

### Dependency Updates

* \`element\` updated to version \`1.0.69\`
* \`mui-layout\` updated to version \`1.0.69\`
* \`mui-typography\` updated to version \`1.0.69\`
## [1.0.69](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.68...@availity/mui-codemod@1.0.69) (2025-11-21)

### Dependency Updates

* \`element\` updated to version \`1.0.68\`
## [1.0.68](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.67...@availity/mui-codemod@1.0.68) (2025-11-17)

### Dependency Updates

* \`element\` updated to version \`1.0.67\`
* \`mui-layout\` updated to version \`1.0.67\`
* \`mui-typography\` updated to version \`1.0.67\`
## [1.0.67](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.66...@availity/mui-codemod@1.0.67) (2025-10-31)

### Dependency Updates

* \`element\` updated to version \`1.0.66\`
## [1.0.66](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.65...@availity/mui-codemod@1.0.66) (2025-10-30)

### Dependency Updates

* \`element\` updated to version \`1.0.65\`
* \`mui-layout\` updated to version \`1.0.65\`
* \`mui-typography\` updated to version \`1.0.65\`
## [1.0.65](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.64...@availity/mui-codemod@1.0.65) (2025-10-24)

### Dependency Updates

* \`element\` updated to version \`1.0.64\`
## [1.0.64](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.63...@availity/mui-codemod@1.0.64) (2025-10-09)

### Dependency Updates

* \`element\` updated to version \`1.0.63\`
## [1.0.63](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.62...@availity/mui-codemod@1.0.63) (2025-09-25)

### Dependency Updates

* \`element\` updated to version \`1.0.62\`
## [1.0.62](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.61...@availity/mui-codemod@1.0.62) (2025-09-24)

### Dependency Updates

* \`element\` updated to version \`1.0.61\`
## [1.0.61](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.60...@availity/mui-codemod@1.0.61) (2025-09-22)

### Dependency Updates

* \`element\` updated to version \`1.0.60\`
## [1.0.60](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.59...@availity/mui-codemod@1.0.60) (2025-08-21)

### Dependency Updates

* \`element\` updated to version \`1.0.59\`
## [1.0.59](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.58...@availity/mui-codemod@1.0.59) (2025-08-21)

### Dependency Updates

* \`element\` updated to version \`1.0.58\`
## [1.0.58](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.57...@availity/mui-codemod@1.0.58) (2025-08-20)

### Dependency Updates

* \`element\` updated to version \`1.0.57\`
## [1.0.57](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.56...@availity/mui-codemod@1.0.57) (2025-07-17)

### Dependency Updates

* \`element\` updated to version \`1.0.56\`
## [1.0.56](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.55...@availity/mui-codemod@1.0.56) (2025-07-02)

### Dependency Updates

* \`element\` updated to version \`1.0.55\`
## [1.0.55](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.54...@availity/mui-codemod@1.0.55) (2025-07-01)

### Dependency Updates

* \`element\` updated to version \`1.0.54\`
## [1.0.54](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.53...@availity/mui-codemod@1.0.54) (2025-06-25)

### Dependency Updates

* \`element\` updated to version \`1.0.53\`
## [1.0.53](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.52...@availity/mui-codemod@1.0.53) (2025-06-23)

### Dependency Updates

* \`element\` updated to version \`1.0.52\`
## [1.0.52](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.51...@availity/mui-codemod@1.0.52) (2025-06-18)

### Dependency Updates

* \`element\` updated to version \`1.0.51\`
## [1.0.51](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.50...@availity/mui-codemod@1.0.51) (2025-06-16)

### Dependency Updates

* \`element\` updated to version \`1.0.50\`
## [1.0.50](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.49...@availity/mui-codemod@1.0.50) (2025-06-16)

### Dependency Updates

* \`element\` updated to version \`1.0.49\`
## [1.0.49](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.48...@availity/mui-codemod@1.0.49) (2025-06-13)

### Dependency Updates

* \`element\` updated to version \`1.0.48\`
## [1.0.48](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.47...@availity/mui-codemod@1.0.48) (2025-06-11)

### Dependency Updates

* \`element\` updated to version \`1.0.47\`
## [1.0.47](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.46...@availity/mui-codemod@1.0.47) (2025-06-11)

### Dependency Updates

* \`element\` updated to version \`1.0.46\`
## [1.0.46](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.45...@availity/mui-codemod@1.0.46) (2025-06-10)

### Dependency Updates

* \`element\` updated to version \`1.0.45\`
## [1.0.45](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.44...@availity/mui-codemod@1.0.45) (2025-05-30)

### Dependency Updates

* \`element\` updated to version \`1.0.44\`
## [1.0.44](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.43...@availity/mui-codemod@1.0.44) (2025-05-30)

### Dependency Updates

* \`element\` updated to version \`1.0.43\`
## [1.0.43](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.42...@availity/mui-codemod@1.0.43) (2025-05-29)

### Dependency Updates

* \`element\` updated to version \`1.0.42\`
## [1.0.42](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.41...@availity/mui-codemod@1.0.42) (2025-05-28)

### Dependency Updates

* \`element\` updated to version \`1.0.41\`
## [1.0.41](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.40...@availity/mui-codemod@1.0.41) (2025-05-20)

### Dependency Updates

* \`element\` updated to version \`1.0.40\`
## [1.0.40](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.39...@availity/mui-codemod@1.0.40) (2025-05-19)

### Dependency Updates

* \`element\` updated to version \`1.0.39\`
## [1.0.39](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.38...@availity/mui-codemod@1.0.39) (2025-05-15)

### Dependency Updates

* \`element\` updated to version \`1.0.38\`
## [1.0.38](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.37...@availity/mui-codemod@1.0.38) (2025-05-12)

### Dependency Updates

* \`element\` updated to version \`1.0.37\`
## [1.0.37](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.36...@availity/mui-codemod@1.0.37) (2025-05-07)

### Dependency Updates

* \`element\` updated to version \`1.0.36\`
## [1.0.36](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.35...@availity/mui-codemod@1.0.36) (2025-05-05)

### Dependency Updates

* \`element\` updated to version \`1.0.35\`
## [1.0.35](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.34...@availity/mui-codemod@1.0.35) (2025-04-30)

### Dependency Updates

* \`element\` updated to version \`1.0.34\`
## [1.0.34](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.33...@availity/mui-codemod@1.0.34) (2025-04-29)

### Dependency Updates

* \`element\` updated to version \`1.0.33\`
## [1.0.33](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.32...@availity/mui-codemod@1.0.33) (2025-04-28)

### Dependency Updates

* \`element\` updated to version \`1.0.32\`
## [1.0.32](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.31...@availity/mui-codemod@1.0.32) (2025-04-25)

### Dependency Updates

* \`element\` updated to version \`1.0.31\`
## [1.0.31](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.30...@availity/mui-codemod@1.0.31) (2025-04-24)

### Dependency Updates

* \`element\` updated to version \`1.0.30\`
## [1.0.30](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.29...@availity/mui-codemod@1.0.30) (2025-04-21)

### Dependency Updates

* \`element\` updated to version \`1.0.29\`
## [1.0.29](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.28...@availity/mui-codemod@1.0.29) (2025-04-16)

### Dependency Updates

* \`element\` updated to version \`1.0.28\`
## [1.0.28](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.27...@availity/mui-codemod@1.0.28) (2025-04-15)

### Dependency Updates

* \`element\` updated to version \`1.0.27\`
## [1.0.27](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.26...@availity/mui-codemod@1.0.27) (2025-04-15)

### Dependency Updates

* \`element\` updated to version \`1.0.26\`
## [1.0.26](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.25...@availity/mui-codemod@1.0.26) (2025-04-14)

### Dependency Updates

* \`element\` updated to version \`1.0.25\`
## [1.0.25](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.24...@availity/mui-codemod@1.0.25) (2025-04-14)

### Dependency Updates

* \`element\` updated to version \`1.0.24\`
## [1.0.24](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.23...@availity/mui-codemod@1.0.24) (2025-04-11)

### Dependency Updates

* \`element\` updated to version \`1.0.23\`
* \`mui-layout\` updated to version \`1.0.23\`
* \`mui-typography\` updated to version \`1.0.23\`
## [1.0.23](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.22...@availity/mui-codemod@1.0.23) (2025-04-10)

### Dependency Updates

* \`element\` updated to version \`1.0.22\`
## [1.0.22](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.21...@availity/mui-codemod@1.0.22) (2025-04-09)

### Dependency Updates

* \`element\` updated to version \`1.0.21\`
## [1.0.21](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.20...@availity/mui-codemod@1.0.21) (2025-04-08)

### Dependency Updates

* \`element\` updated to version \`1.0.20\`
## [1.0.20](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.19...@availity/mui-codemod@1.0.20) (2025-04-08)

### Dependency Updates

* \`element\` updated to version \`1.0.19\`
## [1.0.19](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.18...@availity/mui-codemod@1.0.19) (2025-04-04)

### Dependency Updates

* \`element\` updated to version \`1.0.18\`
## [1.0.18](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.17...@availity/mui-codemod@1.0.18) (2025-04-04)

### Dependency Updates

* \`element\` updated to version \`1.0.17\`
## [1.0.17](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.16...@availity/mui-codemod@1.0.17) (2025-04-04)

### Dependency Updates

* \`element\` updated to version \`1.0.16\`
## [1.0.16](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.15...@availity/mui-codemod@1.0.16) (2025-03-31)

### Dependency Updates

* \`element\` updated to version \`1.0.15\`
## [1.0.15](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.14...@availity/mui-codemod@1.0.15) (2025-03-31)

### Dependency Updates

* \`element\` updated to version \`1.0.14\`
## [1.0.14](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.13...@availity/mui-codemod@1.0.14) (2025-03-27)

### Dependency Updates

* \`element\` updated to version \`1.0.13\`
## [1.0.13](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.12...@availity/mui-codemod@1.0.13) (2025-03-27)

### Dependency Updates

* \`element\` updated to version \`1.0.12\`
## [1.0.12](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.11...@availity/mui-codemod@1.0.12) (2025-03-25)

### Dependency Updates

* \`element\` updated to version \`1.0.11\`
## [1.0.11](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.10...@availity/mui-codemod@1.0.11) (2025-03-24)

### Dependency Updates

* \`element\` updated to version \`1.0.10\`
## [1.0.10](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.9...@availity/mui-codemod@1.0.10) (2025-03-21)

### Dependency Updates

* \`element\` updated to version \`1.0.9\`
## [1.0.9](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.8...@availity/mui-codemod@1.0.9) (2025-03-13)

### Dependency Updates

* \`element\` updated to version \`1.0.8\`
## [1.0.8](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.7...@availity/mui-codemod@1.0.8) (2025-03-13)

### Dependency Updates

* \`element\` updated to version \`1.0.7\`
## [1.0.7](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.6...@availity/mui-codemod@1.0.7) (2025-03-12)

### Dependency Updates

* \`element\` updated to version \`1.0.6\`
## [1.0.6](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.5...@availity/mui-codemod@1.0.6) (2025-03-07)

### Dependency Updates

* \`element\` updated to version \`1.0.5\`
* \`mui-layout\` updated to version \`1.0.5\`
* \`mui-typography\` updated to version \`1.0.5\`
## [1.0.5](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.4...@availity/mui-codemod@1.0.5) (2025-03-06)

### Dependency Updates

* \`element\` updated to version \`1.0.4\`
## [1.0.3-beta.0](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.2...@availity/mui-codemod@1.0.3-beta.0) (2025-03-06)

## [1.0.3-alpha.0](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.2...@availity/mui-codemod@1.0.3-alpha.0) (2025-03-06)

## [1.0.4](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.3...@availity/mui-codemod@1.0.4) (2025-03-06)

### Dependency Updates

* \`element\` updated to version \`1.0.3\`
## [1.0.3](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.2...@availity/mui-codemod@1.0.3) (2025-03-04)

### Dependency Updates

* \`element\` updated to version \`1.0.2\`
## [1.0.2](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.1...@availity/mui-codemod@1.0.2) (2025-03-03)

### Dependency Updates

* \`element\` updated to version \`1.0.1\`
## [1.0.1](https://github.com/Availity/element/compare/@availity/mui-codemod@1.0.0...@availity/mui-codemod@1.0.1) (2025-02-26)

### Dependency Updates

* \`element\` updated to version \`1.0.0\`
## [1.0.0](https://github.com/Availity/element/compare/@availity/mui-codemod@0.1.0...@availity/mui-codemod@1.0.0) (2025-02-25)

### Dependency Updates

* \`element\` updated to version \`0.1.0\`
* \`mui-layout\` updated to version \`0.1.0\`
* \`mui-typography\` updated to version \`0.1.0\`

### ⚠ BREAKING CHANGES

* upgrade to @mui/material v6

### Miscellaneous Chores

* element v1 release ([a6e3567](https://github.com/Availity/element/commit/a6e35671185b9f13d25c7a39c4488ecb8774633e))

## [0.1.0-alpha.1](https://github.com/Availity/element/compare/@availity/mui-codemod@0.1.0-alpha.0...@availity/mui-codemod@0.1.0-alpha.1) (2025-02-25)


### Bug Fixes

* **mui-codemod:** fix src references ([249d425](https://github.com/Availity/element/commit/249d425be22d33c30afa406bf3728f409875dcfd))

## 0.1.0-alpha.0 (2025-02-24)


### Features

* **mui-codemod:** add MUI v6 codemods for element users ([3be1a1b](https://github.com/Availity/element/commit/3be1a1ba2dab07968d26361bf4965b96fae682b5))
`;function o(t){return e.jsxs(e.Fragment,{children:[e.jsx(a,{title:"Utils/Codemod/Introduction"}),`
`,e.jsx(i,{children:m}),`
`,e.jsx(i,{children:p})]})}function y(t={}){const{wrapper:n}={...d(),...t.components};return n?e.jsx(n,{...t,children:e.jsx(o,{...t})}):o()}export{y as default};
