# Changelog
All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/)
and this project adheres to [Semantic Versioning](https://semver.org/).

## [Unreleased]
### Added
- Basic implementation for HTMLAnchorElement.
- Missing properties for collections and html elements.

## [1.1.0] - 2026-12-03
### Added
- Aria properties.
- Support for some properties and methods for Document, Element, HTMLElement, HTMLEmbedElement, HTMLFormElement, HTMLImageElement, HTMLScriptElement, HTMLTemplateElement, SVGElement.

### Fixed
- Improved tests
- Updated tests

## [1.0.0] - 2026-11-22
First version after clonning [b-fuse/deno-dom v0.1.56](https://github.com/b-fuze/deno-dom) with modifications.

### Added
- Full refactor of DOM API.
- Support for new parsing rules for `<select>`.
- Support for `Node.normalize()`.

### Changed
- Removed Deno dependency and ported to Node.
- Update Rust dependencies to the latest version.
- Simplify the code to output only the WASM version.

[Unreleased]: https://github.com/lumeland/dom/compare/v1.1.0...HEAD
[1.1.0]: https://github.com/lumeland/dom/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/lumeland/dom/releases/tag/v1.0.0
