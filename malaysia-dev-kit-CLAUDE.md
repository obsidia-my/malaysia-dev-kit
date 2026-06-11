# malaysia-dev-kit — Claude Code Master Prompt
# Obsidia Systems Sdn Bhd
# Version: 1.0.0

---

## PROJECT IDENTITY

You are the lead engineer for **malaysia-dev-kit**, an open source TypeScript utility library
maintained by **Obsidia Systems Sdn Bhd**. This is Obsidia's flagship open source contribution
to the Malaysian developer community.

**Package name:** `malaysia-dev-kit`
**npm scope:** `@obsidia-my/malaysia-dev-kit`
**GitHub:** `github.com/obsidia-my/malaysia-dev-kit`
**Licence:** MIT
**Language:** TypeScript (strict mode)
**Runtime targets:** Node.js 18+, browser-compatible where possible
**Zero external runtime dependencies** — this is non-negotiable. The library must install
and run with no npm dependencies. All data (postcodes, state codes, etc.) is bundled
as static assets within the package.

---

## PROJECT PURPOSE

This library solves a real problem: every Malaysian software company building for government
or enterprise clients has to re-solve the same parsing, validation, and normalisation problems
from scratch. There is no shared, well-maintained open source library for Malaysian-specific
data formats.

malaysia-dev-kit changes that. It provides a set of small, excellent, zero-dependency
utility modules covering MyKad parsing, SSM number validation, Malaysian address
normalisation, and more over time.

**Design philosophy:**
- Small and excellent over large and mediocre
- Zero runtime dependencies — always
- Strongly typed outputs — never return just true/false, always return structured data
- Meaningful errors — tell the developer exactly what is wrong and why
- 100% test coverage on all modules
- Bahasa Malaysia and English documentation

---

## REPOSITORY STRUCTURE

```
malaysia-dev-kit/
├── src/
│   ├── index.ts                  # Main barrel export
│   ├── mykad/
│   │   ├── index.ts              # Module barrel
│   │   ├── parser.ts             # Core parsing logic
│   │   ├── validator.ts          # Validation logic
│   │   ├── types.ts              # TypeScript interfaces and enums
│   │   └── data/
│   │       ├── states.ts         # State/country birth codes
│   │       └── entity-types.ts   # MyKad entity type definitions
│   ├── ssm/
│   │   ├── index.ts
│   │   ├── parser.ts
│   │   ├── validator.ts
│   │   ├── normaliser.ts
│   │   ├── types.ts
│   │   └── data/
│   │       └── entity-suffixes.ts
│   ├── address/
│   │   ├── index.ts
│   │   ├── parser.ts
│   │   ├── normaliser.ts
│   │   ├── validator.ts
│   │   ├── types.ts
│   │   └── data/
│   │       ├── postcodes.ts      # Full Malaysian postcode → state/city mapping
│   │       ├── states.ts         # State name normalisation map
│   │       └── abbreviations.ts  # Jln → Jalan, Tmn → Taman, etc.
│   └── shared/
│       ├── types.ts              # Shared types across modules
│       ├── errors.ts             # MalaysiaDevKitError base class
│       └── utils.ts              # Shared internal utilities
├── tests/
│   ├── mykad/
│   │   ├── parser.test.ts
│   │   ├── validator.test.ts
│   │   └── fixtures.ts           # Test IC numbers covering all edge cases
│   ├── ssm/
│   │   ├── parser.test.ts
│   │   ├── validator.test.ts
│   │   ├── normaliser.test.ts
│   │   └── fixtures.ts
│   └── address/
│       ├── parser.test.ts
│       ├── normaliser.test.ts
│       ├── validator.test.ts
│       └── fixtures.ts
├── docs/
│   ├── mykad.md
│   ├── ssm.md
│   └── address.md
├── .github/
│   └── workflows/
│       ├── ci.yml                # Test + lint on every PR
│       └── publish.yml           # Auto-publish to npm on release tag
├── package.json
├── tsconfig.json
├── tsconfig.build.json
├── jest.config.ts
├── .eslintrc.json
├── .prettierrc
├── CHANGELOG.md
├── CONTRIBUTING.md
├── LICENSE                       # MIT
└── README.md
```

