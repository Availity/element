# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [3.1.0](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.6...@availity/mui-feedback@3.1.0) (2026-12-18)

### Dependency Updates

* `@availity/mock` updated to version `3.0.6`

### Features

* add additionalAnalytics support to feedback and page-header ([9e8534e](https://github.com/Availity/element/commit/9e8534e48ac8832514678e71416fe0bf0a8a28a8))
* addressed the review comments ([cc23133](https://github.com/Availity/element/commit/cc2313390ca6181b776c4b8e3734be665fc2f8b4))


### Bug Fixes

* address PR review comments - tests, PHI warning, type dedup ([938eebf](https://github.com/Availity/element/commit/938eebfa61057b50fdcb3e91d588e6e264a3f319))

## [3.0.6](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.5...@availity/mui-feedback@3.0.6) (2026-10-01)

### Dependency Updates

* `mui-form-utils` updated to version `3.0.5`
* `mui-textfield` updated to version `3.0.5`
## [3.0.5](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.4...@availity/mui-feedback@3.0.5) (2026-09-22)

### Dependency Updates

* `mui-form-utils` updated to version `3.0.4`
* `mui-textfield` updated to version `3.0.4`

### Bug Fixes

* dep alignment, type fixes, treeshaking, and testing-library types ([f955b74](https://github.com/Availity/element/commit/f955b74ad9af76989c49372d3cfacae711c29c9c))

## [3.0.4](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.3...@availity/mui-feedback@3.0.4) (2026-09-17)

### Dependency Updates

* `mui-button` updated to version `3.0.3`
* `mui-form-utils` updated to version `3.0.3`
* `mui-icon` updated to version `3.0.3`
* `mui-layout` updated to version `3.0.3`
* `mui-popover` updated to version `3.0.3`
* `mui-textfield` updated to version `3.0.3`
* `mui-toggle-button` updated to version `3.0.3`
* `mui-typography` updated to version `3.0.3`
## [3.0.3](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.2...@availity/mui-feedback@3.0.3) (2026-09-15)

### Dependency Updates

* `mui-form-utils` updated to version `3.0.2`
* `mui-textfield` updated to version `3.0.2`
## [3.0.2](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.1...@availity/mui-feedback@3.0.2) (2026-09-14)

### Dependency Updates

* `mui-button` updated to version `3.0.1`
* `mui-form-utils` updated to version `3.0.1`
* `mui-textfield` updated to version `3.0.1`
## [3.0.1](https://github.com/Availity/element/compare/@availity/mui-feedback@3.0.0...@availity/mui-feedback@3.0.1) (2026-06-24)

## [3.0.0](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.6...@availity/mui-feedback@3.0.0) (2026-06-16)

### Dependency Updates

* `mui-button` updated to version `2.0.6`
* `mui-form-utils` updated to version `2.0.6`
* `mui-icon` updated to version `2.0.6`
* `mui-layout` updated to version `2.0.6`
* `mui-popover` updated to version `2.0.6`
* `mui-textfield` updated to version `2.0.6`
* `mui-toggle-button` updated to version `2.0.6`
* `mui-typography` updated to version `2.0.6`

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

## [2.0.6](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.5...@availity/mui-feedback@2.0.6) (2026-05-27)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.5`
* `mui-textfield` updated to version `2.0.5`
## [2.0.5](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.4...@availity/mui-feedback@2.0.5) (2026-03-03)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.4`
* `mui-textfield` updated to version `2.0.4`
## [2.0.4](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.3...@availity/mui-feedback@2.0.4) (2026-02-10)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.3`
* `mui-textfield` updated to version `2.0.3`
## [2.0.3](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.2...@availity/mui-feedback@2.0.3) (2026-02-02)

### Dependency Updates

* `mui-button` updated to version `2.0.2`
* `mui-form-utils` updated to version `2.0.2`
* `mui-icon` updated to version `2.0.2`
* `mui-textfield` updated to version `2.0.2`
* `mui-toggle-button` updated to version `2.0.2`
## [2.0.2](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.1...@availity/mui-feedback@2.0.2) (2025-12-09)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.1`
* `mui-textfield` updated to version `2.0.1`
## [2.0.1](https://github.com/Availity/element/compare/@availity/mui-feedback@2.0.0...@availity/mui-feedback@2.0.1) (2025-12-03)

### Dependency Updates

* `mui-button` updated to version `2.0.0`
* `mui-form-utils` updated to version `2.0.0`
* `mui-icon` updated to version `2.0.0`
* `mui-layout` updated to version `2.0.0`
* `mui-popover` updated to version `2.0.0`
* `mui-textfield` updated to version `2.0.0`
* `mui-toggle-button` updated to version `2.0.0`
* `mui-typography` updated to version `2.0.0`
## [2.0.0](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.16...@availity/mui-feedback@2.0.0) (2025-11-17)

### Dependency Updates

* `mui-button` updated to version `1.0.16`
* `mui-form-utils` updated to version `1.0.16`
* `mui-icon` updated to version `1.0.16`
* `mui-layout` updated to version `1.0.16`
* `mui-popover` updated to version `1.0.16`
* `mui-textfield` updated to version `1.0.16`
* `mui-toggle-button` updated to version `1.0.16`
* `mui-typography` updated to version `1.0.16`

### ⚠ BREAKING CHANGES

* @mui/material upgraded to v7
* @mui/x-* upgraded to v8
* react upgraded to v19

### Features

* upgrade material and react dependencies ([51602a4](https://github.com/Availity/element/commit/51602a48c5304db6f61e2c7e772c9a3a4aa3f65c))

## [1.0.16](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.15...@availity/mui-feedback@1.0.16) (2025-10-30)

### Dependency Updates

* `mui-button` updated to version `1.0.15`
* `mui-form-utils` updated to version `1.0.15`
* `mui-icon` updated to version `1.0.15`
* `mui-layout` updated to version `1.0.15`
* `mui-popover` updated to version `1.0.15`
* `mui-textfield` updated to version `1.0.15`
* `mui-toggle-button` updated to version `1.0.15`
* `mui-typography` updated to version `1.0.15`
## [1.0.15](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.14...@availity/mui-feedback@1.0.15) (2025-05-29)

### Dependency Updates

* `mui-form-utils` updated to version `1.0.14`
* `mui-textfield` updated to version `1.0.14`
## [1.0.14](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.13...@availity/mui-feedback@1.0.14) (2025-05-12)

### Dependency Updates

* `mui-textfield` updated to version `1.0.13`
## [1.0.13](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.12...@availity/mui-feedback@1.0.13) (2025-04-30)

### Dependency Updates

* `mui-button` updated to version `1.0.12`
* `mui-form-utils` updated to version `1.0.12`
* `mui-icon` updated to version `1.0.12`
* `mui-textfield` updated to version `1.0.12`
* `mui-toggle-button` updated to version `1.0.12`
## [1.0.12](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.11...@availity/mui-feedback@1.0.12) (2025-04-28)

### Dependency Updates

* `mui-form-utils` updated to version `1.0.11`
* `mui-textfield` updated to version `1.0.11`
## [1.0.11](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.10...@availity/mui-feedback@1.0.11) (2025-04-24)

### Dependency Updates

* `mui-form-utils` updated to version `1.0.10`
* `mui-textfield` updated to version `1.0.10`
## [1.0.10](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.9...@availity/mui-feedback@1.0.10) (2025-04-21)

### Dependency Updates

* `mui-button` updated to version `1.0.9`
* `mui-form-utils` updated to version `1.0.9`
* `mui-textfield` updated to version `1.0.9`
## [1.0.9](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.8...@availity/mui-feedback@1.0.9) (2025-04-14)

### Dependency Updates

* `mui-form-utils` updated to version `1.0.8`
* `mui-textfield` updated to version `1.0.8`
## [1.0.8](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.7...@availity/mui-feedback@1.0.8) (2025-04-14)

### Dependency Updates

* `mui-button` updated to version `1.0.7`
* `mui-form-utils` updated to version `1.0.7`
* `mui-textfield` updated to version `1.0.7`
## [1.0.7](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.6...@availity/mui-feedback@1.0.7) (2025-04-11)

### Dependency Updates

* `mui-button` updated to version `1.0.6`
* `mui-form-utils` updated to version `1.0.6`
* `mui-icon` updated to version `1.0.6`
* `mui-layout` updated to version `1.0.6`
* `mui-popover` updated to version `1.0.6`
* `mui-textfield` updated to version `1.0.6`
* `mui-toggle-button` updated to version `1.0.6`
* `mui-typography` updated to version `1.0.6`
## [1.0.6](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.5...@availity/mui-feedback@1.0.6) (2025-04-09)

### Dependency Updates

* `mui-form-utils` updated to version `1.0.5`
* `mui-textfield` updated to version `1.0.5`
## [1.0.5](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.4...@availity/mui-feedback@1.0.5) (2025-04-08)

### Dependency Updates

* `mui-button` updated to version `1.0.4`
* `mui-form-utils` updated to version `1.0.4`
* `mui-textfield` updated to version `1.0.4`
## [1.0.4](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.3...@availity/mui-feedback@1.0.4) (2025-04-04)

### Dependency Updates

* `mui-textfield` updated to version `1.0.3`
## [1.0.3](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.2...@availity/mui-feedback@1.0.3) (2025-03-27)

### Dependency Updates

* `mui-textfield` updated to version `1.0.2`
## [1.0.2](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.1...@availity/mui-feedback@1.0.2) (2025-03-21)

### Dependency Updates

* `mui-form-utils` updated to version `1.0.1`
* `mui-textfield` updated to version `1.0.1`
## [1.0.1](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.0...@availity/mui-feedback@1.0.1) (2025-03-07)

### Dependency Updates

* `mui-button` updated to version `1.0.0`
* `mui-form-utils` updated to version `1.0.0`
* `mui-icon` updated to version `1.0.0`
* `mui-layout` updated to version `1.0.0`
* `mui-popover` updated to version `1.0.0`
* `mui-textfield` updated to version `1.0.0`
* `mui-toggle-button` updated to version `1.0.0`
* `mui-typography` updated to version `1.0.0`
## [1.0.0](https://github.com/Availity/element/compare/@availity/mui-feedback@1.0.0-alpha.0...@availity/mui-feedback@1.0.0) (2025-02-25)

### Dependency Updates

* `mui-button` updated to version `0.4.1`
* `mui-form-utils` updated to version `0.4.1`
* `mui-icon` updated to version `0.4.1`
* `mui-layout` updated to version `0.4.1`
* `mui-popover` updated to version `0.4.1`
* `mui-textfield` updated to version `0.4.1`
* `mui-toggle-button` updated to version `0.4.1`
* `mui-typography` updated to version `0.4.1`

### ⚠ BREAKING CHANGES

* upgrade to @mui/material v6

### Miscellaneous Chores

* element v1 release ([a6e3567](https://github.com/Availity/element/commit/a6e35671185b9f13d25c7a39c4488ecb8774633e))

## [1.0.0-alpha.0](https://github.com/Availity/element/compare/@availity/mui-feedback@0.4.1...@availity/mui-feedback@1.0.0-alpha.0) (2025-02-24)


### ⚠ BREAKING CHANGES

* upgraded to @mui/material v6
* **element:** upgraded to @mui/material v6

### Features

* **element:** upgrade to @mui/material v6 ([cb958bb](https://github.com/Availity/element/commit/cb958bba99a4f1ee6dab323f0ff54b69e6fd3493))
* upgrade @mui/material ([571453a](https://github.com/Availity/element/commit/571453a34b21c344594ab4c03bc497d19aba942b))
* upgrade to MUI v6 ([7febd6f](https://github.com/Availity/element/commit/7febd6fd4fd58e87e1c97a832cea3b4595a35d58))


### Bug Fixes

* **mui-feedback:** cleanup FormButton styling ([2245012](https://github.com/Availity/element/commit/224501284abf5d5120ce14a34bd11e608af5ad62))

## [0.4.1](https://github.com/Availity/element/compare/@availity/mui-feedback@0.4.0...@availity/mui-feedback@0.4.1) (2025-02-18)

### Dependency Updates

* `mui-form-utils` updated to version `0.4.0`
* `mui-textfield` updated to version `0.4.0`
## [0.4.0](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.8...@availity/mui-feedback@0.4.0) (2025-02-04)

### Dependency Updates

* `mui-button` updated to version `0.3.8`
* `mui-form-utils` updated to version `0.3.8`
* `mui-icon` updated to version `0.3.8`
* `mui-popover` updated to version `0.3.8`
* `mui-textfield` updated to version `0.3.8`
* `mui-toggle-button` updated to version `0.3.8`
* `mui-typography` updated to version `0.3.8`

### Features

* configure package.json to allow esm to be used ([5a5393d](https://github.com/Availity/element/commit/5a5393de761f52608e714dd94a05106937dd95db))

## [0.3.8](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.7...@availity/mui-feedback@0.3.8) (2025-01-27)

### Dependency Updates

* `mui-button` updated to version `0.3.7`
* `mui-form-utils` updated to version `0.3.7`
* `mui-icon` updated to version `0.3.7`
* `mui-textfield` updated to version `0.3.7`
* `mui-toggle-button` updated to version `0.3.7`
## [0.3.7](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.6...@availity/mui-feedback@0.3.7) (2025-01-22)

### Dependency Updates

* `mui-button` updated to version `0.3.6`
* `mui-form-utils` updated to version `0.3.6`
* `mui-icon` updated to version `0.3.6`
* `mui-textfield` updated to version `0.3.6`
* `mui-toggle-button` updated to version `0.3.6`
## [0.3.6](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.5...@availity/mui-feedback@0.3.6) (2025-01-08)

### Dependency Updates

* `mui-form-utils` updated to version `0.3.5`
* `mui-textfield` updated to version `0.3.5`
## [0.3.5](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.4...@availity/mui-feedback@0.3.5) (2025-01-06)

### Dependency Updates

* `mui-button` updated to version `0.3.4`
* `mui-form-utils` updated to version `0.3.4`
* `mui-icon` updated to version `0.3.4`
* `mui-textfield` updated to version `0.3.4`
* `mui-toggle-button` updated to version `0.3.4`
## [0.3.4](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.3...@availity/mui-feedback@0.3.4) (2025-01-03)

### Dependency Updates

* `mui-button` updated to version `0.3.3`
* `mui-form-utils` updated to version `0.3.3`
* `mui-icon` updated to version `0.3.3`
* `mui-textfield` updated to version `0.3.3`
* `mui-toggle-button` updated to version `0.3.3`
## [0.3.3](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.2...@availity/mui-feedback@0.3.3) (2024-12-23)

### Dependency Updates

* `mui-form-utils` updated to version `0.3.2`
* `mui-textfield` updated to version `0.3.2`
## [0.3.2](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.1...@availity/mui-feedback@0.3.2) (2024-12-09)

### Dependency Updates

* `mui-button` updated to version `0.3.1`
* `mui-form-utils` updated to version `0.3.1`
* `mui-icon` updated to version `0.3.1`
* `mui-textfield` updated to version `0.3.1`
* `mui-toggle-button` updated to version `0.3.1`
## [0.3.1](https://github.com/Availity/element/compare/@availity/mui-feedback@0.3.0...@availity/mui-feedback@0.3.1) (2024-11-20)

### Dependency Updates

* `mui-form-utils` updated to version `0.3.0`
* `mui-textfield` updated to version `0.3.0`
## [0.3.0](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.12...@availity/mui-feedback@0.3.0) (2024-10-31)

### Dependency Updates

* `mui-button` updated to version `0.2.12`
* `mui-form-utils` updated to version `0.2.12`
* `mui-icon` updated to version `0.2.12`
* `mui-popover` updated to version `0.2.12`
* `mui-textfield` updated to version `0.2.12`
* `mui-toggle-button` updated to version `0.2.12`
* `mui-typography` updated to version `0.2.12`

### Features

* add FileSelector ([7ad1f7b](https://github.com/Availity/element/commit/7ad1f7bb364bbeb2048d2ff4c9b0a2b1a1e33777))

## [0.2.12](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.11...@availity/mui-feedback@0.2.12) (2024-10-25)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.11`
* `mui-textfield` updated to version `0.2.11`
## [0.2.11](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.10...@availity/mui-feedback@0.2.11) (2024-10-18)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.10`
* `mui-textfield` updated to version `0.2.10`
## [0.2.10](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.9...@availity/mui-feedback@0.2.10) (2024-10-01)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.9`
* `mui-textfield` updated to version `0.2.9`
## [0.2.9](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.8...@availity/mui-feedback@0.2.9) (2024-09-20)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.8`
* `mui-textfield` updated to version `0.2.8`
## [0.2.8](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.7...@availity/mui-feedback@0.2.8) (2024-09-13)

## [0.2.7](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.6...@availity/mui-feedback@0.2.7) (2024-08-22)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.6`
* `mui-textfield` updated to version `0.2.6`
## [0.2.6](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.5...@availity/mui-feedback@0.2.6) (2024-08-16)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.5`
* `mui-textfield` updated to version `0.2.5`
## [0.2.5](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.4...@availity/mui-feedback@0.2.5) (2024-08-09)

## [0.2.4](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.3...@availity/mui-feedback@0.2.4) (2024-08-08)

### Dependency Updates

* `mui-button` updated to version `0.2.3`
* `mui-form-utils` updated to version `0.2.3`
* `mui-icon` updated to version `0.2.3`
* `mui-textfield` updated to version `0.2.3`
* `mui-toggle-button` updated to version `0.2.3`
## [0.2.3](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.2...@availity/mui-feedback@0.2.3) (2024-08-05)

### Dependency Updates

* `mui-button` updated to version `0.2.2`
* `mui-form-utils` updated to version `0.2.2`
* `mui-icon` updated to version `0.2.2`
* `mui-textfield` updated to version `0.2.2`
* `mui-toggle-button` updated to version `0.2.2`
## [0.2.2](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.1...@availity/mui-feedback@0.2.2) (2024-08-01)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.1`
* `mui-textfield` updated to version `0.2.1`
## [0.2.1](https://github.com/Availity/element/compare/@availity/mui-feedback@0.2.0...@availity/mui-feedback@0.2.1) (2024-07-22)

### Dependency Updates

* `mui-button` updated to version `0.2.0`
* `mui-form-utils` updated to version `0.2.0`
* `mui-icon` updated to version `0.2.0`
* `mui-textfield` updated to version `0.2.0`
* `mui-toggle-button` updated to version `0.2.0`
## [0.2.0](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.32...@availity/mui-feedback@0.2.0) (2024-07-22)


### Features

* **mui-feedback:** use avLogMessagesApiV2 for logging ([b549b87](https://github.com/Availity/element/commit/b549b87d0c8887dfcff8d57e8c5c4a0bdceab8a4))

## [0.1.32](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.31...@availity/mui-feedback@0.1.32) (2024-07-19)

### Dependency Updates

* `mui-form-utils` updated to version `0.1.31`
* `mui-textfield` updated to version `0.1.31`
## [0.1.31](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.30...@availity/mui-feedback@0.1.31) (2024-06-27)

### Dependency Updates

* `mui-form-utils` updated to version `0.1.30`
* `mui-textfield` updated to version `0.1.30`
## [0.1.30](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.29...@availity/mui-feedback@0.1.30) (2024-06-14)

### Dependency Updates

* `mui-form-utils` updated to version `0.1.29`
* `mui-popover` updated to version `0.1.29`
* `mui-textfield` updated to version `0.1.29`
* `mui-typography` updated to version `0.1.29`
## [0.1.29](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.28...@availity/mui-feedback@0.1.29) (2024-05-17)

### Dependency Updates

* `mui-form-utils` updated to version `0.1.28`
* `mui-textfield` updated to version `0.1.28`
## [0.1.28](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.27...@availity/mui-feedback@0.1.28) (2024-05-15)

### Dependency Updates

* `mui-form-utils` updated to version `0.1.27`
* `mui-textfield` updated to version `0.1.27`
## [0.1.27](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.26...@availity/mui-feedback@0.1.27) (2024-04-19)

### Dependency Updates

* `mui-button` updated to version `0.1.26`
* `mui-form-utils` updated to version `0.1.26`
* `mui-icon` updated to version `0.1.26`
* `mui-popover` updated to version `0.1.26`
* `mui-textfield` updated to version `0.1.26`
* `mui-toggle-button` updated to version `0.1.26`
* `mui-typography` updated to version `0.1.26`
## [0.1.26](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.25...@availity/mui-feedback@0.1.26) (2024-04-15)

### Dependency Updates

* `mui-button` updated to version `0.6.6`
* `mui-form-utils` updated to version `0.10.2`
* `mui-textfield` updated to version `0.5.16`
## [0.1.25](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.24...@availity/mui-feedback@0.1.25) (2024-04-05)

## [0.1.24](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.23...@availity/mui-feedback@0.1.24) (2024-04-04)

### Dependency Updates

* `mui-button` updated to version `0.6.5`
* `mui-form-utils` updated to version `0.10.1`
* `mui-icon` updated to version `0.8.1`
* `mui-popover` updated to version `0.1.3`
* `mui-textfield` updated to version `0.5.15`
* `mui-toggle-button` updated to version `0.1.9`
* `mui-typography` updated to version `0.1.7`

### Performance Improvements

* **mui-feedback:** use path imports for material deps ([3a98658](https://github.com/Availity/element/commit/3a98658b0086a22d466e9c3e1ee60abbd2ca830c))

## [0.1.23](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.22...@availity/mui-feedback@0.1.23) (2024-03-22)

### Dependency Updates

* `mui-form-utils` updated to version `0.10.0`
* `mui-textfield` updated to version `0.5.14`
## [0.1.22](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.21...@availity/mui-feedback@0.1.22) (2024-03-15)

### Dependency Updates

* `mui-button` updated to version `0.6.4`
* `mui-form-utils` updated to version `0.9.8`
* `mui-icon` updated to version `0.8.0`
* `mui-textfield` updated to version `0.5.13`
## [0.1.21](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.20...@availity/mui-feedback@0.1.21) (2024-02-22)

### Dependency Updates

* `mui-button` updated to version `0.6.3`
* `mui-form-utils` updated to version `0.9.7`
* `mui-icon` updated to version `0.7.5`
* `mui-textfield` updated to version `0.5.12`
## [0.1.20](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.19...@availity/mui-feedback@0.1.20) (2024-02-20)

### Dependency Updates

* `mui-button` updated to version `0.6.2`
* `mui-form-utils` updated to version `0.9.6`
* `mui-icon` updated to version `0.7.4`
* `mui-popover` updated to version `0.1.2`
* `mui-textfield` updated to version `0.5.11`
* `mui-toggle-button` updated to version `0.1.8`
* `mui-typography` updated to version `0.1.6`
## [0.1.19](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.18...@availity/mui-feedback@0.1.19) (2024-02-06)

## [0.1.18](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.17...@availity/mui-feedback@0.1.18) (2024-01-31)

### Dependency Updates

- `mui-form-utils` updated to version `0.9.5`
- `mui-textfield` updated to version `0.5.10`

## [0.1.17](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.16...@availity/mui-feedback@0.1.17) (2024-01-25)

### Dependency Updates

- `mui-form-utils` updated to version `0.9.4`
- `mui-textfield` updated to version `0.5.9`

## [0.1.16](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.15...@availity/mui-feedback@0.1.16) (2024-01-12)

### Dependency Updates

- `mui-button` updated to version `0.6.1`
- `mui-form-utils` updated to version `0.9.3`
- `mui-textfield` updated to version `0.5.8`

## [0.1.15](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.14...@availity/mui-feedback@0.1.15) (2024-01-12)

### Dependency Updates

- `mui-form-utils` updated to version `0.9.2`
- `mui-textfield` updated to version `0.5.7`

## [0.1.14](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.13...@availity/mui-feedback@0.1.14) (2024-01-09)

### Dependency Updates

- `mui-form-utils` updated to version `0.9.1`
- `mui-textfield` updated to version `0.5.6`

## [0.1.13](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.12...@availity/mui-feedback@0.1.13) (2023-12-27)

### Dependency Updates

- `mui-form-utils` updated to version `0.9.0`
- `mui-textfield` updated to version `0.5.5`

### Bug Fixes

- **mui-block-ui:** merge main branch ([8ec0ca6](https://github.com/Availity/element/commit/8ec0ca617a5b279f3657122e2c7c6b20281e3ebc))

## [0.1.12](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.11...@availity/mui-feedback@0.1.12) (2023-12-21)

### Dependency Updates

- `mui-form-utils` updated to version `0.8.1`
- `mui-textfield` updated to version `0.5.4`

## [0.1.11](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.10...@availity/mui-feedback@0.1.11) (2023-12-15)

### Dependency Updates

- `mui-form-utils` updated to version `0.8.0`
- `mui-textfield` updated to version `0.5.3`

## [0.1.10](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.9...@availity/mui-feedback@0.1.10) (2023-12-14)

### Dependency Updates

- `mui-form-utils` updated to version `0.7.2`
- `mui-textfield` updated to version `0.5.2`

## [0.1.9](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.8...@availity/mui-feedback@0.1.9) (2023-12-14)

### Dependency Updates

- `mui-form-utils` updated to version `0.7.1`
- `mui-textfield` updated to version `0.5.1`

## [0.1.8](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.7...@availity/mui-feedback@0.1.8) (2023-12-14)

### Dependency Updates

- `mui-form-utils` updated to version `0.7.0`
- `mui-textfield` updated to version `0.5.0`

## [0.1.7](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.6...@availity/mui-feedback@0.1.7) (2023-12-13)

## [0.1.6](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.5...@availity/mui-feedback@0.1.6) (2023-12-04)

### Dependency Updates

- `mui-button` updated to version `0.6.0`
- `mui-form-utils` updated to version `0.6.2`
- `mui-textfield` updated to version `0.4.3`

## [0.1.5](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.4...@availity/mui-feedback@0.1.5) (2023-11-28)

### Dependency Updates

- `mui-textfield` updated to version `0.4.2`

## [0.1.4](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.3...@availity/mui-feedback@0.1.4) (2023-11-27)

### Dependency Updates

- `mui-form-utils` updated to version `0.6.1`
- `mui-textfield` updated to version `0.4.1`

## [0.1.3](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.2...@availity/mui-feedback@0.1.3) (2023-11-22)

### Dependency Updates

- `mui-form-utils` updated to version `0.6.0`
- `mui-textfield` updated to version `0.4.0`

## [0.1.2](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.1...@availity/mui-feedback@0.1.2) (2023-11-21)

### Dependency Updates

- `mui-toggle-button` updated to version `0.1.7`

## [0.1.1](https://github.com/Availity/element/compare/@availity/mui-feedback@0.1.0...@availity/mui-feedback@0.1.1) (2023-11-21)

## 0.1.0 (2023-11-21)

### Dependency Updates

- `mui-button` updated to version `0.5.1`
- `mui-icon` updated to version `0.7.3`
- `mui-popover` updated to version `0.1.1`
- `mui-textfield` updated to version `0.3.3`
- `mui-toggle-button` updated to version `0.1.6`
- `mui-form-utils` updated to version `0.5.4`
- `mui-typography` updated to version `0.1.5`

### Features

- **mui-feedback:** initial commit ([2362d7f](https://github.com/Availity/element/commit/2362d7f892274f6260d4814fd8b19b85d8e4fe70))
- **mui-page-header:** add feedback ([c4ae9cf](https://github.com/Availity/element/commit/c4ae9cff82c163c72818f8d015e103f10869cdd0))
