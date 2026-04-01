/**
 * @spec specs/features/discount-calculator/spec.md
 * @implements AC-01, AC-02, AC-04, AC-05, EC-01, EC-02, EC-03
 */

export type DiscountType = 'fixed' | 'percentage';

export interface Coupon {
  code: string;
  type: DiscountType;
  value: number;
}

export interface DiscountResult {
  originalPrice: number;
  discountAmount: number;
  discountedPrice: number;
  coupon: Coupon | null;
}

/**
 * 利用可能なクーポン一覧
 */
export const COUPONS: Coupon[] = [
  { code: 'SAVE100', type: 'fixed', value: 100 },
  { code: 'SAVE500', type: 'fixed', value: 500 },
  { code: 'OFF10', type: 'percentage', value: 10 },
  { code: 'OFF20', type: 'percentage', value: 20 },
];

/**
 * クーポンコードの検証
 * AC-04: 無効なクーポンコードの処理
 * AC-05: クーポンなしの場合
 * @param code クーポンコード
 * @returns 検証されたクーポン、または null（空文字の場合）
 * @throws 無効なクーポンコードの場合
 */
export function validateCoupon(code: string): Coupon | null {
  if (!code || code.trim() === '') {
    return null;
  }

  const coupon = COUPONS.find(c => c.code === code);
  if (!coupon) {
    throw new Error('無効なクーポンコードです');
  }
  return coupon;
}

/**
 * 割引を適用する
 * AC-01: 定額割引の適用
 * AC-02: パーセント割引の適用
 * EC-01: 割引額が価格を超える場合（価格までに制限）
 * EC-02: 0円の場合（割引額は0）
 * EC-03: 小数点を含むパーセント割引
 * @param price 元の価格
 * @param coupon 適用するクーポン
 * @returns 実際に適用される割引額（価格を超えない）
 */
export function applyDiscount(price: number, coupon: Coupon): number {
  let rawDiscount: number;

  if (coupon.type === 'fixed') {
    // 定額割引
    rawDiscount = coupon.value;
  } else {
    // パーセント割引（小数点以下切り捨て）
    rawDiscount = Math.floor(price * (coupon.value / 100));
  }

  // EC-01, EC-02: 割引額は価格を超えない（負の価格にならないように）
  return Math.min(rawDiscount, price);
}

/**
 * 割引後価格を計算する
 * AC-01: 定額割引の適用
 * AC-02: パーセント割引の適用
 * AC-05: クーポンなしの場合
 * EC-01: 割引額が価格を超える場合（0円が最小）
 * EC-02: 0円の場合
 * @param price 元の価格
 * @param couponCode クーポンコード
 * @returns 割引計算結果
 */
export function calculateDiscountedPrice(
  price: number,
  couponCode: string
): DiscountResult {
  // AC-05: クーポンなしの場合
  if (!couponCode || couponCode.trim() === '') {
    return {
      originalPrice: price,
      discountAmount: 0,
      discountedPrice: price,
      coupon: null,
    };
  }

  // AC-04: validateCouponが無効なクーポンの場合エラーをスロー
  const coupon = validateCoupon(couponCode);

  // nullの場合はここに到達しない（validateCouponでエラーがスローされる）
  // ただしTypeScript型安全のためのガード
  if (!coupon) {
    throw new Error('無効なクーポンコードです');
  }

  // EC-01, EC-02: applyDiscountが価格を超えない割引額を返す
  const discountAmount = applyDiscount(price, coupon);

  // 割引後価格を計算
  const discountedPrice = price - discountAmount;

  return {
    originalPrice: price,
    discountAmount,
    discountedPrice,
    coupon,
  };
}