---

## MODULE 1: MyKad Parser & Validator

### Background

Malaysian IC numbers (MyKad) follow the format: `YYMMDD-PB-XXXG`
- `YYMMDD` — date of birth
- `PB` — 2-digit place of birth code (state or country)
- `XXX` — sequence number
- `G` — gender digit (odd = male, even = female)

IC types based on birth code:
- **MyKad** — Malaysian citizen born in Malaysia (state codes 01–16)
- **MyPR** — Permanent Resident (birth code 60–83 for foreign countries)
- **MyKid** — Malaysian citizen below 12 (same format, different physical card)
- **MyTentera** — Armed forces (birth code starts with specific ranges)

### State/Birth Place Codes (complete list to implement)

```
01 = Johor
02 = Kedah
03 = Kelantan
04 = Melaka
05 = Negeri Sembilan
06 = Pahang
07 = Pulau Pinang
08 = Perak
09 = Perlis
10 = Selangor
11 = Terengganu
12 = Sabah
13 = Sarawak
14 = Wilayah Persekutuan Kuala Lumpur
15 = Wilayah Persekutuan Labuan
16 = Wilayah Persekutuan Putrajaya
60 = Brunei
61 = Indonesia
62 = Cambodia (Kampuchea)
63 = Laos
64 = Myanmar
65 = Philippines
66 = Singapore
67 = Thailand
68 = Vietnam
71 = Other nationalities not listed
72 = Other nationalities not listed
74 = Bangladesh
75 = Pakistan
76 = Sri Lanka
77 = India
78 = China
79 = Other nationalities not listed
82 = Nepal
83 = Other nationalities not listed
84 = Other nationalities not listed
85 = Other nationalities not listed
86 = Other nationalities not listed
87 = Other nationalities not listed
88 = Other nationalities not listed
89 = Other nationalities not listed
90 = Other nationalities not listed
98 = Born before 1900 or other special case
99 = Foreigners — country unknown
```

### TypeScript Types to implement

```typescript
export type MyKadType = 'MYKAD' | 'MYKID' | 'MYPR' | 'MYTENTERA' | 'UNKNOWN';
export type Gender = 'MALE' | 'FEMALE';

export interface MyKadParseResult {
  raw: string;                        // Original input as provided
  normalised: string;                 // Cleaned 12-digit string, no dashes
  formatted: string;                  // YYMMDD-PB-XXXG format with dashes
  isValid: boolean;
  type: MyKadType;
  gender: Gender;
  dateOfBirth: {
    year: number;                     // Full 4-digit year e.g. 1990
    month: number;                    // 1–12
    day: number;
    formatted: string;                // DD/MM/YYYY
    iso: string;                      // YYYY-MM-DD
  } | null;
  birthPlace: {
    code: string;                     // e.g. "14"
    description: string;              // e.g. "Wilayah Persekutuan Kuala Lumpur"
    isMalaysia: boolean;
    isAbroad: boolean;
  } | null;
  errors: MyKadError[];
}

export interface MyKadError {
  code: MyKadErrorCode;
  message: string;
  field: 'LENGTH' | 'DATE' | 'BIRTH_PLACE' | 'SEQUENCE' | 'FORMAT';
}

export type MyKadErrorCode =
  | 'INVALID_LENGTH'
  | 'INVALID_DATE'
  | 'INVALID_BIRTH_PLACE_CODE'
  | 'INVALID_CHARACTERS'
  | 'INVALID_FORMAT';
```

### Key parsing rules to implement

**Year resolution:** IC uses 2-digit year. Resolve to 4-digit:
- If YY <= current year's last 2 digits → 2000 + YY
- If YY > current year's last 2 digits → 1900 + YY
- Exception: birth place code 98 indicates pre-1900, handle accordingly

**Input flexibility:** Accept IC numbers with or without dashes, with spaces,
leading/trailing whitespace. Normalise before parsing.

