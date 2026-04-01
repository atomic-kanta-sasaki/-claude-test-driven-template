# 税金計算機能 実装計画

## 対象仕様

- Source: specs/features/tax-calculator/spec.md

## アーキテクチャ概要

### コンポーネント構成

```
src/
├── lib/
│   └── tax.ts              # 税金計算ロジック（純粋関数）
├── components/
│   └── TaxCalculator.tsx   # UI コンポーネント
└── app/
    └── tax/
        └── page.tsx        # ページコンポーネント
```

### 結合ポイント

- TaxCalculator.tsx → tax.ts（calculateTax, calculateTotalPrice）
- page.tsx → TaxCalculator.tsx

## 実装ステップ

### Step 1: 税金計算ロジックの実装

- 対象ファイル: `src/lib/tax.ts`
- 内容:
  - `calculateTax(price: number, rate: TaxRate): number` - 税額計算
  - `calculateTotalPrice(price: number, rate: TaxRate): number` - 税込価格計算
  - `TaxRate` 型定義（'standard' | 'reduced'）
- 受入条件: AC-01, AC-02, AC-03, EC-01, EC-03

### Step 2: バリデーション関数の実装

- 対象ファイル: `src/lib/tax.ts`
- 内容:
  - `validatePrice(value: string): { valid: boolean; error?: string }` - 入力検証
- 受入条件: EC-02, EC-04

### Step 3: TaxCalculator コンポーネントの実装

- 対象ファイル: `src/components/TaxCalculator.tsx`
- 内容:
  - 価格入力フィールド
  - 税率選択（標準/軽減）
  - 結果表示（税込価格、消費税額）
  - エラー表示
- 受入条件: AC-01, AC-02, AC-03, EC-02, EC-04

### Step 4: ページの実装

- 対象ファイル: `src/app/tax/page.tsx`
- 内容:
  - TaxCalculator コンポーネントを配置
  - ページタイトル
- 受入条件: 全般

## 技術的考慮事項

- 税額計算は小数点以下切り捨て（Math.floor）
- 標準税率: 10%（0.10）
- 軽減税率: 8%（0.08）
- 状態管理はReact useStateで十分

## テスト戦略

- ユニットテスト: `src/lib/tax.test.ts` - 純粋関数のテスト
- コンポーネントテスト: `src/components/TaxCalculator.test.tsx` - UI のテスト
- 結合テスト: `e2e/tax-calculator.spec.ts` - エンドツーエンドフロー
