# Changelog

Notable changes to this template are recorded here. Entries are curated by maintainers, following [Keep a Changelog](https://keepachangelog.com/en/1.1.0/) and [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added

- Run `npm run check:workflows` to validate the local check and release workflows against the project scripts. These checks also run with `npm test`.
- Use `npm run check:dist` after building and `npm run release:package` for the same packaging step used by Create Release. Existing `release:prepare` commands still work.

## [14.1.4] - 2026-12-19

### Fixed

- Package only runtime files from `src/` and compiled packs. Keep the wiki, tests and repository documents out of the module ZIP.

## [14.1.3] - 2026-12-18

### Added

- GMs can restore the module’s visible settings to their registered defaults from Configure Settings after confirming the reset.

### Changed

- The check and release workflows use Node.js 24.24.0 and npm 11.21.3 for reproducible installs from the committed lockfile.
- The README links directly to the other two module templates.
- Translation JSON files now use the current manifest ID as their only root key. The build validates and copies them unchanged.

### Removed

- Removed the module renaming command. Set the module identity directly in the manifest, package, constants and language files.

## [14.1.2] - 2026-12-08

### Added

- The release workflow checks the requested changelog entry before installing dependencies and shows how to fix invalid or missing notes in the run summary.
- Added example image and sound folders under `src/assets/` and a media directory tree in the README.
- Show a read-only link to the module manifest's issue tracker in Foundry settings and the module settings window.
- Generate declarations and a searchable TypeDoc reference from the TypeScript sources. Validate a strict consumer before packaging.
- Declare the Foundry 14 compatibility range and include the package metadata and resource lists in the starter manifest.
- Added a [public API reference](wiki/api.md) for macros and module integrations.

### Fixed

- Release packages now use the license notices in the README and the distributed project license.

## [14.1.1] - 2026-12-02

### Added

- Added a module-scoped Handlebars helper registry for application templates.
- Linked JavaScript and TypeScript templates with matching layouts.
- Verified GitHub release drafts for version tags.

### Changed

- Moved Foundry package-directory submissions and Discord announcements to manual steps.
- Migrated the Node build and release tools and Vite configuration to strict TypeScript.
- Moved development commands into `build/` alongside the build and release scripts. Existing npm commands keep their names.
- Grouped the native socket service, registered handlers, and compatibility adapter under `src/scripts/socket/`. Add new remote operations in `handlers.ts`.

### Fixed

- Fixed package checks on clean checkouts with declared compendiums by compiling the source packs in temporary storage.
- A freshly renamed module now passes formatting checks on its first build. The installed README links to the bundled development guide.

## [14.1.0] - 2026-12-02

### Added

- TypeScript counterpart to the JavaScript 14.1.0 template, with the same source layout, lifecycle API, settings application, and native socket service.
- Strict TypeScript checks against Foundry v14 declarations, typed service APIs, and runtime tests executed by Node 24.
- The Vite development, watch, hot reload, module rename, packaging, and release tools from the JavaScript template.