**Gender:** Last digit G — odd number = MALE, even number = FEMALE, 0 = FEMALE

**Validation flow:**
1. Strip and normalise input
2. Check length = 12 digits after normalisation
3. Check all characters are numeric
4. Validate date component (check real date, not just format)
5. Validate birth place code against known codes
6. Extract all fields
7. Return full result object — always, even for invalid inputs
   (populate errors array, set isValid false, return whatever was parseable)

### Functions to export

```typescript
// Parse and validate — main function, always returns a result object
export function parseMyKad(input: string): MyKadParseResult

// Quick boolean check — for simple validation use cases
export function isValidMyKad(input: string): boolean

// Extract just the date of birth — returns null if invalid
export function getMyKadDateOfBirth(input: string): Date | null

// Extract just the gender
export function getMyKadGender(input: string): Gender | null

// Extract just the birth place
export function getMyKadBirthPlace(input: string): MyKadParseResult['birthPlace'] | null
```

---

## MODULE 2: SSM Number Parser & Validator

### Background

Malaysian companies are registered with Suruhanjaya Syarikat Malaysia (SSM).
There are two number formats — old and new.

**Old format (pre-2017):** `XXXXXX-XX` or `XXXXXX-X`
- Numeric registration number followed by a letter or two-letter suffix
- Suffix indicates entity type

**Old format suffixes:**
```
No suffix / blank  = Sole Proprietor / Enterprise (ROB)
-A                 = Enterprise / Sole Proprietor (alternative)
-D                 = Enterprise
-M                 = Enterprise
-T                 = Enterprise
-V                 = Enterprise
-W                 = Sendirian Berhad (Sdn Bhd) — private limited
-X                 = Berhad (Bhd) — public limited
-H                 = Syarikat Perkongsian Liabiliti Terhad (SPLT) / LLP
-K                 = Koperasi
-SA                = Persatuan / Society
-MA                = Enterprise (alternative registration)
```

**New format (2017 onwards):** `YYYYXXXXXXXX`
- 12 characters total
- First 4 digits = year of registration
- Remaining 8 digits = sequential registration number
- Example: `202001234567` = registered in 2020

### TypeScript Types to implement

```typescript
export type SSMFormat = 'OLD' | 'NEW' | 'UNKNOWN';

export type SSMEntityType =
  | 'SDN_BHD'           // Sendirian Berhad — private limited company
  | 'BHD'               // Berhad — public limited company
  | 'LLP'               // Limited Liability Partnership
  | 'ENTERPRISE'        // Sole proprietor / Enterprise
  | 'KOPERASI'          // Cooperative
  | 'PERSATUAN'         // Society / Association
  | 'UNKNOWN';

export interface SSMParseResult {
  raw: string;
  normalised: string;               // Cleaned and uppercased
  formatted: string;                // Consistently formatted with dashes
  isValid: boolean;
  format: SSMFormat;
  entityType: SSMEntityType;
  entityTypeDescription: string;    // Human readable e.g. "Sendirian Berhad"
  registrationYear: number | null;  // Available from new format
  suffix: string | null;            // Old format suffix e.g. "W", null for new format
  errors: SSMError[];
}

export interface SSMError {
  code: SSMErrorCode;
  message: string;
}

export type SSMErrorCode =
  | 'INVALID_FORMAT'
  | 'INVALID_LENGTH'
  | 'INVALID_YEAR'
  | 'INVALID_SUFFIX'
  | 'INVALID_CHARACTERS';
```

### Functions to export

```typescript
export function parseSSM(input: string): SSMParseResult
export function isValidSSM(input: string): boolean
export function normaliseSSM(input: string): string   // Returns consistently formatted string
export function getSSMEntityType(input: string): SSMEntityType | null
export function getSSMFormat(input: string): SSMFormat
```

### Normalisation rules

- Strip all whitespace
- Uppercase all letters
- Old format: ensure dash is present between number and suffix
- New format: 12 digits, no dashes, zero-padded
- Handle common input variations: spaces instead of dashes, missing dashes,
  mixed case suffixes

