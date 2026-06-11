# SSM Module

Parse and validate Malaysian SSM (Suruhanjaya Syarikat Malaysia) company
registration numbers.

## Formats

### Old Format (pre-2017)

`XXXXXX-S` or `XXXXXX-SS`

- Numeric registration number followed by a 1–2 letter suffix
- Suffix indicates entity type

| Suffix | Entity Type |
|--------|-------------|
| (none) | Enterprise / Sole Proprietor |
| `-A` | Enterprise / Sole Proprietor |
| `-D` | Enterprise |
| `-M` | Enterprise |
| `-T` | Enterprise |
| `-V` | Enterprise |
| `-W` | Sendirian Berhad (Sdn Bhd) |
| `-X` | Berhad (Bhd) |
| `-H` | LLP (Syarikat Perkongsian Liabiliti Terhad) |
| `-K` | Koperasi |
| `-SA` | Persatuan / Society |
| `-MA` | Enterprise (alternative) |

### New Format (2017 onwards)

12 digits: `YYYYXXXXXXXX`

- First 4 digits = registration year (2017 or later)
- Remaining 8 digits = sequential number

```
202001234567  →  registered in 2020
201712345678  →  registered in 2017
```

## Functions

### `parseSSM(input: string): SSMParseResult`

Always returns a result. Accepts any case, with or without dashes.

```typescript
// New format
parseSSM('202001234567')
// { format: 'NEW', registrationYear: 2020, entityType: 'SDN_BHD', isValid: true }

// Old format
parseSSM('123456-w')
// { format: 'OLD', suffix: 'W', entityType: 'SDN_BHD', formatted: '123456-W', isValid: true }

// Invalid
parseSSM('BADVALUE')
// { isValid: false, errors: [{ code: 'INVALID_FORMAT', ... }] }
```

### `isValidSSM(input: string): boolean`

```typescript
isValidSSM('202001234567')  // true
isValidSSM('123456-W')      // true
isValidSSM('123456-Z')      // false — unknown suffix
```

### `normaliseSSM(input: string): string`

Returns a consistently formatted string.

```typescript
normaliseSSM('123456w')       // '123456-W'
normaliseSSM('123456W')       // '123456-W'
normaliseSSM('202001234567')  // '202001234567'
```

### `getSSMEntityType(input: string): SSMEntityType | null`

Returns entity type or `null` if invalid.

### `getSSMFormat(input: string): 'OLD' | 'NEW' | 'UNKNOWN'`

## Error Codes

| Code | Meaning |
|------|---------|
| `INVALID_FORMAT` | Does not match old or new format |
| `INVALID_LENGTH` | Wrong length |
| `INVALID_YEAR` | Year < 2017 or in the future (new format) |
| `INVALID_SUFFIX` | Unknown suffix letter (old format) |
| `INVALID_CHARACTERS` | Non-alphanumeric characters |
