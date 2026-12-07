# Changelog

This file was generated using [@jscutlery/semver](https://github.com/jscutlery/semver).

## [3.2.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.2.1...@availity/mui-file-selector@3.2.2) (2026-12-07)


### Bug Fixes

* **mui-file-selector:** force rebuild to include isTechnicalError in dist EPOS-3585 ([471bb76](https://github.com/Availity/element/commit/471bb76b8e297e1886210bb355e6b016fe59f0db)), closes [#962](https://github.com/Availity/element/issues/962)

## [3.2.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.2.0...@availity/mui-file-selector@3.2.1) (2026-12-04)


### Bug Fixes

* **mui-file-selector:** show generic error instead of stack traces for upload failures ([32dc54a](https://github.com/Availity/element/commit/32dc54aed7dce4cce017475bb027879d8d0c5098))
* **mui-file-selector:** use blocklist approach for technical errors ([26d9d98](https://github.com/Availity/element/commit/26d9d98c9a04461fd6a9fc560d907d2b35a80648))

## [3.2.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.1.0...@availity/mui-file-selector@3.2.0) (2026-11-23)


### Features

* **mui-file-selector:** add customHeaderMessage to fileSelector ([166c02a](https://github.com/Availity/element/commit/166c02a8f2022028c35c040b0b5edf3e71dea759))

## [3.1.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.0.5...@availity/mui-file-selector@3.1.0) (2026-11-04)


### Features

* **mui-file-selector:** add getErrorMessage prop and improve error handling ([5ca9a36](https://github.com/Availity/element/commit/5ca9a36d9295dd53e14fc76ced9a25e65aadd43f))

## [3.0.5](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.0.4...@availity/mui-file-selector@3.0.5) (2026-10-01)

### Dependency Updates

* `mui-form-utils` updated to version `3.0.4`
* `mui-list` updated to version `3.0.4`
* `mui-dialog` updated to version `3.0.4`
* `mui-textfield` updated to version `3.0.4`
## [3.0.4](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.0.3...@availity/mui-file-selector@3.0.4) (2026-09-22)

### Dependency Updates

* `mui-form-utils` updated to version `3.0.3`
* `mui-list` updated to version `3.0.3`
* `mui-dialog` updated to version `3.0.3`
* `mui-textfield` updated to version `3.0.3`

### Bug Fixes

* dep alignment, type fixes, treeshaking, and testing-library types ([f955b74](https://github.com/Availity/element/commit/f955b74ad9af76989c49372d3cfacae711c29c9c))

## [3.0.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.0.2...@availity/mui-file-selector@3.0.3) (2026-09-17)

### Dependency Updates

* `mui-paper` updated to version `3.0.2`
* `mui-alert` updated to version `3.0.2`
* `mui-button` updated to version `3.0.2`
* `mui-divider` updated to version `3.0.2`
* `mui-form-utils` updated to version `3.0.2`
* `mui-icon` updated to version `3.0.2`
* `mui-layout` updated to version `3.0.2`
* `mui-list` updated to version `3.0.2`
* `mui-progress` updated to version `3.0.2`
* `mui-typography` updated to version `3.0.2`
* `mui-dialog` updated to version `3.0.2`
* `mui-textfield` updated to version `3.0.2`
## [3.0.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.0.1...@availity/mui-file-selector@3.0.2) (2026-09-15)

### Dependency Updates

* `mui-form-utils` updated to version `3.0.1`
* `mui-list` updated to version `3.0.1`
* `mui-dialog` updated to version `3.0.1`
* `mui-textfield` updated to version `3.0.1`
## [3.0.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@3.0.0...@availity/mui-file-selector@3.0.1) (2026-09-14)

### Dependency Updates

* `mui-alert` updated to version `3.0.0`
* `mui-button` updated to version `3.0.0`
* `mui-form-utils` updated to version `3.0.0`
* `mui-list` updated to version `3.0.0`
* `mui-dialog` updated to version `3.0.0`
* `mui-textfield` updated to version `3.0.0`
## [3.0.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.6...@availity/mui-file-selector@3.0.0) (2026-06-16)

### Dependency Updates

* `mui-paper` updated to version `2.0.6`
* `mui-alert` updated to version `2.0.6`
* `mui-button` updated to version `2.0.6`
* `mui-divider` updated to version `2.0.6`
* `mui-form-utils` updated to version `2.0.6`
* `mui-icon` updated to version `2.0.6`
* `mui-layout` updated to version `2.0.6`
* `mui-list` updated to version `2.0.6`
* `mui-progress` updated to version `2.0.6`
* `mui-typography` updated to version `2.0.6`
* `mui-dialog` updated to version `2.0.6`
* `mui-textfield` updated to version `2.0.6`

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

## [2.0.6](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.5...@availity/mui-file-selector@2.0.6) (2026-05-27)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.5`
* `mui-list` updated to version `2.0.5`
* `mui-dialog` updated to version `2.0.5`
* `mui-textfield` updated to version `2.0.5`
## [2.0.5](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.4...@availity/mui-file-selector@2.0.5) (2026-03-03)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.4`
* `mui-list` updated to version `2.0.4`
* `mui-dialog` updated to version `2.0.4`
* `mui-textfield` updated to version `2.0.4`
## [2.0.4](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.3...@availity/mui-file-selector@2.0.4) (2026-02-10)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.3`
* `mui-list` updated to version `2.0.3`
* `mui-dialog` updated to version `2.0.3`
* `mui-textfield` updated to version `2.0.3`
## [2.0.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.2...@availity/mui-file-selector@2.0.3) (2026-02-02)

### Dependency Updates

* `mui-alert` updated to version `2.0.2`
* `mui-button` updated to version `2.0.2`
* `mui-form-utils` updated to version `2.0.2`
* `mui-icon` updated to version `2.0.2`
* `mui-list` updated to version `2.0.2`
* `mui-progress` updated to version `2.0.2`
* `mui-dialog` updated to version `2.0.2`
* `mui-textfield` updated to version `2.0.2`
## [2.0.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.1...@availity/mui-file-selector@2.0.2) (2025-12-09)

### Dependency Updates

* `mui-form-utils` updated to version `2.0.1`
* `mui-list` updated to version `2.0.1`
* `mui-dialog` updated to version `2.0.1`
* `mui-textfield` updated to version `2.0.1`
## [2.0.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@2.0.0...@availity/mui-file-selector@2.0.1) (2025-12-03)

### Dependency Updates

* `mui-paper` updated to version `2.0.0`
* `mui-alert` updated to version `2.0.0`
* `mui-button` updated to version `2.0.0`
* `mui-divider` updated to version `2.0.0`
* `mui-form-utils` updated to version `2.0.0`
* `mui-icon` updated to version `2.0.0`
* `mui-layout` updated to version `2.0.0`
* `mui-list` updated to version `2.0.0`
* `mui-progress` updated to version `2.0.0`
* `mui-typography` updated to version `2.0.0`
* `mui-dialog` updated to version `2.0.0`
* `mui-textfield` updated to version `2.0.0`
## [2.0.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.9.1...@availity/mui-file-selector@2.0.0) (2025-11-17)

### Dependency Updates

* `mui-paper` updated to version `1.9.1`
* `mui-alert` updated to version `1.9.1`
* `mui-button` updated to version `1.9.1`
* `mui-divider` updated to version `1.9.1`
* `mui-form-utils` updated to version `1.9.1`
* `mui-icon` updated to version `1.9.1`
* `mui-layout` updated to version `1.9.1`
* `mui-list` updated to version `1.9.1`
* `mui-progress` updated to version `1.9.1`
* `mui-typography` updated to version `1.9.1`
* `mui-dialog` updated to version `1.9.1`
* `mui-textfield` updated to version `1.9.1`

### ⚠ BREAKING CHANGES

* **mui-file-selector:** use cloud upload endpoint by default
* @mui/material upgraded to v7
* @mui/x-* upgraded to v8
* react upgraded to v19

### Features

* **mui-file-selector:** set isCloud to true by default ([8d5c45a](https://github.com/Availity/element/commit/8d5c45ae3a55865ef4b943d3e7f2dff2a61c868d))
* upgrade material and react dependencies ([51602a4](https://github.com/Availity/element/commit/51602a48c5304db6f61e2c7e772c9a3a4aa3f65c))

## [1.9.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.9.0...@availity/mui-file-selector@1.9.1) (2025-10-30)

### Dependency Updates

* `mui-paper` updated to version `1.9.0`
* `mui-alert` updated to version `1.9.0`
* `mui-button` updated to version `1.9.0`
* `mui-divider` updated to version `1.9.0`
* `mui-form-utils` updated to version `1.9.0`
* `mui-icon` updated to version `1.9.0`
* `mui-layout` updated to version `1.9.0`
* `mui-list` updated to version `1.9.0`
* `mui-progress` updated to version `1.9.0`
* `mui-typography` updated to version `1.9.0`
* `mui-dialog` updated to version `1.9.0`
* `mui-textfield` updated to version `1.9.0`
## [1.9.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.8.1...@availity/mui-file-selector@1.9.0) (2025-09-24)


### Features

* **mui-file-selector:** disable FilePickerBtn when max files is reached ([06f1764](https://github.com/Availity/element/commit/06f176448192e89088e760c762b37b469ac39e95))

## [1.8.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.8.0...@availity/mui-file-selector@1.8.1) (2025-06-16)


### Bug Fixes

* **mui-file-selector:** ensure allowedFileTypes and allowedFileNameCharacters validation ([bb0f3ea](https://github.com/Availity/element/commit/bb0f3eaa1dcab2e82f5037f534e959321366701a))

## [1.8.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.7.1...@availity/mui-file-selector@1.8.0) (2025-06-16)


### Features

* **mui-file-selector:** add maxTotalSize check to FileSelector ([03f78d6](https://github.com/Availity/element/commit/03f78d674243a76cc6d3e65a20b6e8ce3a46b8ca))
* **mui-file-selector:** add maxTotalSize check to FileSelector ([802e2ae](https://github.com/Availity/element/commit/802e2ae502aa8727037e2998849acf01a6ea0382))
* **mui-file-selector:** add maxTotalSize check to FileSelector2 ([ccd0cfa](https://github.com/Availity/element/commit/ccd0cfa95610d6e354402a3fa698b63b6659644c))


### Bug Fixes

* **mui-file-selector:** ensure only the maximum amount of files are uploaded ([5d80d2b](https://github.com/Availity/element/commit/5d80d2b046ea928ea432d7f269d1bfc99dd43782))

## [1.7.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.7.0...@availity/mui-file-selector@1.7.1) (2025-05-30)


### Bug Fixes

* **mui-file-selector:** add back missing react-query dependency [#773](https://github.com/Availity/element/issues/773) ([9331a6c](https://github.com/Availity/element/commit/9331a6ca2e2ec721c2dac53c49900f89649f271a))

## [1.7.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.6...@availity/mui-file-selector@1.7.0) (2025-05-29)

### Dependency Updates

* `mui-form-utils` updated to version `1.6.6`
* `mui-list` updated to version `1.6.6`
* `mui-dialog` updated to version `1.6.6`
* `mui-textfield` updated to version `1.6.6`

### Features

* **mui-file-selector:** update tests and remove unused deps ([46cc9c2](https://github.com/Availity/element/commit/46cc9c23c5d885ecff71e9f252ba080c6c336aed))
* set uploads in form context instead of files ([6d96ea9](https://github.com/Availity/element/commit/6d96ea900857b085ca3975f3e319091b6ba1d8c9))

## [1.6.6](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.5...@availity/mui-file-selector@1.6.6) (2025-05-12)

### Dependency Updates

* `mui-dialog` updated to version `1.6.5`
* `mui-textfield` updated to version `1.6.5`
## [1.6.5](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.4...@availity/mui-file-selector@1.6.5) (2025-04-30)

### Dependency Updates

* `mui-alert` updated to version `1.6.4`
* `mui-button` updated to version `1.6.4`
* `mui-form-utils` updated to version `1.6.4`
* `mui-icon` updated to version `1.6.4`
* `mui-list` updated to version `1.6.4`
* `mui-progress` updated to version `1.6.4`
* `mui-dialog` updated to version `1.6.4`
* `mui-textfield` updated to version `1.6.4`
## [1.6.4](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.3...@availity/mui-file-selector@1.6.4) (2025-04-28)

### Dependency Updates

* `mui-form-utils` updated to version `1.6.3`
* `mui-dialog` updated to version `1.6.3`
* `mui-textfield` updated to version `1.6.3`
## [1.6.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.2...@availity/mui-file-selector@1.6.3) (2025-04-25)


### Bug Fixes

* **mui-file-selector:** only throw too-many files rejection once ([3b3b22f](https://github.com/Availity/element/commit/3b3b22f8b34b73ee61be0501aba58f6adf54e3b0))

## [1.6.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.1...@availity/mui-file-selector@1.6.2) (2025-04-24)

### Dependency Updates

* `mui-form-utils` updated to version `1.6.1`
* `mui-dialog` updated to version `1.6.1`
* `mui-textfield` updated to version `1.6.1`
## [1.6.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.6.0...@availity/mui-file-selector@1.6.1) (2025-04-21)

### Dependency Updates

* `mui-alert` updated to version `1.6.0`
* `mui-button` updated to version `1.6.0`
* `mui-form-utils` updated to version `1.6.0`
* `mui-list` updated to version `1.6.0`
* `mui-dialog` updated to version `1.6.0`
* `mui-textfield` updated to version `1.6.0`
## [1.6.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.5.3...@availity/mui-file-selector@1.6.0) (2025-04-15)


### Features

* **mui-file-selector:** allow customSizeMessage and customTypesMessage ([378ccc0](https://github.com/Availity/element/commit/378ccc05fac7bc0e9086aafd4ad9aa9fdd5026de))

## [1.5.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.5.2...@availity/mui-file-selector@1.5.3) (2025-04-14)

### Dependency Updates

* `mui-form-utils` updated to version `1.5.2`
* `mui-dialog` updated to version `1.5.2`
* `mui-textfield` updated to version `1.5.2`
## [1.5.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.5.1...@availity/mui-file-selector@1.5.2) (2025-04-14)

### Dependency Updates

* `mui-alert` updated to version `1.5.1`
* `mui-button` updated to version `1.5.1`
* `mui-form-utils` updated to version `1.5.1`
* `mui-list` updated to version `1.5.1`
* `mui-dialog` updated to version `1.5.1`
* `mui-textfield` updated to version `1.5.1`
## [1.5.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.5.0...@availity/mui-file-selector@1.5.1) (2025-04-11)

### Dependency Updates

* `mui-paper` updated to version `1.5.0`
* `mui-alert` updated to version `1.5.0`
* `mui-button` updated to version `1.5.0`
* `mui-divider` updated to version `1.5.0`
* `mui-form-utils` updated to version `1.5.0`
* `mui-icon` updated to version `1.5.0`
* `mui-layout` updated to version `1.5.0`
* `mui-list` updated to version `1.5.0`
* `mui-progress` updated to version `1.5.0`
* `mui-typography` updated to version `1.5.0`
* `mui-dialog` updated to version `1.5.0`
* `mui-textfield` updated to version `1.5.0`
## [1.5.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.4.3...@availity/mui-file-selector@1.5.0) (2025-04-10)


### Features

* **mui-file-selector:** pass onChunkComplete method in usUpdateNav ([f2b5ec1](https://github.com/Availity/element/commit/f2b5ec1a97205c6f2a83f9f7b7a3abbad16d0eb6))

## [1.4.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.4.2...@availity/mui-file-selector@1.4.3) (2025-04-09)

### Dependency Updates

* `mui-form-utils` updated to version `1.4.2`
* `mui-dialog` updated to version `1.4.2`
* `mui-textfield` updated to version `1.4.2`
## [1.4.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.4.1...@availity/mui-file-selector@1.4.2) (2025-04-08)

### Dependency Updates

* `mui-alert` updated to version `1.4.1`
* `mui-button` updated to version `1.4.1`
* `mui-form-utils` updated to version `1.4.1`
* `mui-list` updated to version `1.4.1`
* `mui-dialog` updated to version `1.4.1`
* `mui-textfield` updated to version `1.4.1`
## [1.4.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.4.0...@availity/mui-file-selector@1.4.1) (2025-04-04)

### Dependency Updates

* `mui-dialog` updated to version `1.4.0`
* `mui-textfield` updated to version `1.4.0`
## [1.4.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.3.2...@availity/mui-file-selector@1.4.0) (2025-04-04)


### Features

* **mui-file-selector:** add onProgress to useUploadCore ([6bef795](https://github.com/Availity/element/commit/6bef7950f0e392fdbf7b395f45ed16562cda0295))

## [1.3.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.3.1...@availity/mui-file-selector@1.3.2) (2025-03-31)


### Bug Fixes

* **mui-file-selector:** check if upload is defined before attempting to render CustomRow ([26d22cc](https://github.com/Availity/element/commit/26d22cc44e18ac9c0fce9ea64c2d8d6c8a4cff47))
* **mui-file-selector:** update customFileRow type on FileSelector ([8020d04](https://github.com/Availity/element/commit/8020d045d68b744fddd21b8f4953a4fd63c551de))

## [1.3.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.3.0...@availity/mui-file-selector@1.3.1) (2025-03-27)

### Dependency Updates

* `mui-dialog` updated to version `1.3.0`
* `mui-textfield` updated to version `1.3.0`
## [1.3.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.2.1...@availity/mui-file-selector@1.3.0) (2025-03-24)


### Features

* **mui-file-selector:** error alert and file list style updates ([341f5c9](https://github.com/Availity/element/commit/341f5c90cab723f786908f88e72963a4e588f1ac))

## [1.2.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.2.0...@availity/mui-file-selector@1.2.1) (2025-03-21)

### Dependency Updates

* `mui-form-utils` updated to version `1.2.0`
* `mui-dialog` updated to version `1.2.0`
* `mui-textfield` updated to version `1.2.0`
## [1.2.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.1.2...@availity/mui-file-selector@1.2.0) (2025-03-13)


### Features

* **mui-file-selector:** add encrypted file support ([831383d](https://github.com/Availity/element/commit/831383d7c1470f0fbb086b40f268a60925268656))

## [1.1.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.1.1...@availity/mui-file-selector@1.1.2) (2025-03-12)

## [1.1.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.1.0...@availity/mui-file-selector@1.1.1) (2025-03-07)

### Dependency Updates

* `mui-paper` updated to version `1.1.0`
* `mui-alert` updated to version `1.1.0`
* `mui-button` updated to version `1.1.0`
* `mui-divider` updated to version `1.1.0`
* `mui-form-utils` updated to version `1.1.0`
* `mui-icon` updated to version `1.1.0`
* `mui-layout` updated to version `1.1.0`
* `mui-list` updated to version `1.1.0`
* `mui-progress` updated to version `1.1.0`
* `mui-typography` updated to version `1.1.0`
## [1.1.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.0.0...@availity/mui-file-selector@1.1.0) (2025-03-04)


### Features

* **mui-file-selector:** add ability to disable remove button on FileList ([df1f7f0](https://github.com/Availity/element/commit/df1f7f05016bf625208db18ee1d4ef96912abaac))


### Bug Fixes

* **mui-file-selector:** add ability to override file row ([5dd864b](https://github.com/Availity/element/commit/5dd864baf323fe879de6efda6b6176be09e058d0))
* **mui-file-selector:** add ability to toggle dropzone area ([2c80730](https://github.com/Availity/element/commit/2c807309f1e387a2531b56421f2d7e08d4c50e19))
* **mui-file-selector:** add exports ([c7c50d1](https://github.com/Availity/element/commit/c7c50d1a90bafa424f9758c191f25c1772cc945d))
* **mui-file-selector:** add metadata prop ([757b747](https://github.com/Availity/element/commit/757b747d66f6d2fe2414cf14e30ec72c33b1547e))
* **mui-file-selector:** add uploadOptions prop ([afaabe7](https://github.com/Availity/element/commit/afaabe7498535d40ea426a88c8c6d81701ff078e))
* **mui-file-selector:** display divider with OR on the FileSelector dropzone ([8f5fd5a](https://github.com/Availity/element/commit/8f5fd5a3a813a6244a4a72b6cd6878325c095d7a))
* **mui-file-selector:** fix bugs, add onDrop and validator props ([01d4257](https://github.com/Availity/element/commit/01d42570496797b080f5d5552e4cdaf2843d621b))
* **mui-file-selector:** fix spacing ([b9964bc](https://github.com/Availity/element/commit/b9964bc9446a7b2d2bc07f999a93cce4af524f3b))
* **mui-file-selector:** fix type and add docs ([704454f](https://github.com/Availity/element/commit/704454f7fde50ddb4154f287355026810dd152dc))
* **mui-file-selector:** fix unit test ([92f08fc](https://github.com/Availity/element/commit/92f08fc7c3e86e27d4436090ba2b781c2a26c024))
* **mui-file-selector:** fix unit test ([f892c12](https://github.com/Availity/element/commit/f892c1268bd20acdd2be7cc39eeb7f9dd7260f5e))
* **mui-file-selector:** fix unit test ([c4282c1](https://github.com/Availity/element/commit/c4282c1a93c1ef3ec5380aed09b02d07ce26dab1))
* **mui-file-selector:** remove form and make input standalone ([a6b6e81](https://github.com/Availity/element/commit/a6b6e81f5c4f8133676b5e07b58d208d2bf46a11))
* **mui-file-selector:** update query format ([0372a45](https://github.com/Availity/element/commit/0372a45864aadf42aa1c2e23aca132f7bea4ad23))

## [1.0.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@1.0.0-alpha.0...@availity/mui-file-selector@1.0.0) (2025-02-25)

### Dependency Updates

* `mui-paper` updated to version `0.3.3`
* `mui-alert` updated to version `0.3.3`
* `mui-button` updated to version `0.3.3`
* `mui-divider` updated to version `0.3.3`
* `mui-form-utils` updated to version `0.3.3`
* `mui-icon` updated to version `0.3.3`
* `mui-layout` updated to version `0.3.3`
* `mui-list` updated to version `0.3.3`
* `mui-progress` updated to version `0.3.3`
* `mui-typography` updated to version `0.3.3`

### ⚠ BREAKING CHANGES

* upgrade to @mui/material v6

### Miscellaneous Chores

* element v1 release ([a6e3567](https://github.com/Availity/element/commit/a6e35671185b9f13d25c7a39c4488ecb8774633e))

## [1.0.0-alpha.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.3.3...@availity/mui-file-selector@1.0.0-alpha.0) (2025-02-24)


### ⚠ BREAKING CHANGES

* upgraded to @mui/material v6
* **element:** upgraded to @mui/material v6

### Features

* **element:** upgrade to @mui/material v6 ([cb958bb](https://github.com/Availity/element/commit/cb958bba99a4f1ee6dab323f0ff54b69e6fd3493))
* upgrade @mui/material ([571453a](https://github.com/Availity/element/commit/571453a34b21c344594ab4c03bc497d19aba942b))

## [0.3.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.3.2...@availity/mui-file-selector@0.3.3) (2025-02-19)

### Dependency Updates

* `mui-progress` updated to version `0.3.2`
## [0.3.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.3.1...@availity/mui-file-selector@0.3.2) (2025-02-19)


### Bug Fixes

* update types and add docs ([c3f9f9e](https://github.com/Availity/element/commit/c3f9f9e1d0946ae5d0a03eab5b250ec47a0c3aab))

## [0.3.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.3.0...@availity/mui-file-selector@0.3.1) (2025-02-18)

### Dependency Updates

* `mui-form-utils` updated to version `0.3.0`
## [0.3.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.10...@availity/mui-file-selector@0.3.0) (2025-02-04)

### Dependency Updates

* `mui-paper` updated to version `0.2.10`
* `mui-alert` updated to version `0.2.10`
* `mui-button` updated to version `0.2.10`
* `mui-divider` updated to version `0.2.10`
* `mui-form-utils` updated to version `0.2.10`
* `mui-icon` updated to version `0.2.10`
* `mui-layout` updated to version `0.2.10`
* `mui-list` updated to version `0.2.10`
* `mui-progress` updated to version `0.2.10`
* `mui-typography` updated to version `0.2.10`

### Features

* configure package.json to allow esm to be used ([5a5393d](https://github.com/Availity/element/commit/5a5393de761f52608e714dd94a05106937dd95db))

## [0.2.10](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.9...@availity/mui-file-selector@0.2.10) (2025-01-27)

### Dependency Updates

* `mui-alert` updated to version `0.2.9`
* `mui-button` updated to version `0.2.9`
* `mui-form-utils` updated to version `0.2.9`
* `mui-icon` updated to version `0.2.9`
* `mui-list` updated to version `0.2.9`
* `mui-progress` updated to version `0.2.9`
## [0.2.9](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.8...@availity/mui-file-selector@0.2.9) (2025-01-22)

### Dependency Updates

* `mui-alert` updated to version `0.2.8`
* `mui-button` updated to version `0.2.8`
* `mui-form-utils` updated to version `0.2.8`
* `mui-icon` updated to version `0.2.8`
* `mui-list` updated to version `0.2.8`
* `mui-progress` updated to version `0.2.8`
## [0.2.8](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.7...@availity/mui-file-selector@0.2.8) (2025-01-10)


### Bug Fixes

* remove debug story ([091c909](https://github.com/Availity/element/commit/091c909acfb22464723dec19d6c258d30cd2ba8d))
* update FileList ([036e91c](https://github.com/Availity/element/commit/036e91cd37f89ef67d77d4782dced6ebf841dd5c))

## [0.2.7](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.6...@availity/mui-file-selector@0.2.7) (2025-01-08)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.6`
* `mui-list` updated to version `0.2.6`
## [0.2.6](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.5...@availity/mui-file-selector@0.2.6) (2025-01-08)


### Bug Fixes

* add hover border and fix accessibility ([7d8e7e4](https://github.com/Availity/element/commit/7d8e7e4136b266d42b3e453e57efe83f780a9e57))

## [0.2.5](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.4...@availity/mui-file-selector@0.2.5) (2025-01-07)


### Bug Fixes

* bump upload-core ([60dc9a3](https://github.com/Availity/element/commit/60dc9a38f27aa93098d593efcd20026b39a2b7d7))
* generate id before starting ([3514684](https://github.com/Availity/element/commit/3514684dfb9ca218d8d320c43235d4a0866d31a4))

## [0.2.4](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.3...@availity/mui-file-selector@0.2.4) (2025-01-06)

### Dependency Updates

* `mui-alert` updated to version `0.2.3`
* `mui-button` updated to version `0.2.3`
* `mui-form-utils` updated to version `0.2.3`
* `mui-icon` updated to version `0.2.3`
* `mui-list` updated to version `0.2.3`
* `mui-progress` updated to version `0.2.3`

### Bug Fixes

* add hover color ([5001b77](https://github.com/Availity/element/commit/5001b77407b26de13d44b3ac3e39f05224aacc08))
* various fixes for file selector ([26c651d](https://github.com/Availity/element/commit/26c651d7b8e89919fac335f233acbe528d10956a))

## [0.2.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.2...@availity/mui-file-selector@0.2.3) (2025-01-03)

### Dependency Updates

* `mui-alert` updated to version `0.2.2`
* `mui-button` updated to version `0.2.2`
* `mui-form-utils` updated to version `0.2.2`
* `mui-icon` updated to version `0.2.2`
* `mui-list` updated to version `0.2.2`
* `mui-progress` updated to version `0.2.2`
## [0.2.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.1...@availity/mui-file-selector@0.2.2) (2025-01-02)

## [0.2.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.2.0...@availity/mui-file-selector@0.2.1) (2024-12-23)

### Dependency Updates

* `mui-form-utils` updated to version `0.2.0`
## [0.2.0](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.1.3...@availity/mui-file-selector@0.2.0) (2024-12-16)


### Features

* **mui-file-selector:** add support for dropping files and fix removing ([66af280](https://github.com/Availity/element/commit/66af28076ed7149bc47c6b9758bb9a2e5461f201))
* **mui-file-selector:** update upload-core ([0da6ec7](https://github.com/Availity/element/commit/0da6ec7672f1d7a884f42d03772ec20249a3309b))
* pass uploads to onSubmit ([e894489](https://github.com/Availity/element/commit/e8944899a6a6ed4b4bb192a51b707a9aa88b6833))


### Bug Fixes

* add better error handling ([c2db0c0](https://github.com/Availity/element/commit/c2db0c0a1d06bebbb03bc38309d65829487717fb))
* fixes for file selector ([add8801](https://github.com/Availity/element/commit/add88013c18816ccdaeeb9366768089d68aded7f))
* fixes for tests ([e112880](https://github.com/Availity/element/commit/e11288079f203464f55f35cbaed47f86f4db3755))
* **mui-file-selector:** update upload-core ([e24b673](https://github.com/Availity/element/commit/e24b67337a8b1a71441c6954e84a6bd3a1b8e323))
* update upload-core ([e11a6ad](https://github.com/Availity/element/commit/e11a6ad155743afb221739686b608e581099c37a))
* update upload-core ([5d820db](https://github.com/Availity/element/commit/5d820db3f146e9e0015daa0f5e9a9d9316cd6807))

## [0.1.3](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.1.2...@availity/mui-file-selector@0.1.3) (2024-12-09)

### Dependency Updates

* `mui-button` updated to version `0.1.2`
* `mui-form-utils` updated to version `0.1.2`
* `mui-icon` updated to version `0.1.2`
* `mui-list` updated to version `0.1.2`
* `mui-progress` updated to version `0.1.2`
## [0.1.2](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.1.1...@availity/mui-file-selector@0.1.2) (2024-11-20)

### Dependency Updates

* `mui-form-utils` updated to version `0.1.1`
* `mui-list` updated to version `0.1.1`
## [0.1.1](https://github.com/Availity/element/compare/@availity/mui-file-selector@0.1.0...@availity/mui-file-selector@0.1.1) (2024-10-31)


### Bug Fixes

* **mui-file-selector:** comment out import for temp fix ([7e2e950](https://github.com/Availity/element/commit/7e2e95083893c47adae702dde867cc8833ae01ca))

## 0.1.0 (2024-10-31)

### Dependency Updates

* `mui-button` updated to version `0.1.0`
* `mui-divider` updated to version `0.1.0`
* `mui-form-utils` updated to version `0.1.0`
* `mui-icon` updated to version `0.1.0`
* `mui-layout` updated to version `0.1.0`
* `mui-list` updated to version `0.1.0`
* `mui-progress` updated to version `0.1.0`
* `mui-typography` updated to version `0.1.0`
* `mui-paper` updated to version `0.1.0`

### Features

* add FileSelector ([7ad1f7b](https://github.com/Availity/element/commit/7ad1f7bb364bbeb2048d2ff4c9b0a2b1a1e33777))


### Bug Fixes

* **mui-file-selector:** update types ([477c992](https://github.com/Availity/element/commit/477c9921792ef35302b1b21d17056d16434c7d98))