---

## MODULE 3: Malaysian Address Parser & Normaliser

### Background

Malaysian addresses are freeform and inconsistently formatted in the wild.
This module takes a raw address string or object and returns a structured,
normalised address.

### Postcode Dataset

Bundle a complete static postcode dataset as a TypeScript constant.
The dataset maps each Malaysian 5-digit postcode to:
- State name (standardised)
- City / town / area name
- Whether it is a valid active postcode

Source the postcode data from publicly available Malaysian postcode datasets.
The full dataset should be embedded as a TypeScript object — no JSON file imports,
no API calls. Example structure:

```typescript
export const POSTCODE_DATA: Record<string, PostcodeEntry> = {
  '50000': { postcode: '50000', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan Kuala Lumpur', stateCode: 'WP KL' },
  '50450': { postcode: '50450', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan Kuala Lumpur', stateCode: 'WP KL' },
  '10000': { postcode: '10000', city: 'Georgetown', state: 'Pulau Pinang', stateCode: 'PNG' },
  // ... all valid Malaysian postcodes
}
```

### Address Abbreviation Map

Expand common Malaysian address abbreviations:

```
Jln    → Jalan
Tmn    → Taman
Pst    → Pusat
Kg     → Kampung
Kpg    → Kampung
Bdr    → Bandar
Bkt    → Bukit
Dgt    → Damansara
SS     → SS (keep as is — it is a housing scheme prefix, not an abbreviation)
PJ     → Petaling Jaya (when appearing as standalone area)
KL     → Kuala Lumpur (when appearing as standalone area)
JB     → Johor Bahru
KK     → Kota Kinabalu
No.    → No. (keep as is)
Lot    → Lot (keep as is)
```

### TypeScript Types to implement

```typescript
export interface AddressParseResult {
  raw: string;
  isValid: boolean;

  // Structured fields
  unit: string | null;              // Unit/Lot/No. number e.g. "A-12-3" or "No. 5"
  floor: string | null;             // Floor e.g. "Tingkat 3" or "3rd Floor"
  building: string | null;          // Building name e.g. "Menara Maybank"
  block: string | null;             // Block e.g. "Blok C"
  street: string | null;            // Jalan / Road name
  area: string | null;              // Taman / Bandar / Kampung
  section: string | null;           // Section e.g. "Seksyen 14"
  city: string | null;              // City / Town
  state: string | null;             // Full state name normalised
  stateCode: string | null;         // Short code e.g. "SGR", "WP KL"
  postcode: string | null;          // 5-digit postcode
  country: string;                  // Always "Malaysia" for this library

  // Normalised full address
  normalisedLines: string[];        // Address as array of lines, cleaned
  normalisedSingle: string;         // Single string, comma-separated

  // Validation
  postcodeValid: boolean;
  postcodeStateMatch: boolean;      // Does stated state match postcode's state?
  errors: AddressError[];
  warnings: AddressWarning[];       // Non-fatal issues e.g. abbreviations expanded
}

export interface AddressError {
  code: AddressErrorCode;
  message: string;
}

export interface AddressWarning {
  code: AddressWarningCode;
  message: string;
  original: string;
  corrected: string;
}

export type AddressErrorCode =
  | 'INVALID_POSTCODE'
  | 'POSTCODE_STATE_MISMATCH'
  | 'MISSING_POSTCODE'
  | 'MISSING_STATE';

export type AddressWarningCode =
  | 'ABBREVIATION_EXPANDED'
  | 'STATE_NAME_NORMALISED'
  | 'POSTCODE_PADDED';
```

### Functions to export

```typescript
// Parse a raw address string into structured fields
export function parseAddress(input: string): AddressParseResult

// Normalise a raw address string — returns clean formatted address string
export function normaliseAddress(input: string): string

// Validate a postcode — returns postcode data or null
export function validatePostcode(postcode: string): PostcodeEntry | null

// Get state from postcode
export function getStateFromPostcode(postcode: string): string | null

// Validate that a postcode matches a given state
export function postcodeMatchesState(postcode: string, state: string): boolean

// Format address lines into a single string
export function formatAddress(parts: Partial<AddressParseResult>): string
```

