# Address Module

Parse, normalise, and validate Malaysian addresses. Includes a complete
static postcode dataset covering all 16 states and federal territories.

## Features

- Expands common address abbreviations (`Jln` → `Jalan`, `Tmn` → `Taman`, etc.)
- Normalises state names (`Penang` → `Pulau Pinang`)
- Looks up postcodes and derives city and state
- Detects postcode/state mismatches
- Pads 4-digit postcodes to 5 digits with a warning

## Functions

### `parseAddress(input: string): AddressParseResult`

Parses a raw address string (single line or multiline). Always returns a result.

```typescript
const r = parseAddress('No. 5, Jalan Ampang, 50000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur');

r.unit          // 'No. 5'
r.street        // 'Jalan Ampang'
r.postcode      // '50000'
r.city          // 'Kuala Lumpur'
r.state         // 'Wilayah Persekutuan Kuala Lumpur'
r.stateCode     // 'WP KL'
r.country       // 'Malaysia'
r.postcodeValid         // true
r.postcodeStateMatch    // true
r.normalisedSingle      // 'No. 5, Jalan Ampang, 50000 Kuala Lumpur, ...'
r.errors        // []
r.warnings      // []
```

### `normaliseAddress(input: string): string`

Expands abbreviations and normalises state names.

```typescript
normaliseAddress('No. 5, Jln Ampang, Tmn Ampang, 55000 KL, Selangor')
// 'No. 5, Jalan Ampang, Taman Ampang, 55000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur'
```

### `validatePostcode(postcode: string): PostcodeEntry | null`

```typescript
validatePostcode('50000')
// { postcode: '50000', city: 'Kuala Lumpur', state: 'Wilayah Persekutuan Kuala Lumpur', stateCode: 'WP KL' }

validatePostcode('99999')  // null
```

### `getStateFromPostcode(postcode: string): string | null`

```typescript
getStateFromPostcode('88000')  // 'Sabah'
getStateFromPostcode('93000')  // 'Sarawak'
```

### `postcodeMatchesState(postcode: string, state: string): boolean`

```typescript
postcodeMatchesState('50000', 'Wilayah Persekutuan Kuala Lumpur')  // true
postcodeMatchesState('50000', 'Selangor')                          // false
postcodeMatchesState('50000', 'KL')                                // true (normalised)
```

### `formatAddress(parts): string`

Assembles address parts into a single string.

```typescript
formatAddress({
  unit: 'No. 5',
  street: 'Jalan Ampang',
  postcode: '55000',
  city: 'Kuala Lumpur',
  state: 'Wilayah Persekutuan Kuala Lumpur',
})
// 'No. 5, Jalan Ampang, 55000 Kuala Lumpur, Wilayah Persekutuan Kuala Lumpur, Malaysia'
```

## Abbreviation Map

| Abbreviation | Expansion |
|--------------|-----------|
| `Jln` | Jalan |
| `Tmn` | Taman |
| `Pst` | Pusat |
| `Kg` / `Kpg` | Kampung |
| `Bdr` | Bandar |
| `Bkt` | Bukit |
| `Dgt` | Damansara |
| `KL` | Kuala Lumpur (standalone) |
| `PJ` | Petaling Jaya |
| `JB` | Johor Bahru |
| `KK` | Kota Kinabalu |

## Error Codes

| Code | Meaning |
|------|---------|
| `INVALID_POSTCODE` | Postcode not in dataset |
| `POSTCODE_STATE_MISMATCH` | Postcode state ≠ stated state |
| `MISSING_POSTCODE` | No postcode found in input |
| `MISSING_STATE` | No state could be detected |

## Warning Codes

| Code | Meaning |
|------|---------|
| `ABBREVIATION_EXPANDED` | An abbreviation was expanded |
| `STATE_NAME_NORMALISED` | State name was normalised to canonical form |
| `POSTCODE_PADDED` | A 4-digit postcode was padded to 5 digits |
