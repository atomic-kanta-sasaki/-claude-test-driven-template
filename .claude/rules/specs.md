# Rules for specs/ directory

These rules apply to files in `specs/**/*`.

## Purpose

The `specs/` directory contains feature specifications in Given/When/Then (BDD) format.
These specifications serve as the **single source of truth** for both implementation and testing.

## Spec Format

All specs must follow this structure:

```markdown
# {機能名}

## 概要
{機能の概要}

## ユーザーストーリー
ユーザーとして〇〇したい、なぜなら〇〇だから

## 受入条件

### AC-01: {条件名}
- **Given**: {前提条件}
- **When**: {アクション}
- **Then**: {期待結果}

## エッジケース

### EC-01: {ケース名}
- **Given**: {前提条件}
- **When**: {アクション}
- **Then**: {期待結果}

## 非機能要件
- パフォーマンス: {要件}
- セキュリティ: {要件}
```

## Rules

1. **Be Specific**: Given/When/Then must be concrete and testable
2. **Include Edge Cases**: Always document boundary conditions and error cases
3. **No Implementation Details**: Specs describe "what", not "how"
4. **One Feature Per File**: Each spec.md covers one feature
5. **AC/EC Numbering**: Use consistent AC-XX / EC-XX numbering

## File Organization

```
specs/
└── features/
    └── {feature-name}/
        └── spec.md
```