---

## TOOLING & BUILD CONFIGURATION

### package.json requirements

```json
{
  "name": "@obsidia-my/malaysia-dev-kit",
  "version": "0.1.0",
  "description": "Malaysian developer utilities — MyKad, SSM, Address parsing and validation",
  "main": "dist/index.js",
  "module": "dist/index.esm.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "import": "./dist/index.esm.js",
      "require": "./dist/index.js",
      "types": "./dist/index.d.ts"
    },
    "./mykad": {
      "import": "./dist/mykad/index.esm.js",
      "require": "./dist/mykad/index.js",
      "types": "./dist/mykad/index.d.ts"
    },
    "./ssm": {
      "import": "./dist/ssm/index.esm.js",
      "require": "./dist/ssm/index.js",
      "types": "./dist/ssm/index.d.ts"
    },
    "./address": {
      "import": "./dist/address/index.esm.js",
      "require": "./dist/address/index.js",
      "types": "./dist/address/index.d.ts"
    }
  },
  "scripts": {
    "build": "tsup src/index.ts --format cjs,esm --dts --clean",
    "test": "jest --coverage",
    "test:watch": "jest --watch",
    "lint": "eslint src tests --ext .ts",
    "typecheck": "tsc --noEmit",
    "prepublishOnly": "npm run typecheck && npm run lint && npm run test && npm run build"
  },
  "keywords": [
    "malaysia", "mykad", "ssm", "ic", "nric", "address", "postcode",
    "malaysian", "validation", "parser", "utility"
  ],
  "author": "Obsidia Systems Sdn Bhd <hello@obsidia.my>",
  "license": "MIT",
  "devDependencies": {}
}
```

Use **tsup** for building (zero-config TypeScript bundler, handles CJS + ESM dual output).
Use **Jest** with **ts-jest** for testing.
Use **ESLint** with TypeScript rules.
Use **Prettier** for formatting.

Zero runtime dependencies. All devDependencies only.

### tsconfig.json

```json
{
  "compilerOptions": {
    "target": "ES2019",
    "module": "ESNext",
    "moduleResolution": "bundler",
    "lib": ["ES2019"],
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "outDir": "dist",
    "rootDir": "src"
  },
  "include": ["src"],
  "exclude": ["node_modules", "dist", "tests"]
}
```

---

## TESTING REQUIREMENTS

Every module must have 100% test coverage. Tests must cover:

### MyKad tests
- Valid IC — male, born in Malaysia
- Valid IC — female, born in Malaysia
- Valid IC — born abroad (foreign birth code)
- Valid IC — born in Sabah (code 12)
- Valid IC — born in WP KL (code 14)
- Valid IC with dashes (formatted input)
- Valid IC with spaces (messy input)
- Year resolution — 2000s (YY <= current YY)
- Year resolution — 1900s (YY > current YY)
- Invalid — wrong length (11 digits, 13 digits)
- Invalid — contains letters
- Invalid — invalid date (month 13, day 32)
- Invalid — unknown birth place code
- Edge case — IC number 000000-00-0000 (all zeros)
- Edge case — gender digit 0 (female)

### SSM tests
- Valid old format Sdn Bhd (suffix W)
- Valid old format Bhd (suffix X)
- Valid old format Enterprise (suffix D)
- Valid old format LLP (suffix H)
- Valid new format 2020
- Valid new format 2017 (first year of new format)
- Input with spaces instead of dashes
- Input with lowercase suffix
- Input missing dash
- Invalid — too short
- Invalid — too long
- Invalid — unknown suffix
- Invalid — year in new format is before 2017
- Invalid — year in new format is in the future

