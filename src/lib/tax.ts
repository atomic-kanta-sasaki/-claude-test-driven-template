/**
 * @spec specs/features/tax-calculator/spec.md
 * @implements AC-01, AC-02, AC-03, EC-01, EC-02, EC-03, EC-04
 */

export type TaxRate = "standard" | "reduced";

const TAX_RATES: Record<TaxRate, number> = {
  standard: 0.1, // 10%
  reduced: 0.08, // 8%
};

export interface ValidationResult {
  valid: boolean;
  error?: string;
}

/**
 * 価格の入力値を検証する
 * EC-02: 負の価格の場合はエラー
 * EC-04: 非数値の場合はエラー
 */
export function validatePrice(value: string): ValidationResult {
  if (value.trim() === "") {
    return { valid: false, error: "価格を入力してください" };
  }

  const num = Number(value);

  if (isNaN(num)) {
    return { valid: false, error: "数値を入力してください" };
  }

  if (num < 0) {
    return { valid: false, error: "価格は0以上の数値を入力してください" };
  }

  return { valid: true };
}

/**
 * 税額を計算する
 * AC-01: 標準税率10%
 * AC-02: 軽減税率8%
 * EC-03: 小数点以下切り捨て
 */
export function calculateTax(price: number, rate: TaxRate = "standard"): number {
  if (price < 0) {
    throw new Error("価格は0以上である必要があります");
  }
  return Math.floor(price * TAX_RATES[rate]);
}

/**
 * 税込価格を計算する
 * AC-01: 1000円 → 1100円（標準）
 * AC-02: 1000円 → 1080円（軽減）
 * EC-01: 0円 → 0円
 */
export function calculateTotalPrice(
  price: number,
  rate: TaxRate = "standard"
): number {
  return price + calculateTax(price, rate);
}
