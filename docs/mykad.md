# MyKad Module

Parse and validate Malaysian IC (identity card) numbers.

## Format

Malaysian IC numbers follow the format `YYMMDD-PB-XXXG`:

| Segment | Length | Meaning |
|---------|--------|---------|
| `YYMMDD` | 6 | Date of birth |
| `PB` | 2 | Place of birth code (state or country) |
| `XXX` | 3 | Sequence number |
| `G` | 1 | Gender digit (odd = male, even = female) |

## IC Types

| Type | Condition |
|------|-----------|
| `MYKAD` | Born in Malaysia (state codes 01–16) |
| `MYPR` | Permanent resident (foreign birth codes) |
| `MYKID` | Malaysian citizen below 12 (same format, different card) |
| `MYTENTERA` | Armed forces |
| `UNKNOWN` | Unrecognised birth place code |

## Year Resolution

The 2-digit year is resolved as follows:
- `YY <= current 2-digit year` → `2000 + YY`
- `YY > current 2-digit year` → `1900 + YY`
- Birth place code `98` → pre-1900 case

## Functions

### `parseMyKad(input: string): MyKadParseResult`

Accepts IC numbers with or without dashes, with leading/trailing whitespace.
Always returns a result object — never throws for invalid input.

```typescript
const r = parseMyKad('900101-14-1234');
r.isValid            // true
r.normalised         // '900101141234'
r.formatted          // '900101-14-1234'
r.type               // 'MYKAD'
r.gender             // 'MALE'
r.dateOfBirth.year   // 1990
r.dateOfBirth.month  // 1
r.dateOfBirth.day    // 1
r.dateOfBirth.formatted  // '01/01/1990'
r.dateOfBirth.iso        // '1990-01-01'
r.birthPlace.code        // '14'
r.birthPlace.description // 'Wilayah Persekutuan Kuala Lumpur'
r.birthPlace.isMalaysia  // true
r.birthPlace.isAbroad    // false
r.errors             // []
```

### `isValidMyKad(input: string): boolean`

```typescript
isValidMyKad('900101141234')  // true
isValidMyKad('90010114123')   // false — wrong length
```

### `getMyKadDateOfBirth(input: string): Date | null`

```typescript
const d = getMyKadDateOfBirth('900101-14-1234');
d?.getFullYear()  // 1990
```

### `getMyKadGender(input: string): 'MALE' | 'FEMALE' | null`

```typescript
getMyKadGender('900101141231')  // 'MALE' (last digit 1, odd)
getMyKadGender('900101141232')  // 'FEMALE' (last digit 2, even)
```

### `getMyKadBirthPlace(input: string): MyKadParseResult['birthPlace']`

```typescript
getMyKadBirthPlace('900101121234')
// { code: '12', description: 'Sabah', isMalaysia: true, isAbroad: false }
```

## Error Codes

| Code | Meaning |
|------|---------|
| `INVALID_LENGTH` | Not 12 digits after stripping dashes/spaces |
| `INVALID_CHARACTERS` | Contains non-numeric characters |
| `INVALID_DATE` | Date component is not a valid calendar date |
| `INVALID_BIRTH_PLACE_CODE` | Birth place code not in known list |
| `INVALID_FORMAT` | General format error |

## State/Birth Place Codes

| Code | Place |
|------|-------|
| 01 | Johor |
| 02 | Kedah |
| 03 | Kelantan |
| 04 | Melaka |
| 05 | Negeri Sembilan |
| 06 | Pahang |
| 07 | Pulau Pinang |
| 08 | Perak |
| 09 | Perlis |
| 10 | Selangor |
| 11 | Terengganu |
| 12 | Sabah |
| 13 | Sarawak |
| 14 | Wilayah Persekutuan Kuala Lumpur |
| 15 | Wilayah Persekutuan Labuan |
| 16 | Wilayah Persekutuan Putrajaya |
| 60 | Brunei |
| 61 | Indonesia |
| 66 | Singapore |
| 67 | Thailand |
| 77 | India |
| 78 | China |
| 82 | Nepal |
| 99 | Foreigners — country unknown |