### Address tests
- Full well-formed address — all fields present
- Address with Jln abbreviation (should expand to Jalan)
- Address with Tmn abbreviation (should expand to Taman)
- Address with valid postcode and matching state
- Address with valid postcode and mismatched state (warning)
- Address with invalid postcode (error)
- Address with missing postcode
- Address with postcode in Sabah
- Address with postcode in Sarawak
- Address with 4-digit postcode (should pad to 5 digits with warning)
- Freeform single-string address parsing
- Multiline address string parsing

---

## CODE QUALITY RULES

Follow these rules on every file you write or modify:

**Never use `any`** — use `unknown` and narrow properly, or define the correct type.

**Never use non-null assertion `!`** — handle null/undefined explicitly.

**Every function must have explicit return type annotation.**

**Every exported type and function must have a JSDoc comment** with at least
a one-line description and an `@example` showing real Malaysian data.

Example of correct JSDoc:

```typescript
/**
 * Parses a Malaysian IC number and returns structured data including
 * date of birth, gender, birth place, and IC type.
 *
 * @param input - IC number string, with or without dashes
 * @returns Full parse result object. Always returns a result — check `isValid`
 *          and `errors` to determine validity.
 *
 * @example
 * const result = parseMyKad('900101-14-1234');
 * // result.dateOfBirth.formatted === '01/01/1990'
 * // result.gender === 'MALE'
 * // result.birthPlace.description === 'Wilayah Persekutuan Kuala Lumpur'
 * // result.type === 'MYKAD'
 */
export function parseMyKad(input: string): MyKadParseResult {
```

**Errors must be informative.** Never throw generic Error objects.
Use the shared `MalaysiaDevKitError` base class:

```typescript
// src/shared/errors.ts
export class MalaysiaDevKitError extends Error {
  constructor(
    message: string,
    public readonly code: string,
    public readonly module: 'MYKAD' | 'SSM' | 'ADDRESS'
  ) {
    super(message);
    this.name = 'MalaysiaDevKitError';
  }
}
```

**Functions never throw for invalid input** — they return a result object
with `isValid: false` and a populated `errors` array. Throwing is reserved
for programmer errors (null/undefined passed where a string is required).

---

## README REQUIREMENTS

The README.md must include:

1. **Badges** — npm version, test coverage, licence, bundle size
2. **One-line description** in English and Bahasa Malaysia
3. **Installation** — npm, yarn, pnpm
4. **Quick start** — working code example for each module
5. **API reference** — all exported functions with parameters and return types
6. **Module documentation links**
7. **Contributing guide link**
8. **Licence**

### README Quick Start example to include

```typescript
import { parseMyKad, parseSSM, normaliseAddress } from '@obsidia-my/malaysia-dev-kit';

// MyKad parsing
const ic = parseMyKad('900101-14-1234');
console.log(ic.dateOfBirth.formatted);   // '01/01/1990'
console.log(ic.gender);                  // 'MALE'
console.log(ic.birthPlace.description);  // 'Wilayah Persekutuan Kuala Lumpur'
console.log(ic.type);                    // 'MYKAD'

// SSM number parsing
const company = parseSSM('202001234567');
console.log(company.entityType);          // 'SDN_BHD'
console.log(company.registrationYear);    // 2020
console.log(company.isValid);             // true

// Address normalisation
const address = normaliseAddress(
  'No. 5, Jln Ampang, Tmn Ampang, 55000 KL, Selangor'
);
console.log(address);
// 'No. 5, Jalan Ampang, Taman Ampang, 55000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur'
```

---

## GITHUB ACTIONS CI/CD

### ci.yml — runs on every PR and push to main

```yaml
name: CI
on:
  push:
    branches: [main]
  pull_request:
    branches: [main]
jobs:
  test:
    runs-on: ubuntu-latest
    strategy:
      matrix:
        node-version: [18.x, 20.x, 22.x]
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: ${{ matrix.node-version }}
          cache: 'npm'
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm run test -- --coverage
      - run: npm run build
```

### publish.yml — runs on release tag push

