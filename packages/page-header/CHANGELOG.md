# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [3.1.0](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.8...@availity/mui-page-header@3.1.0) (2026-12-18)

### Dependency Updates

* `mui-feedback` updated to version `3.0.8`

### Features

* add additionalAnalytics support to feedback and page-header ([9e8534e](https://github.com/Availity/element/commit/9e8534e48ac8832514678e71416fe0bf0a8a28a8))
* addressed the review comments ([cc23133](https://github.com/Availity/element/commit/cc2313390ca6181b776c4b8e3734be665fc2f8b4))

## [3.0.8](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.7...@availity/mui-page-header@3.0.8) (2026-10-29)

### Dependency Updates

* `mui-spaces` updated to version `3.0.7`
* `@availity/mock` updated to version `3.0.7`
## [3.0.7](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.6...@availity/mui-page-header@3.0.7) (2026-10-01)

### Dependency Updates

* `mui-spaces` updated to version `3.0.6`
* `mui-feedback` updated to version `3.0.6`
## [3.0.6](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.5...@availity/mui-page-header@3.0.6) (2026-09-22)

### Dependency Updates

* `mui-spaces` updated to version `3.0.5`
* `mui-feedback` updated to version `3.0.5`

### Bug Fixes

* dep alignment, type fixes, treeshaking, and testing-library types ([f955b74](https://github.com/Availity/element/commit/f955b74ad9af76989c49372d3cfacae711c29c9c))

## [3.0.5](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.4...@availity/mui-page-header@3.0.5) (2026-09-17)

### Dependency Updates

* `mui-breadcrumbs` updated to version `3.0.4`
* `mui-button` updated to version `3.0.4`
* `mui-divider` updated to version `3.0.4`
* `mui-layout` updated to version `3.0.4`
* `mui-link` updated to version `3.0.4`
* `mui-spaces` updated to version `3.0.4`
* `mui-typography` updated to version `3.0.4`
* `mui-tabs` updated to version `3.0.4`
* `mui-feedback` updated to version `3.0.4`
* `@availity/mock` updated to version `3.0.4`
## [3.0.4](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.3...@availity/mui-page-header@3.0.4) (2026-09-15)

### Dependency Updates

* `mui-spaces` updated to version `3.0.3`
* `mui-feedback` updated to version `3.0.3`
* `@availity/mock` updated to version `3.0.3`
## [3.0.3](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.2...@availity/mui-page-header@3.0.3) (2026-09-14)

### Dependency Updates

* `mui-button` updated to version `3.0.2`
* `mui-spaces` updated to version `3.0.2`
* `mui-feedback` updated to version `3.0.2`
## [3.0.2](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.1...@availity/mui-page-header@3.0.2) (2026-08-05)

### Dependency Updates

* `mui-spaces` updated to version `3.0.1`
## [3.0.1](https://github.com/Availity/element/compare/@availity/mui-page-header@3.0.0...@availity/mui-page-header@3.0.1) (2026-06-24)

### Dependency Updates

* `mui-feedback` updated to version `3.0.0`
## [3.0.0](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.7...@availity/mui-page-header@3.0.0) (2026-06-16)

### Dependency Updates

* `mui-breadcrumbs` updated to version `2.0.7`
* `mui-button` updated to version `2.0.7`
* `mui-divider` updated to version `2.0.7`
* `mui-layout` updated to version `2.0.7`
* `mui-link` updated to version `2.0.7`
* `mui-spaces` updated to version `2.0.7`
* `mui-typography` updated to version `2.0.7`
* `mui-tabs` updated to version `2.0.7`
* `mui-feedback` updated to version `2.0.7`
* `@availity/mock` updated to version `2.0.7`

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

## [2.0.7](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.6...@availity/mui-page-header@2.0.7) (2026-06-03)

### Dependency Updates

* `mui-breadcrumbs` updated to version `2.0.6`
## [2.0.6](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.5...@availity/mui-page-header@2.0.6) (2026-05-27)

### Dependency Updates

* `mui-spaces` updated to version `2.0.5`
* `mui-feedback` updated to version `2.0.5`
## [2.0.5](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.4...@availity/mui-page-header@2.0.5) (2026-03-03)

### Dependency Updates

* `mui-spaces` updated to version `2.0.4`
* `mui-feedback` updated to version `2.0.4`
* `@availity/mock` updated to version `2.0.4`
## [2.0.4](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.3...@availity/mui-page-header@2.0.4) (2026-02-10)

### Dependency Updates

* `mui-spaces` updated to version `2.0.3`
* `mui-feedback` updated to version `2.0.3`
## [2.0.3](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.2...@availity/mui-page-header@2.0.3) (2026-02-02)

### Dependency Updates

* `mui-breadcrumbs` updated to version `2.0.2`
* `mui-button` updated to version `2.0.2`
* `mui-link` updated to version `2.0.2`
* `mui-spaces` updated to version `2.0.2`
* `mui-tabs` updated to version `2.0.2`
* `mui-feedback` updated to version `2.0.2`
## [2.0.2](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.1...@availity/mui-page-header@2.0.2) (2025-12-09)

### Dependency Updates

* `mui-spaces` updated to version `2.0.1`
* `mui-feedback` updated to version `2.0.1`
## [2.0.1](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.0...@availity/mui-page-header@2.0.1) (2025-12-03)

### Dependency Updates

* `mui-breadcrumbs` updated to version `2.0.0`
* `mui-button` updated to version `2.0.0`
* `mui-divider` updated to version `2.0.0`
* `mui-layout` updated to version `2.0.0`
* `mui-link` updated to version `2.0.0`
* `mui-spaces` updated to version `2.0.0`
* `mui-typography` updated to version `2.0.0`
* `mui-tabs` updated to version `2.0.0`
* `mui-feedback` updated to version `2.0.0`
## [2.0.0](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.6...@availity/mui-page-header@2.0.0) (2025-11-17)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.2.6`
* `mui-button` updated to version `1.2.6`
* `mui-divider` updated to version `1.2.6`
* `mui-layout` updated to version `1.2.6`
* `mui-link` updated to version `1.2.6`
* `mui-spaces` updated to version `1.2.6`
* `mui-typography` updated to version `1.2.6`
* `mui-tabs` updated to version `1.2.6`
* `mui-feedback` updated to version `1.2.6`

### ⚠ BREAKING CHANGES

* @mui/material upgraded to v7
* @mui/x-* upgraded to v8
* react upgraded to v19

### Features

* upgrade material and react dependencies ([51602a4](https://github.com/Availity/element/commit/51602a48c5304db6f61e2c7e772c9a3a4aa3f65c))

## [1.2.6](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.5...@availity/mui-page-header@1.2.6) (2025-10-30)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.2.5`
* `mui-button` updated to version `1.2.5`
* `mui-divider` updated to version `1.2.5`
* `mui-layout` updated to version `1.2.5`
* `mui-link` updated to version `1.2.5`
* `mui-spaces` updated to version `1.2.5`
* `mui-typography` updated to version `1.2.5`
* `mui-tabs` updated to version `1.2.5`
* `mui-feedback` updated to version `1.2.5`
## [1.2.5](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.4...@availity/mui-page-header@1.2.5) (2025-10-09)

### Dependency Updates

* `mui-spaces` updated to version `1.2.4`
* `@availity/mock` updated to version `1.2.4`
## [1.2.4](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.3...@availity/mui-page-header@1.2.4) (2025-09-25)

### Dependency Updates

* `mui-spaces` updated to version `1.2.3`
## [1.2.3](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.2...@availity/mui-page-header@1.2.3) (2025-09-22)

### Dependency Updates

* `mui-spaces` updated to version `1.2.2`
## [1.2.2](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.1...@availity/mui-page-header@1.2.2) (2025-08-21)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.2.1`
## [1.2.1](https://github.com/Availity/element/compare/@availity/mui-page-header@1.2.0...@availity/mui-page-header@1.2.1) (2025-08-21)

### Dependency Updates

* `mui-spaces` updated to version `1.2.0`
## [1.2.0](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.37...@availity/mui-page-header@1.2.0) (2025-08-20)


### Features

* **mui-page-header:** add tab variant ([fd6bc4e](https://github.com/Availity/element/commit/fd6bc4ec9b467ef6e885fe27fdee35ac30b87758))


### Bug Fixes

* **mui-page-header:** button spacings ([8c36a05](https://github.com/Availity/element/commit/8c36a05d5502f2a9f476d83d9cc994eb36a32b3a))

## [1.1.37](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.36...@availity/mui-page-header@1.1.37) (2025-07-02)

### Dependency Updates

* `mui-spaces` updated to version `1.1.36`
## [1.1.36](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.35...@availity/mui-page-header@1.1.36) (2025-07-01)

### Dependency Updates

* `mui-spaces` updated to version `1.1.35`
## [1.1.35](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.34...@availity/mui-page-header@1.1.35) (2025-06-25)

### Dependency Updates

* `mui-spaces` updated to version `1.1.34`
## [1.1.34](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.33...@availity/mui-page-header@1.1.34) (2025-06-13)

### Dependency Updates

* `mui-spaces` updated to version `1.1.33`
## [1.1.33](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.32...@availity/mui-page-header@1.1.33) (2025-06-11)

### Dependency Updates

* `mui-spaces` updated to version `1.1.32`
## [1.1.32](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.31...@availity/mui-page-header@1.1.32) (2025-06-11)

### Dependency Updates

* `mui-spaces` updated to version `1.1.31`
## [1.1.31](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.30...@availity/mui-page-header@1.1.31) (2025-06-10)

### Dependency Updates

* `mui-spaces` updated to version `1.1.30`
## [1.1.30](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.29...@availity/mui-page-header@1.1.30) (2025-05-29)

### Dependency Updates

* `mui-spaces` updated to version `1.1.29`
* `mui-feedback` updated to version `1.1.29`
## [1.1.29](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.28...@availity/mui-page-header@1.1.29) (2025-05-28)

### Dependency Updates

* `mui-spaces` updated to version `1.1.28`
## [1.1.28](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.27...@availity/mui-page-header@1.1.28) (2025-05-20)

### Dependency Updates

* `mui-spaces` updated to version `1.1.27`
* `@availity/mock` updated to version `1.1.27`
## [1.1.27](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.26...@availity/mui-page-header@1.1.27) (2025-05-19)

### Dependency Updates

* `mui-spaces` updated to version `1.1.26`
## [1.1.26](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.25...@availity/mui-page-header@1.1.26) (2025-05-12)

### Dependency Updates

* `mui-spaces` updated to version `1.1.25`
* `mui-feedback` updated to version `1.1.25`
## [1.1.25](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.24...@availity/mui-page-header@1.1.25) (2025-04-30)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.1.24`
* `mui-button` updated to version `1.1.24`
* `mui-link` updated to version `1.1.24`
* `mui-spaces` updated to version `1.1.24`
* `mui-feedback` updated to version `1.1.24`
## [1.1.24](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.23...@availity/mui-page-header@1.1.24) (2025-04-29)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.1.23`
* `mui-link` updated to version `1.1.23`
* `mui-spaces` updated to version `1.1.23`
## [1.1.23](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.22...@availity/mui-page-header@1.1.23) (2025-04-28)

### Dependency Updates

* `mui-spaces` updated to version `1.1.22`
* `mui-feedback` updated to version `1.1.22`
## [1.1.22](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.21...@availity/mui-page-header@1.1.22) (2025-04-24)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.1.21`
* `mui-link` updated to version `1.1.21`
* `mui-spaces` updated to version `1.1.21`
* `mui-feedback` updated to version `1.1.21`
## [1.1.21](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.20...@availity/mui-page-header@1.1.21) (2025-04-21)

### Dependency Updates

* `mui-button` updated to version `1.1.20`
* `mui-spaces` updated to version `1.1.20`
* `mui-feedback` updated to version `1.1.20`
## [1.1.20](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.19...@availity/mui-page-header@1.1.20) (2025-04-14)

### Dependency Updates

* `mui-spaces` updated to version `1.1.19`
* `mui-feedback` updated to version `1.1.19`
## [1.1.19](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.18...@availity/mui-page-header@1.1.19) (2025-04-14)

### Dependency Updates

* `mui-button` updated to version `1.1.18`
* `mui-spaces` updated to version `1.1.18`
* `mui-feedback` updated to version `1.1.18`
## [1.1.18](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.17...@availity/mui-page-header@1.1.18) (2025-04-11)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.1.17`
* `mui-button` updated to version `1.1.17`
* `mui-divider` updated to version `1.1.17`
* `mui-layout` updated to version `1.1.17`
* `mui-link` updated to version `1.1.17`
* `mui-spaces` updated to version `1.1.17`
* `mui-typography` updated to version `1.1.17`
* `mui-feedback` updated to version `1.1.17`
## [1.1.17](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.16...@availity/mui-page-header@1.1.17) (2025-04-09)

### Dependency Updates

* `mui-spaces` updated to version `1.1.16`
* `mui-feedback` updated to version `1.1.16`
## [1.1.16](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.15...@availity/mui-page-header@1.1.16) (2025-04-08)

### Dependency Updates

* `mui-button` updated to version `1.1.15`
* `mui-spaces` updated to version `1.1.15`
* `mui-feedback` updated to version `1.1.15`
## [1.1.15](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.14...@availity/mui-page-header@1.1.15) (2025-04-04)

### Dependency Updates

* `mui-spaces` updated to version `1.1.14`
* `mui-feedback` updated to version `1.1.14`
## [1.1.14](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.13...@availity/mui-page-header@1.1.14) (2025-03-27)


### Bug Fixes

* **mui-page-header:** fix demo link and logo spacings ([57ecad5](https://github.com/Availity/element/commit/57ecad555e7c762a26c3c41fabce5215ae78defd))

## [1.1.13](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.12...@availity/mui-page-header@1.1.13) (2025-03-27)

### Dependency Updates

* `mui-spaces` updated to version `1.1.12`
* `mui-feedback` updated to version `1.1.12`
## [1.1.12](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.11...@availity/mui-page-header@1.1.12) (2025-03-21)

### Dependency Updates

* `mui-spaces` updated to version `1.1.11`
* `mui-feedback` updated to version `1.1.11`
## [1.1.11](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.10...@availity/mui-page-header@1.1.11) (2025-03-13)

### Dependency Updates

* `mui-spaces` updated to version `1.1.10`
* `@availity/mock` updated to version `1.1.10`
## [1.1.10](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.9...@availity/mui-page-header@1.1.10) (2025-03-12)

### Dependency Updates

* `mui-spaces` updated to version `1.1.9`
## [1.1.9](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.8...@availity/mui-page-header@1.1.9) (2025-03-07)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.1.8`
* `mui-button` updated to version `1.1.8`
* `mui-divider` updated to version `1.1.8`
* `mui-layout` updated to version `1.1.8`
* `mui-link` updated to version `1.1.8`
* `mui-spaces` updated to version `1.1.8`
* `mui-typography` updated to version `1.1.8`
* `mui-feedback` updated to version `1.1.8`
## [1.1.8](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.7...@availity/mui-page-header@1.1.8) (2025-03-06)

### Dependency Updates

* `mui-spaces` updated to version `1.1.7`
## [1.1.7](https://github.com/Availity/element/compare/@availity/mui-page-header@2.0.0-alpha.0...@availity/mui-page-header@1.1.7) (2025-02-25)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.1.6`
* `mui-button` updated to version `1.1.6`
* `mui-divider` updated to version `1.1.6`
* `mui-layout` updated to version `1.1.6`
* `mui-link` updated to version `1.1.6`
* `mui-spaces` updated to version `1.1.6`
* `mui-typography` updated to version `1.1.6`
* `mui-feedback` updated to version `1.1.6`
* `@availity/mock` updated to version `1.1.6`
## [2.0.0-alpha.0](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.6...@availity/mui-page-header@2.0.0-alpha.0) (2025-02-24)


### ⚠ BREAKING CHANGES

* upgraded to @mui/material v6
* **element:** upgraded to @mui/material v6

### Features

* **element:** upgrade to @mui/material v6 ([cb958bb](https://github.com/Availity/element/commit/cb958bba99a4f1ee6dab323f0ff54b69e6fd3493))
* upgrade @mui/material ([571453a](https://github.com/Availity/element/commit/571453a34b21c344594ab4c03bc497d19aba942b))
* upgrade to MUI v6 ([7febd6f](https://github.com/Availity/element/commit/7febd6fd4fd58e87e1c97a832cea3b4595a35d58))

## [1.1.6](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.5...@availity/mui-page-header@1.1.6) (2025-02-24)

### Dependency Updates

* `mui-spaces` updated to version `1.1.5`
## [1.1.5](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.4...@availity/mui-page-header@1.1.5) (2025-02-20)

### Dependency Updates

* `mui-spaces` updated to version `1.1.4`
## [1.1.4](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.3...@availity/mui-page-header@1.1.4) (2025-02-20)

### Dependency Updates

* `mui-spaces` updated to version `1.1.3`
## [1.1.3](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.2...@availity/mui-page-header@1.1.3) (2025-02-19)

### Dependency Updates

* `mui-spaces` updated to version `1.1.2`
## [1.1.2](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.1...@availity/mui-page-header@1.1.2) (2025-02-18)

### Dependency Updates

* `mui-spaces` updated to version `1.1.1`
* `mui-feedback` updated to version `1.1.1`
## [1.1.1](https://github.com/Availity/element/compare/@availity/mui-page-header@1.1.0...@availity/mui-page-header@1.1.1) (2025-02-05)

### Dependency Updates

* `mui-spaces` updated to version `1.1.0`
## [1.1.0](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.17...@availity/mui-page-header@1.1.0) (2025-02-04)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.17`
* `mui-button` updated to version `1.0.17`
* `mui-divider` updated to version `1.0.17`
* `mui-layout` updated to version `1.0.17`
* `mui-link` updated to version `1.0.17`
* `mui-spaces` updated to version `1.0.17`
* `mui-typography` updated to version `1.0.17`
* `mui-feedback` updated to version `1.0.17`

### Features

* configure package.json to allow esm to be used ([5a5393d](https://github.com/Availity/element/commit/5a5393de761f52608e714dd94a05106937dd95db))

## [1.0.17](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.16...@availity/mui-page-header@1.0.17) (2025-02-03)


### Bug Fixes

* **mui-page-header:** pass key in map ([b1491b2](https://github.com/Availity/element/commit/b1491b2126e4820ff06151dab48f77d79015cac7))

## [1.0.16](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.15...@availity/mui-page-header@1.0.16) (2025-01-27)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.15`
* `mui-button` updated to version `1.0.15`
* `mui-link` updated to version `1.0.15`
* `mui-spaces` updated to version `1.0.15`
* `mui-feedback` updated to version `1.0.15`
## [1.0.15](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.14...@availity/mui-page-header@1.0.15) (2025-01-23)

### Dependency Updates

* `mui-spaces` updated to version `1.0.14`
## [1.0.14](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.13...@availity/mui-page-header@1.0.14) (2025-01-22)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.13`
* `mui-button` updated to version `1.0.13`
* `mui-link` updated to version `1.0.13`
* `mui-spaces` updated to version `1.0.13`
* `mui-feedback` updated to version `1.0.13`
## [1.0.13](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.12...@availity/mui-page-header@1.0.13) (2025-01-13)

### Dependency Updates

* `mui-spaces` updated to version `1.0.12`
## [1.0.12](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.11...@availity/mui-page-header@1.0.12) (2025-01-10)

### Dependency Updates

* `mui-spaces` updated to version `1.0.11`
## [1.0.11](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.10...@availity/mui-page-header@1.0.11) (2025-01-08)

### Dependency Updates

* `mui-spaces` updated to version `1.0.10`
* `mui-feedback` updated to version `1.0.10`
## [1.0.10](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.9...@availity/mui-page-header@1.0.10) (2025-01-07)

### Dependency Updates

* `mui-spaces` updated to version `1.0.9`
## [1.0.9](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.8...@availity/mui-page-header@1.0.9) (2025-01-06)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.8`
* `mui-button` updated to version `1.0.8`
* `mui-link` updated to version `1.0.8`
* `mui-spaces` updated to version `1.0.8`
* `mui-feedback` updated to version `1.0.8`
## [1.0.8](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.7...@availity/mui-page-header@1.0.8) (2025-01-03)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.7`
* `mui-button` updated to version `1.0.7`
* `mui-link` updated to version `1.0.7`
* `mui-spaces` updated to version `1.0.7`
* `mui-feedback` updated to version `1.0.7`
## [1.0.7](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.6...@availity/mui-page-header@1.0.7) (2025-01-03)

### Dependency Updates

* `mui-spaces` updated to version `1.0.6`
## [1.0.6](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.5...@availity/mui-page-header@1.0.6) (2024-12-23)

### Dependency Updates

* `mui-spaces` updated to version `1.0.5`
* `mui-feedback` updated to version `1.0.5`
## [1.0.5](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.4...@availity/mui-page-header@1.0.5) (2024-12-16)

### Dependency Updates

* `mui-spaces` updated to version `1.0.4`
## [1.0.4](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.3...@availity/mui-page-header@1.0.4) (2024-12-11)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.3`
## [1.0.3](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.2...@availity/mui-page-header@1.0.3) (2024-12-09)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.2`
* `mui-button` updated to version `1.0.2`
* `mui-link` updated to version `1.0.2`
* `mui-spaces` updated to version `1.0.2`
* `mui-feedback` updated to version `1.0.2`
## [1.0.2](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.1...@availity/mui-page-header@1.0.2) (2024-12-09)

### Dependency Updates

* `mui-breadcrumbs` updated to version `1.0.1`
## [1.0.1](https://github.com/Availity/element/compare/@availity/mui-page-header@1.0.0...@availity/mui-page-header@1.0.1) (2024-11-20)

### Dependency Updates

* `mui-spaces` updated to version `1.0.0`
* `mui-feedback` updated to version `1.0.0`
## [1.0.0](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.12...@availity/mui-page-header@1.0.0) (2024-11-06)

### Dependency Updates

* `mui-spaces` updated to version `0.4.12`

### ⚠ BREAKING CHANGES

* **mui-page-header:** helpLink and helpAppName removed in favor of the help object

### Features

* **mui-page-header:** add logo ([c94a95c](https://github.com/Availity/element/commit/c94a95c19f4d4364394a9bdffc87ff53bfd67c5d))
* **mui-page-header:** add logo ([4930c76](https://github.com/Availity/element/commit/4930c76b85aaa72590330fb53a60135dca743c71))
* **mui-spaces:** allow custom Loaders in SpacesImage ([7a585c9](https://github.com/Availity/element/commit/7a585c9aeb1255abf56b87692f8c134820a20e60))

## [0.4.12](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.11...@availity/mui-page-header@0.4.12) (2024-10-31)

### Dependency Updates

* `mui-breadcrumbs` updated to version `0.4.11`
* `mui-button` updated to version `0.4.11`
* `mui-divider` updated to version `0.4.11`
* `mui-layout` updated to version `0.4.11`
* `mui-link` updated to version `0.4.11`
* `mui-typography` updated to version `0.4.11`
* `mui-feedback` updated to version `0.4.11`
## [0.4.11](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.10...@availity/mui-page-header@0.4.11) (2024-10-25)

### Dependency Updates

* `mui-feedback` updated to version `0.4.10`
## [0.4.10](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.9...@availity/mui-page-header@0.4.10) (2024-10-18)

### Dependency Updates

* `mui-feedback` updated to version `0.4.9`
## [0.4.9](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.8...@availity/mui-page-header@0.4.9) (2024-10-01)

### Dependency Updates

* `mui-feedback` updated to version `0.4.8`
## [0.4.8](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.7...@availity/mui-page-header@0.4.8) (2024-09-20)

### Dependency Updates

* `mui-feedback` updated to version `0.4.7`
## [0.4.7](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.6...@availity/mui-page-header@0.4.7) (2024-09-13)

### Dependency Updates

* `mui-feedback` updated to version `0.4.6`
## [0.4.6](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.5...@availity/mui-page-header@0.4.6) (2024-08-22)

### Dependency Updates

* `mui-feedback` updated to version `0.4.5`
## [0.4.5](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.4...@availity/mui-page-header@0.4.5) (2024-08-16)

### Dependency Updates

* `mui-feedback` updated to version `0.4.4`
## [0.4.4](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.3...@availity/mui-page-header@0.4.4) (2024-08-09)

### Dependency Updates

* `mui-feedback` updated to version `0.4.3`
## [0.4.3](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.2...@availity/mui-page-header@0.4.3) (2024-08-08)

### Dependency Updates

* `mui-breadcrumbs` updated to version `0.4.2`
* `mui-button` updated to version `0.4.2`
* `mui-link` updated to version `0.4.2`
* `mui-feedback` updated to version `0.4.2`
## [0.4.2](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.1...@availity/mui-page-header@0.4.2) (2024-08-05)

### Dependency Updates

* `mui-breadcrumbs` updated to version `0.4.1`
* `mui-button` updated to version `0.4.1`
* `mui-link` updated to version `0.4.1`
* `mui-feedback` updated to version `0.4.1`
## [0.4.1](https://github.com/Availity/element/compare/@availity/mui-page-header@0.4.0...@availity/mui-page-header@0.4.1) (2024-08-01)

### Dependency Updates

* `mui-feedback` updated to version `0.4.0`
## [0.4.0](https://github.com/Availity/element/compare/@availity/mui-page-header@0.3.2...@availity/mui-page-header@0.4.0) (2024-07-29)


### Features

* **mui-page-header:** traininglink un-loadappified ([06fec30](https://github.com/Availity/element/commit/06fec3059e271de5f3fbb709255d62857045711e))

## [0.3.2](https://github.com/Availity/element/compare/@availity/mui-page-header@0.3.1...@availity/mui-page-header@0.3.2) (2024-07-22)

### Dependency Updates

* `mui-breadcrumbs` updated to version `0.3.1`
* `mui-button` updated to version `0.3.1`
* `mui-link` updated to version `0.3.1`
* `mui-feedback` updated to version `0.3.1`
## [0.3.1](https://github.com/Availity/element/compare/@availity/mui-page-header@0.3.0...@availity/mui-page-header@0.3.1) (2024-07-22)

### Dependency Updates

* `mui-feedback` updated to version `0.3.0`
## [0.3.0](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.37...@availity/mui-page-header@0.3.0) (2024-07-19)


### Features

* **mui-page-header:** traininglink text alternative ([ca990c6](https://github.com/Availity/element/commit/ca990c64730043e64d57126e2068cf6c17374971))

## [0.2.37](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.36...@availity/mui-page-header@0.2.37) (2024-07-19)

### Dependency Updates

* `mui-feedback` updated to version `0.2.36`
## [0.2.36](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.35...@availity/mui-page-header@0.2.36) (2024-06-27)

### Dependency Updates

* `mui-feedback` updated to version `0.2.35`
## [0.2.35](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.34...@availity/mui-page-header@0.2.35) (2024-06-14)

### Dependency Updates

* `mui-feedback` updated to version `0.2.34`
* `mui-typography` updated to version `0.2.34`
## [0.2.34](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.33...@availity/mui-page-header@0.2.34) (2024-06-12)

## [0.2.33](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.32...@availity/mui-page-header@0.2.33) (2024-06-10)

### Dependency Updates

* `mui-breadcrumbs` updated to version `0.2.32`
* `mui-link` updated to version `0.2.32`
## [0.2.32](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.31...@availity/mui-page-header@0.2.32) (2024-05-17)

### Dependency Updates

* `mui-feedback` updated to version `0.2.31`
## [0.2.31](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.30...@availity/mui-page-header@0.2.31) (2024-05-15)

### Dependency Updates

* `mui-feedback` updated to version `0.2.30`
## [0.2.30](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.29...@availity/mui-page-header@0.2.30) (2024-05-02)

### Dependency Updates

* `mui-breadcrumbs` updated to version `0.2.29`
* `mui-link` updated to version `0.2.29`
## [0.2.29](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.28...@availity/mui-page-header@0.2.29) (2024-04-19)

### Dependency Updates

* `mui-feedback` updated to version `0.2.28`
* `mui-breadcrumbs` updated to version `0.2.28`
* `mui-button` updated to version `0.2.28`
* `mui-divider` updated to version `0.2.28`
* `mui-link` updated to version `0.2.28`
* `mui-typography` updated to version `0.2.28`
## [0.2.28](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.27...@availity/mui-page-header@0.2.28) (2024-04-15)

### Dependency Updates

* `mui-feedback` updated to version `0.1.26`
* `mui-button` updated to version `0.6.6`
## [0.2.27](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.26...@availity/mui-page-header@0.2.27) (2024-04-05)

### Dependency Updates

* `mui-feedback` updated to version `0.1.25`
## [0.2.26](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.25...@availity/mui-page-header@0.2.26) (2024-04-04)

### Dependency Updates

* `mui-feedback` updated to version `0.1.24`
* `mui-breadcrumbs` updated to version `0.2.5`
* `mui-button` updated to version `0.6.5`
* `mui-divider` updated to version `0.3.6`
* `mui-link` updated to version `0.2.8`
* `mui-typography` updated to version `0.1.7`

### Performance Improvements

* **mui-page-header:** use path imports for material deps ([11f9c9e](https://github.com/Availity/element/commit/11f9c9e0e573e4cf81b8e70064066580ef41056f))

## [0.2.25](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.24...@availity/mui-page-header@0.2.25) (2024-03-22)

### Dependency Updates

* `mui-feedback` updated to version `0.1.23`
## [0.2.24](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.23...@availity/mui-page-header@0.2.24) (2024-03-15)

### Dependency Updates

* `mui-feedback` updated to version `0.1.22`
* `mui-breadcrumbs` updated to version `0.2.4`
* `mui-button` updated to version `0.6.4`
* `mui-link` updated to version `0.2.7`
## [0.2.23](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.22...@availity/mui-page-header@0.2.23) (2024-02-22)

### Dependency Updates

* `mui-feedback` updated to version `0.1.21`
* `mui-breadcrumbs` updated to version `0.2.3`
* `mui-button` updated to version `0.6.3`
* `mui-link` updated to version `0.2.6`
## [0.2.22](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.21...@availity/mui-page-header@0.2.22) (2024-02-20)

### Dependency Updates

* `mui-feedback` updated to version `0.1.20`
* `mui-breadcrumbs` updated to version `0.2.2`
* `mui-button` updated to version `0.6.2`
* `mui-divider` updated to version `0.3.5`
* `mui-link` updated to version `0.2.5`
* `mui-typography` updated to version `0.1.6`
## [0.2.21](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.20...@availity/mui-page-header@0.2.21) (2024-02-15)

## [0.2.20](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.19...@availity/mui-page-header@0.2.20) (2024-02-06)

### Dependency Updates

- `mui-feedback` updated to version `0.1.19`

## [0.2.19](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.18...@availity/mui-page-header@0.2.19) (2024-01-31)

### Dependency Updates

- `mui-feedback` updated to version `0.1.18`

## [0.2.18](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.17...@availity/mui-page-header@0.2.18) (2024-01-25)

### Dependency Updates

- `mui-feedback` updated to version `0.1.17`

## [0.2.17](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.16...@availity/mui-page-header@0.2.17) (2024-01-12)

### Dependency Updates

- `mui-feedback` updated to version `0.1.16`
- `mui-button` updated to version `0.6.1`

## [0.2.16](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.15...@availity/mui-page-header@0.2.16) (2024-01-12)

### Dependency Updates

- `mui-feedback` updated to version `0.1.15`

## [0.2.15](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.14...@availity/mui-page-header@0.2.15) (2024-01-09)

### Dependency Updates

- `mui-feedback` updated to version `0.1.14`

## [0.2.14](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.13...@availity/mui-page-header@0.2.14) (2024-01-03)

### Dependency Updates

- `mui-breadcrumbs` updated to version `0.2.1`

## [0.2.13](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.12...@availity/mui-page-header@0.2.13) (2023-12-27)

### Dependency Updates

- `mui-feedback` updated to version `0.1.13`

### Bug Fixes

- **mui-block-ui:** merge main branch ([8ec0ca6](https://github.com/Availity/element/commit/8ec0ca617a5b279f3657122e2c7c6b20281e3ebc))

## [0.2.12](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.11...@availity/mui-page-header@0.2.12) (2023-12-21)

### Dependency Updates

- `mui-feedback` updated to version `0.1.12`

## [0.2.11](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.10...@availity/mui-page-header@0.2.11) (2023-12-15)

### Dependency Updates

- `mui-feedback` updated to version `0.1.11`

## [0.2.10](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.9...@availity/mui-page-header@0.2.10) (2023-12-14)

### Dependency Updates

- `mui-feedback` updated to version `0.1.10`

## [0.2.9](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.8...@availity/mui-page-header@0.2.9) (2023-12-14)

### Dependency Updates

- `mui-feedback` updated to version `0.1.9`

## [0.2.8](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.7...@availity/mui-page-header@0.2.8) (2023-12-14)

### Dependency Updates

- `mui-feedback` updated to version `0.1.8`
- `mui-breadcrumbs` updated to version `0.2.0`

## [0.2.7](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.6...@availity/mui-page-header@0.2.7) (2023-12-13)

### Dependency Updates

- `mui-feedback` updated to version `0.1.7`

## [0.2.6](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.5...@availity/mui-page-header@0.2.6) (2023-12-04)

### Dependency Updates

- `mui-feedback` updated to version `0.1.6`
- `mui-button` updated to version `0.6.0`

## [0.2.5](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.4...@availity/mui-page-header@0.2.5) (2023-11-28)

### Dependency Updates

- `mui-feedback` updated to version `0.1.5`

## [0.2.4](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.3...@availity/mui-page-header@0.2.4) (2023-11-27)

### Dependency Updates

- `mui-feedback` updated to version `0.1.4`

## [0.2.3](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.2...@availity/mui-page-header@0.2.3) (2023-11-22)

### Dependency Updates

- `mui-feedback` updated to version `0.1.3`

## [0.2.2](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.1...@availity/mui-page-header@0.2.2) (2023-11-21)

### Dependency Updates

- `mui-feedback` updated to version `0.1.2`

## [0.2.1](https://github.com/Availity/element/compare/@availity/mui-page-header@0.2.0...@availity/mui-page-header@0.2.1) (2023-11-21)

### Dependency Updates

- `mui-feedback` updated to version `0.1.1`

## [0.2.0](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.7...@availity/mui-page-header@0.2.0) (2023-11-21)

### Dependency Updates

- `mui-feedback` updated to version `0.1.0`

### Features

- **mui-page-header:** add feedback ([c4ae9cf](https://github.com/Availity/element/commit/c4ae9cff82c163c72818f8d015e103f10869cdd0))

## [0.1.7](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.6...@availity/mui-page-header@0.1.7) (2023-11-16)

### Dependency Updates

- `mui-breadcrumbs` updated to version `0.1.9`
- `mui-button` updated to version `0.5.1`
- `mui-link` updated to version `0.2.4`
- `mui-typography` updated to version `0.1.5`

## [0.1.6](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.5...@availity/mui-page-header@0.1.6) (2023-11-08)

### Dependency Updates

- `mui-button` updated to version `0.5.0`

## [0.1.5](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.4...@availity/mui-page-header@0.1.5) (2023-11-08)

### Dependency Updates

- `mui-breadcrumbs` updated to version `0.1.8`
- `mui-button` updated to version `0.4.5`
- `mui-divider` updated to version `0.3.4`
- `mui-link` updated to version `0.2.3`
- `mui-typography` updated to version `0.1.4`

## [0.1.4](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.3...@availity/mui-page-header@0.1.4) (2023-11-07)

## [0.1.3](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.2...@availity/mui-page-header@0.1.3) (2023-10-25)

### Bug Fixes

- **mui-page-header:** add top and bottom margin ([12586f8](https://github.com/Availity/element/commit/12586f85c83b4527e28fc695f3598d805f8c9fe0))

## [0.1.2](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.1...@availity/mui-page-header@0.1.2) (2023-10-06)

## [0.1.1](https://github.com/Availity/element/compare/@availity/mui-page-header@0.1.0...@availity/mui-page-header@0.1.1) (2023-09-07)

## 0.1.0 (2023-09-06)

### Features

- **mui-page-header:** add PageHeader package ([8401f4b](https://github.com/Availity/element/commit/8401f4ba1ca200824b0542d411ed9d0496bad6ae))
