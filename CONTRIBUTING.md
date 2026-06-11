# Contributing to malaysia-dev-kit

Thank you for your interest in contributing to malaysia-dev-kit.

## Development Setup

```bash
git clone https://github.com/obsidia-my/malaysia-dev-kit.git
cd malaysia-dev-kit
npm install
```

## Running Tests

```bash
npm test          # run tests with coverage
npm run test:watch  # watch mode
```

All contributions must maintain 100% test coverage.

## Code Standards

- TypeScript strict mode — no `any`, no non-null assertions (`!`)
- Every exported function and type must have a JSDoc comment with an `@example`
- Functions never throw for invalid input — return a result with `isValid: false` and `errors`
- Zero runtime dependencies — do not add any `dependencies` to `package.json`

## Commit Messages

Follow the conventional commit format:

```
feat(mykad): add parser and validator
fix(ssm): handle missing dash in old format
docs: update README API reference
chore: bump typescript to 5.5
```

## Pull Request Process

1. Fork the repository
2. Create a feature branch: `git checkout -b feat/your-feature`
3. Write tests first, then implementation
4. Ensure `npm run prepublishOnly` passes completely
5. Open a pull request against `main`

## Postcode Data

The postcode dataset in `src/address/data/postcodes.ts` is the most critical
static asset. If you are adding or correcting postcodes, please cite your source.
Pos Malaysia's official postcode lookup is the authoritative reference.

## Reporting Issues

Open an issue on GitHub with:
- The input that caused unexpected behaviour
- What you expected
- What actually happened
- The library version

## Licence

By contributing, you agree that your contributions will be licensed under the MIT Licence.