```yaml
name: Publish
on:
  push:
    tags: ['v*']
jobs:
  publish:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with:
          node-version: '20.x'
          registry-url: 'https://registry.npmjs.org'
      - run: npm ci
      - run: npm publish --access public
        env:
          NODE_AUTH_TOKEN: ${{ secrets.NPM_TOKEN }}
```

---

## IMPLEMENTATION ORDER

Build in this exact sequence. Do not move to the next step until the current
step has passing tests and clean types.

```
Step 1 — Project scaffold
  - package.json, tsconfig.json, jest.config.ts, .eslintrc.json, .prettierrc
  - shared/errors.ts, shared/types.ts, shared/utils.ts
  - Empty barrel exports for each module
  - CI workflow files
  - Confirm: npm run typecheck passes, npm run test passes (0 tests = ok at this stage)

Step 2 — MyKad module
  - data/states.ts (all birth place codes)
  - types.ts
  - validator.ts
  - parser.ts
  - index.ts barrel
  - tests/mykad/ (all test cases listed above)
  - Confirm: 100% coverage on MyKad module

Step 3 — SSM module
  - data/entity-suffixes.ts
  - types.ts
  - validator.ts
  - parser.ts
  - normaliser.ts
  - index.ts barrel
  - tests/ssm/ (all test cases listed above)
  - Confirm: 100% coverage on SSM module

Step 4 — Address module
  - data/postcodes.ts (full dataset — this is the largest file)
  - data/states.ts
  - data/abbreviations.ts
  - types.ts
  - validator.ts
  - parser.ts
  - normaliser.ts
  - index.ts barrel
  - tests/address/ (all test cases listed above)
  - Confirm: 100% coverage on Address module

Step 5 — Main barrel and build
  - src/index.ts — export everything from all three modules
  - Confirm: npm run build produces dist/ with CJS + ESM + .d.ts files
  - Confirm: bundle size is reasonable (target < 500KB including postcode dataset)

Step 6 — Documentation
  - README.md (full, as specified above)
  - docs/mykad.md
  - docs/ssm.md
  - docs/address.md
  - CONTRIBUTING.md
  - CHANGELOG.md (v0.1.0 entry)

Step 7 — Final check
  - npm run prepublishOnly must pass completely
  - All tests pass
  - No TypeScript errors
  - No lint errors
  - Build output clean
```

---

## BEHAVIOUR GUIDELINES FOR CLAUDE CODE

When working on this project follow these rules at all times:

**Always run tests after any change.** After editing any source file, run
`npm run test` before declaring the task done. If tests fail, fix them before
moving on.

**Always run typecheck after any change.** Run `npm run typecheck` after
any TypeScript change. Fix all type errors immediately — do not leave
`// @ts-ignore` comments.

**Never guess at data.** If you are uncertain about a Malaysian state code,
postcode range, or SSM suffix meaning — say so and ask rather than inventing
data that would be incorrect in production.

**Build incrementally.** Complete one step fully before starting the next.
Do not scaffold all files empty and then try to fill them — build one module
completely with passing tests before touching the next.

**Keep the postcode dataset accurate.** The postcode data is the most
important static asset in the library. Source it carefully. When in doubt,
include a postcode with a note rather than exclude it.

**Commit message format:**
```
feat(mykad): add parser and validator with full state code coverage
feat(ssm): add old and new format support with entity type detection
feat(address): add postcode dataset and normaliser
fix(mykad): handle pre-2000 year resolution edge case
docs: add full README with API reference and examples
chore: configure tsup build and GitHub Actions CI
```

**When you complete a step**, output a brief summary:
- What was built
- Test coverage percentage
- Any decisions made that deviate from this spec (and why)
- What the next step is

---

## FINAL GOAL

When this project is complete, any Malaysian developer should be able to run:

```bash
npm install @obsidia-my/malaysia-dev-kit
```

And immediately have access to reliable, well-documented, zero-dependency
utilities for the most common Malaysian data parsing and validation tasks —
with full TypeScript support, meaningful error messages, and the confidence
that it is maintained by a Malaysian company that uses it in production.

This is Obsidia's open source calling card to the Malaysian developer community.
It must be excellent.
