# Rules for test files

These rules apply to test files (`*.test.ts`, `*.test.tsx`, `*.spec.ts`).

## Test-Safe Architecture

**CRITICAL**: Tests in this project are generated from specs, NOT from implementation.

The test-generator agent does not have access to `src/` directory.
This is a **technical guarantee**, not a convention.

## Test File Locations

- Unit tests: `src/lib/*.test.ts`, `src/components/*.test.tsx`
- E2E tests: `e2e/*.spec.ts`

## Test Format

### Unit Tests (Vitest)

```typescript
/**
 * Unit Test: {機能名}
 * Source: specs/features/{feature-name}/spec.md — AC-XX
 *
 * このテストは仕様書のみに基づいて生成されました。
 * 実装コードは参照していません（コンテキスト分離による技術的担保）。
 */
import { describe, it, expect } from 'vitest';

describe('{機能名}', () => {
  // AC-01: {条件名}
  describe('{条件の説明}', () => {
    it('{Thenの内容}', () => {
      // Arrange (Given)
      // Act (When)
      // Assert (Then)
    });
  });
});
```

### E2E Tests (Playwright)

```typescript
/**
 * IT: {機能名}
 * Source: specs/features/{feature-name}/spec.md — AC-XX
 * 結合ポイント: {ComponentA} → {ComponentB}
 */
import { test, expect } from '@playwright/test';

test.describe('{機能名}', () => {
  test('{シナリオ名}', async ({ page }) => {
    // Given
    // When
    // Then
  });
});
```

## Test Failure Resolution

When a test fails:

1. Check if the test aligns with the spec
2. **Spec-aligned** → Implementation bug (fix the code, not the test)
3. **Spec-divergent** → Test bug (fix the test)
4. **Unclear** → Escalate to human

## Vladimir Khorikov's Testing Principles

For integration/E2E tests:
- Choose the **longest happy path** through the feature
- Cover all component interactions in one test when possible
- Only add additional tests when one path can't cover everything
- **1-3 tests per feature** (quality over quantity)
