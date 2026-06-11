# malaysia-dev-kit

[![npm version](https://img.shields.io/npm/v/@obsidia-my/malaysia-dev-kit)](https://www.npmjs.com/package/@obsidia-my/malaysia-dev-kit)
[![Coverage](https://img.shields.io/badge/coverage-100%25-brightgreen)](https://github.com/obsidia-my/malaysia-dev-kit)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Bundle Size](https://img.shields.io/bundlephobia/minzip/@obsidia-my/malaysia-dev-kit)](https://bundlephobia.com/package/@obsidia-my/malaysia-dev-kit)

**Malaysian developer utilities — MyKad, SSM, Address parsing and validation.**

_Utiliti pembangun Malaysia — penghurai dan pengesah MyKad, SSM, dan Alamat._

Zero runtime dependencies. Full TypeScript support. Built by [Obsidia System Sdn Bhd](https://obsidia.my) for the Malaysian developer community.

---

## Installation

```bash
npm install @obsidia-my/malaysia-dev-kit
# or
yarn add @obsidia-my/malaysia-dev-kit
# or
pnpm add @obsidia-my/malaysia-dev-kit
```

---

## Quick Start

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

You can also import modules individually:

```typescript
import { parseMyKad } from '@obsidia-my/malaysia-dev-kit/mykad';
import { parseSSM }   from '@obsidia-my/malaysia-dev-kit/ssm';
import { parseAddress } from '@obsidia-my/malaysia-dev-kit/address';
```

---

## API Reference

### MyKad Module

Parse and validate Malaysian IC numbers (format: `YYMMDD-PB-XXXG`).

#### `parseMyKad(input: string): MyKadParseResult`

Full parse — always returns a result object. Check `isValid` and `errors`.

```typescript
const result = parseMyKad('900101-14-1234');
// result.isValid           → true
// result.normalised        → '900101141234'
// result.formatted         → '900101-14-1234'
// result.type              → 'MYKAD'
// result.gender            → 'MALE'
// result.dateOfBirth.iso   → '1990-01-01'
// result.birthPlace.code   → '14'
// result.birthPlace.description → 'Wilayah Persekutuan Kuala Lumpur'
```

#### `isValidMyKad(input: string): boolean`

Quick validity check.

```typescript
isValidMyKad('900101-14-1234')  // true
isValidMyKad('BADVALUE')        // false
```

#### `getMyKadDateOfBirth(input: string): Date | null`

Returns a JS `Date` or `null` if invalid.

#### `getMyKadGender(input: string): 'MALE' | 'FEMALE' | null`

Returns gender derived from the last digit.

#### `getMyKadBirthPlace(input: string): MyKadParseResult['birthPlace']`

Returns birth place info or `null` if invalid.

[Full MyKad documentation →](docs/mykad.md)

---

### SSM Module

Parse and validate Malaysian SSM company registration numbers.
Supports both old format (`123456-W`) and new format (`202001234567`).

#### `parseSSM(input: string): SSMParseResult`

Full parse — always returns a result object.

```typescript
// New format
const r = parseSSM('202001234567');
// r.format             → 'NEW'
// r.registrationYear   → 2020
// r.entityType         → 'SDN_BHD'
// r.isValid            → true

// Old format
const r2 = parseSSM('123456-W');
// r2.format            → 'OLD'
// r2.entityType        → 'SDN_BHD'
// r2.suffix            → 'W'
```

#### `isValidSSM(input: string): boolean`

#### `normaliseSSM(input: string): string`

Normalises to consistent format: `123456-W` or `202001234567`.

#### `getSSMEntityType(input: string): SSMEntityType | null`

#### `getSSMFormat(input: string): SSMFormat`

[Full SSM documentation →](docs/ssm.md)

---

### Address Module

Parse, normalise, and validate Malaysian addresses. Includes a full static
postcode dataset covering all states.

#### `parseAddress(input: string): AddressParseResult`

Parses a raw address string into structured fields.

```typescript
const r = parseAddress('No. 5, Jalan Ampang, 50000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur');
// r.unit        → 'No. 5'
// r.street      → 'Jalan Ampang'
// r.postcode    → '50000'
// r.city        → 'Kuala Lumpur'
// r.state       → 'Wilayah Persekutuan Kuala Lumpur'
// r.stateCode   → 'WP KL'
// r.postcodeValid       → true
// r.postcodeStateMatch  → true
```

#### `normaliseAddress(input: string): string`

Expands abbreviations and returns a clean comma-separated string.

```typescript
normaliseAddress('No. 5, Jln Ampang, Tmn Ampang, 55000 KL, Selangor')
// → 'No. 5, Jalan Ampang, Taman Ampang, 55000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur'
```

#### `validatePostcode(postcode: string): PostcodeEntry | null`

Looks up a postcode. Returns `null` if not found.

#### `getStateFromPostcode(postcode: string): string | null`

#### `postcodeMatchesState(postcode: string, state: string): boolean`

#### `formatAddress(parts: Partial<AddressParseResult>): string`

[Full Address documentation →](docs/address.md)

---

## Design Philosophy

- **Zero runtime dependencies** — always. Everything is bundled.
- **Strongly typed outputs** — never returns just `true`/`false`.
- **Meaningful errors** — errors tell you exactly what is wrong and why.
- **100% test coverage** — on all modules.
- **Always returns a result** — parse functions never throw for invalid input.
  Check `isValid` and `errors` instead.

---

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines.

---

## Licence

MIT © [Obsidia System Sdn Bhd](https://obsidia.my)
