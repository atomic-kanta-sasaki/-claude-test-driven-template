# 割引計算機能 実装計画

## 対象仕様
- Source: specs/features/discount-calculator/spec.md

## アーキテクチャ概要

### コンポーネント構成
```
src/
├── lib/
│   └── discount.ts           # 割引計算ロジック
├── components/
│   └── DiscountCalculator.tsx # UIコンポーネント
└── app/
    └── discount/
        └── page.tsx          # 割引計算ページ
```

### 結合ポイント
- DiscountCalculator.tsx → discount.ts → tax.ts（税込計算時）

## 実装ステップ

### Step 1: 割引計算ロジック
- 対象ファイル: `src/lib/discount.ts`
- 内容:
  - `Coupon` 型定義（code, type, value）
  - `COUPONS` 定数（利用可能なクーポン一覧）
  - `validateCoupon(code: string)` - クーポンコードの検証
  - `applyDiscount(price: number, coupon: Coupon)` - 割引適用
  - `calculateDiscountedPrice(price: number, couponCode: string)` - メイン関数
- 受入条件: AC-01, AC-02, AC-04, AC-05, EC-01, EC-02, EC-03

### Step 2: UIコンポーネント
- 対象ファイル: `src/components/DiscountCalculator.tsx`
- 内容:
  - 価格入力フィールド
  - クーポンコード入力フィールド
  - 税込計算チェックボックス
  - 計算結果表示（割引額、割引後価格、税込価格）
  - エラーメッセージ表示
- 受入条件: AC-01, AC-02, AC-03, AC-04, AC-05

### Step 3: ページ作成
- 対象ファイル: `src/app/discount/page.tsx`
- 内容:
  - DiscountCalculatorコンポーネントを配置
  - ページタイトル・説明
- 受入条件: 全AC

## 技術的考慮事項
- 既存の `src/lib/tax.ts` の `calculateTax` 関数を再利用
- 小数点以下の処理は `Math.floor` で切り捨て
- 割引後価格が負にならないよう `Math.max(0, ...)` で制御

## データ型

```typescript
type DiscountType = 'fixed' | 'percentage';

interface Coupon {
  code: string;
  type: DiscountType;
  value: number;
}

interface DiscountResult {
  originalPrice: number;
  discountAmount: number;
  discountedPrice: number;
  coupon: Coupon | null;
}
```

## テスト戦略
- ユニットテスト: `src/lib/discount.ts` の各関数
- 結合テスト: `/discount` ページでのE2Eフロー
