/**
 * Unit Test: 税金計算機能
 * Source: specs/features/tax-calculator/spec.md — US-01
 *
 * このテストは仕様書のみに基づいて生成されました。
 * 実装コードは参照していません。
 */
import { describe, it, expect } from "vitest";
import { validatePrice, calculateTax, calculateTotalPrice } from "./tax";

describe("税金計算機能", () => {
  // AC-01: 標準税率での税金計算
  describe("標準税率（10%）", () => {
    it("1000円の場合、税込価格は1100円", () => {
      // Arrange (Given): 価格1000円
      const price = 1000;

      // Act (When): 標準税率で計算
      const total = calculateTotalPrice(price, "standard");

      // Assert (Then): 税込価格1100円
      expect(total).toBe(1100);
    });

    it("1000円の場合、消費税額は100円", () => {
      // Arrange (Given)
      const price = 1000;

      // Act (When)
      const tax = calculateTax(price, "standard");

      // Assert (Then): AC-03
      expect(tax).toBe(100);
    });
  });

  // AC-02: 軽減税率での税金計算
  describe("軽減税率（8%）", () => {
    it("1000円の場合、税込価格は1080円", () => {
      // Arrange (Given)
      const price = 1000;

      // Act (When): 軽減税率で計算
      const total = calculateTotalPrice(price, "reduced");

      // Assert (Then)
      expect(total).toBe(1080);
    });

    it("1000円の場合、消費税額は80円", () => {
      // Arrange (Given)
      const price = 1000;

      // Act (When)
      const tax = calculateTax(price, "reduced");

      // Assert (Then)
      expect(tax).toBe(80);
    });
  });

  // EC-01: ゼロ価格
  describe("エッジケース: ゼロ価格", () => {
    it("0円の場合、税込価格は0円", () => {
      // Arrange (Given)
      const price = 0;

      // Act (When)
      const total = calculateTotalPrice(price, "standard");

      // Assert (Then)
      expect(total).toBe(0);
    });

    it("0円の場合、消費税額は0円", () => {
      // Arrange (Given)
      const price = 0;

      // Act (When)
      const tax = calculateTax(price, "standard");

      // Assert (Then)
      expect(tax).toBe(0);
    });
  });

  // EC-03: 小数点の扱い
  describe("エッジケース: 小数点", () => {
    it("999円の場合、税込価格は1098円（小数点以下切り捨て）", () => {
      // Arrange (Given): 999 * 1.10 = 1098.9
      const price = 999;

      // Act (When)
      const total = calculateTotalPrice(price, "standard");

      // Assert (Then): 1098円（切り捨て）
      expect(total).toBe(1098);
    });

    it("999円の場合、消費税額は99円（小数点以下切り捨て）", () => {
      // Arrange (Given): 999 * 0.10 = 99.9
      const price = 999;

      // Act (When)
      const tax = calculateTax(price, "standard");

      // Assert (Then): 99円（切り捨て）
      expect(tax).toBe(99);
    });
  });
});

describe("入力バリデーション", () => {
  // EC-02: 負の価格
  describe("エッジケース: 負の価格", () => {
    it("負の価格はエラーメッセージを返す", () => {
      // Arrange (Given)
      const input = "-100";

      // Act (When)
      const result = validatePrice(input);

      // Assert (Then)
      expect(result.valid).toBe(false);
      expect(result.error).toBe("価格は0以上の数値を入力してください");
    });
  });

  // EC-04: 非数値入力
  describe("エッジケース: 非数値入力", () => {
    it("文字列はエラーメッセージを返す", () => {
      // Arrange (Given)
      const input = "abc";

      // Act (When)
      const result = validatePrice(input);

      // Assert (Then)
      expect(result.valid).toBe(false);
      expect(result.error).toBe("数値を入力してください");
    });
  });

  describe("正常な入力", () => {
    it("正の数値は有効", () => {
      // Arrange (Given)
      const input = "1000";

      // Act (When)
      const result = validatePrice(input);

      // Assert (Then)
      expect(result.valid).toBe(true);
      expect(result.error).toBeUndefined();
    });

    it("0は有効", () => {
      // Arrange (Given)
      const input = "0";

      // Act (When)
      const result = validatePrice(input);

      // Assert (Then)
      expect(result.valid).toBe(true);
    });
  });
});
