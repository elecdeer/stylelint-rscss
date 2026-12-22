# @elecdeer/stylelint-rscss

## 2.1.0

### Minor Changes

- [#22](https://github.com/elecdeer/stylelint-rscss/pull/22) [`2a0d77c`](https://github.com/elecdeer/stylelint-rscss/commit/2a0d77c2f155c227f39c369d2cdb319a8f9a4b3f) Thanks [@elecdeer](https://github.com/elecdeer)! - Support Stylelint v18
  
  - Peer dependency now also accepts Stylelint v18.0.0+ (v16.8.2+ and v17 are still supported)
  - Updated `stylelint-scss` to v7.5.0
  
  Stylelint v18 itself requires Node.js `^22.22.2 || ^24.15.0 || >=26.0.0`.

### Patch Changes

- [#23](https://github.com/elecdeer/stylelint-rscss/pull/23) [`8045a11`](https://github.com/elecdeer/stylelint-rscss/commit/8045a1141078c8af3339f675658078d13b32ab47) Thanks [@elecdeer](https://github.com/elecdeer)! - Update `postcss-selector-parser` to v7.2.1 and build the package with vite-plus

- [#24](https://github.com/elecdeer/stylelint-rscss/pull/24) [`e4d261e`](https://github.com/elecdeer/stylelint-rscss/commit/e4d261eff538022f302ebd9fe7ed621f6df3a28c) Thanks [@elecdeer](https://github.com/elecdeer)! - Update `postcss` and `postcss-resolve-nested-selector`

## 2.0.0

### Major Changes

- [#19](https://github.com/elecdeer/stylelint-rscss/pull/19) [`4715aef`](https://github.com/elecdeer/stylelint-rscss/commit/4715aefb922f8e1d567e18ab9d8ed9f7dd80aa83) Thanks [@elecdeer](https://github.com/elecdeer)! - Support Stylelint v17 and add CSS nesting support

  **Breaking Changes:**

  - Minimum required Node.js version is now 20.19.0
  - Peer dependency now accepts both Stylelint v16.8.2+ and v17.0.0+
  - Updated `postcss-selector-parser` to v7.1.1
  - Updated `stylelint-scss` to v7.0.0

  **New Features:**

  - Added support for CSS native nesting syntax
  - Enhanced test coverage for nested selectors with proper component/element/variant validation

  **Dependency Updates:**

  - `postcss`: ^8.4.45 → ^8.5.6
  - `postcss-selector-parser`: ^6.1.2 → ^7.1.1
  - `stylelint-scss`: ^6.5.1 → ^7.0.0
  - `@types/node`: ^25.1.0 → ~20.19.30 (dev)
  - `stylelint`: ^16.26.1 → ^17.1.0 (dev)

## 1.0.5

### Patch Changes

- [#17](https://github.com/elecdeer/stylelint-rscss/pull/17) [`d422d08`](https://github.com/elecdeer/stylelint-rscss/commit/d422d08347bc7f7a2e4a26d8990e3e5b6ec4db20) Thanks [@elecdeer](https://github.com/elecdeer)! - Migrate build tool from tsup to tsdown

- [#18](https://github.com/elecdeer/stylelint-rscss/pull/18) [`20de86d`](https://github.com/elecdeer/stylelint-rscss/commit/20de86d0c32df2c4b8e3773082c057625e67cc50) Thanks [@elecdeer](https://github.com/elecdeer)! - chore: migrate to OIDC publishing for npm releases

- [#15](https://github.com/elecdeer/stylelint-rscss/pull/15) [`f43b825`](https://github.com/elecdeer/stylelint-rscss/commit/f43b825754e32c5912dc740c9d48a5dcee8edc22) Thanks [@elecdeer](https://github.com/elecdeer)! - Update all devDependencies to latest versions including Biome v2, Vitest v4, Stylelint v16.26, and TypeScript v5.9

## 1.0.4

### Patch Changes

- [#12](https://github.com/elecdeer/stylelint-rscss/pull/12) [`a393cf0`](https://github.com/elecdeer/stylelint-rscss/commit/a393cf0bdb21ac944c9d040f2e88228b2bbe54d5) Thanks [@elecdeer](https://github.com/elecdeer)! - correct exported file to allow extending @elecdeer/stylelint-rscss/config

## 1.0.3

### Patch Changes

- [#10](https://github.com/elecdeer/stylelint-rscss/pull/10) [`01c2494`](https://github.com/elecdeer/stylelint-rscss/commit/01c2494ddc0d88ba8bcf4d0fab9059f3c8dabc34) Thanks [@elecdeer](https://github.com/elecdeer)! - enable npm provenance

## 1.0.2

### Patch Changes

- [#8](https://github.com/elecdeer/stylelint-rscss/pull/8) [`69233cd`](https://github.com/elecdeer/stylelint-rscss/commit/69233cd0133b6d3b6712a99ec744ca8246534cb5) Thanks [@elecdeer](https://github.com/elecdeer)! - update release workflow
  add pnpm exec to run changeset as it's no in PATH

## 1.0.1

### Patch Changes

- [#6](https://github.com/elecdeer/stylelint-rscss/pull/6) [`fc11f21`](https://github.com/elecdeer/stylelint-rscss/commit/fc11f21116874fd8b0bc1f04868ab9dd4ff540a3) Thanks [@elecdeer](https://github.com/elecdeer)! - release in npm registry by changeset workflow

## 1.0.0

### Major Changes

- [#2](https://github.com/elecdeer/stylelint-rscss/pull/2) [`42acedb`](https://github.com/elecdeer/stylelint-rscss/commit/42acedb9da7f3a7b0e2f35c5b00785bb4208d39d) Thanks [@elecdeer](https://github.com/elecdeer)! - First fork release

---

## [v0.4.0]

> Apr 3, 2017

- [https://github.com/rstacruz/stylelint-rscss/pull/4] - Allow regexps in class format options.

[v0.4.0]: https://github.com/rstacruz/stylelint-rscss/compare/v0.3.2...v0.4.0

## [v0.3.2]

> Sep 21, 2016

- [https://github.com/rstacruz/stylelint-rscss/pull/3] - Fix error when setting rules to `false`.

## [v0.3.1]

> Sep 20, 2016

- Dashes in variants are now allowed (eg, `.-no-icon`).

[v0.3.1]: https://github.com/rstacruz/stylelint-rscss/compare/v0.3.0...v0.3.1

## [v0.3.0]

> Sep 20, 2016

- Add a `componentWhitelist` option to `rscss/class-format`.
- Bare elements can have variants (`a.-home`).

[v0.3.0]: https://github.com/rstacruz/stylelint-rscss/compare/v0.2.0...v0.3.0

## [v0.2.0]

> Sep 20, 2016

- Revise how `maxDepth` works.

[v0.2.0]: https://github.com/rstacruz/stylelint-rscss/compare/v0.1.1...v0.2.0

## [v0.1.1]

> Sep 20, 2016

- Fix variant errors showing up when they shouldn't.

[v0.1.1]: https://github.com/rstacruz/stylelint-rscss/compare/v0.1.0...v0.1.1

## [v0.1.0]

> Sep 20, 2016

- Initial release.

[v0.1.0]: https://github.com/rstacruz/stylelint-rscss/tree/v0.1.0
[#3]: https://github.com/rstacruz/stylelint-rscss/issues/3
[#4]: https://github.com/rstacruz/stylelint-rscss/issues/4
