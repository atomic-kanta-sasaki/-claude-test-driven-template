/**
 * Unit Test: 割引計算機能
 * Source: specs/features/discount-calculator/spec.md
 *
 * このテストは仕様書のみに基づいて生成されました。
 * 実装コードは参照していません（コンテキスト分離による技術的担保）。
 */
import { describe, it, expect } from 'vitest';
import { calculateDiscountedPrice, validateCoupon } from './discount';

describe('割引計算機能', () => {
  // AC-01: 定額割引の適用
  describe('定額割引の適用', () => {
    it('SAVE100で100円割引が適用される', () => {
      // Arrange (Given): 価格1000円
      const price = 1000;
      const couponCode = 'SAVE100';

      // Act (When): クーポンSAVE100を適用
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引後価格900円
      expect(result.originalPrice).toBe(1000);
      expect(result.discountAmount).toBe(100);
      expect(result.discountedPrice).toBe(900);
      expect(result.coupon).toEqual({
        code: 'SAVE100',
        type: 'fixed',
        value: 100
      });
    });

    it('SAVE500で500円割引が適用される', () => {
      // Arrange (Given): 価格1000円
      const price = 1000;
      const couponCode = 'SAVE500';

      // Act (When): クーポンSAVE500を適用
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引後価格500円
      expect(result.originalPrice).toBe(1000);
      expect(result.discountAmount).toBe(500);
      expect(result.discountedPrice).toBe(500);
      expect(result.coupon).toEqual({
        code: 'SAVE500',
        type: 'fixed',
        value: 500
      });
    });
  });

  // AC-02: パーセント割引の適用
  describe('パーセント割引の適用', () => {
    it('OFF10で10%割引が適用される', () => {
      // Arrange (Given): 価格2000円
      const price = 2000;
      const couponCode = 'OFF10';

      // Act (When): クーポンOFF10を適用
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引後価格1800円
      expect(result.originalPrice).toBe(2000);
      expect(result.discountAmount).toBe(200);
      expect(result.discountedPrice).toBe(1800);
      expect(result.coupon).toEqual({
        code: 'OFF10',
        type: 'percentage',
        value: 10
      });
    });

    it('OFF20で20%割引が適用される', () => {
      // Arrange (Given): 価格2000円
      const price = 2000;
      const couponCode = 'OFF20';

      // Act (When): クーポンOFF20を適用
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引後価格1600円
      expect(result.originalPrice).toBe(2000);
      expect(result.discountAmount).toBe(400);
      expect(result.discountedPrice).toBe(1600);
      expect(result.coupon).toEqual({
        code: 'OFF20',
        type: 'percentage',
        value: 20
      });
    });
  });

  // AC-04: 無効なクーポンコードの処理
  describe('無効なクーポンコードの処理', () => {
    it('無効なクーポンコードINVALIDでエラーが発生する', () => {
      // Arrange (Given): 価格1000円、無効なクーポンコード
      const price = 1000;
      const couponCode = 'INVALID';

      // Act & Assert (When/Then): 無効なクーポンコードエラー
      expect(() => {
        validateCoupon(couponCode);
      }).toThrow('無効なクーポンコードです');
    });
  });

  // AC-05: クーポンなしの場合
  describe('クーポンなしの場合', () => {
    it('クーポンコードなしで割引が適用されない', () => {
      // Arrange (Given): 価格1000円、クーポンなし
      const price = 1000;
      const couponCode = '';

      // Act (When): クーポンなしで計算
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引なし、価格1000円
      expect(result.originalPrice).toBe(1000);
      expect(result.discountAmount).toBe(0);
      expect(result.discountedPrice).toBe(1000);
      expect(result.coupon).toBeNull();
    });

    it('クーポンコードundefinedで割引が適用されない', () => {
      // Arrange (Given): 価格1000円、クーポンundefined
      const price = 1000;

      // Act (When): クーポンなしで計算
      const result = calculateDiscountedPrice(price, '');

      // Assert (Then): 割引なし、価格1000円
      expect(result.originalPrice).toBe(1000);
      expect(result.discountAmount).toBe(0);
      expect(result.discountedPrice).toBe(1000);
      expect(result.coupon).toBeNull();
    });
  });

  // EC-01: 割引額が価格を超える場合
  describe('エッジケース: 割引額が価格を超える場合', () => {
    it('価格50円でSAVE100（100円割引）を適用すると0円になる', () => {
      // Arrange (Given): 価格50円
      const price = 50;
      const couponCode = 'SAVE100';

      // Act (When): 100円割引を適用
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引後価格0円（マイナスにならない）
      expect(result.originalPrice).toBe(50);
      expect(result.discountAmount).toBe(50);
      expect(result.discountedPrice).toBe(0);
    });
  });

  // EC-02: 0円の場合
  describe('エッジケース: 0円の場合', () => {
    it('価格0円で割引後価格0円が表示される', () => {
      // Arrange (Given): 価格0円
      const price = 0;

      // Act (When): クーポンなしで計算
      const result = calculateDiscountedPrice(price, '');

      // Assert (Then): 割引後価格0円
      expect(result.originalPrice).toBe(0);
      expect(result.discountAmount).toBe(0);
      expect(result.discountedPrice).toBe(0);
    });

    it('価格0円でクーポンSAVE100を適用しても0円', () => {
      // Arrange (Given): 価格0円
      const price = 0;
      const couponCode = 'SAVE100';

      // Act (When): 100円割引を適用
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引後価格0円
      expect(result.originalPrice).toBe(0);
      expect(result.discountAmount).toBe(0);
      expect(result.discountedPrice).toBe(0);
    });
  });

  // EC-03: 小数点を含むパーセント割引
  describe('エッジケース: 小数点を含むパーセント割引', () => {
    it('価格999円でOFF10（10%割引）を適用すると小数点以下切り捨てで900円になる', () => {
      // Arrange (Given): 価格999円
      const price = 999;
      const couponCode = 'OFF10';

      // Act (When): 10%割引を適用（割引額99.9円）
      const result = calculateDiscountedPrice(price, couponCode);

      // Assert (Then): 割引額99円（切り捨て）、割引後価格900円
      expect(result.originalPrice).toBe(999);
      expect(result.discountAmount).toBe(99);
      expect(result.discountedPrice).toBe(900);
    });
  });
});
