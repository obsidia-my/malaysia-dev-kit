# Changelog

All notable changes to this project will be documented in this file.

## [0.1.0] — 2026-06-12

### Added

- **MyKad module** — parse and validate Malaysian IC numbers
  - Full birth date, gender, birth place extraction
  - Supports dashed and undashed input formats
  - Year resolution for 1900s and 2000s
  - All 50+ birth place codes (states and countries)

- **SSM module** — parse and validate SSM company registration numbers
  - Old format (`123456-W`) and new format (`202001234567`) support
  - Entity type detection (Sdn Bhd, Bhd, LLP, Enterprise, Koperasi, Persatuan)
  - Normalisation to consistent format

- **Address module** — parse, normalise, and validate Malaysian addresses
  - Full static postcode dataset
  - Abbreviation expansion (Jln → Jalan, Tmn → Taman, etc.)
  - State name normalisation
  - Postcode/state mismatch detection
  - Structured field extraction (unit, floor, building, block, street, area)

- **Zero runtime dependencies** — all data bundled as TypeScript constants
- **100% test coverage** across all modules
- **CJS + ESM** dual output with TypeScript declarations
- **GitHub Actions** CI/CD for Node.js 18, 20, 22
