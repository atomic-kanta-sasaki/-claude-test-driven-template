/**
 * @spec specs/features/discount-calculator/spec.md
 * @implements AC-01, AC-02, AC-03, AC-04, AC-05
 */
"use client";

import { useState, useCallback } from "react";
import { calculateDiscountedPrice } from "@/lib/discount";
import { calculateTotalPrice } from "@/lib/tax";

export function DiscountCalculator() {
  const [priceInput, setPriceInput] = useState("");
  const [couponCode, setCouponCode] = useState("");
  const [includeTax, setIncludeTax] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    originalPrice: number;
    discountAmount: number;
    discountedPrice: number;
    taxIncludedPrice?: number;
  } | null>(null);

  const handleCalculate = useCallback(() => {
    // 価格の入力チェック
    if (priceInput.trim() === "") {
      setError("価格を入力してください");
      setResult(null);
      return;
    }

    const price = Number(priceInput);

    if (isNaN(price)) {
      setError("数値を入力してください");
      setResult(null);
      return;
    }

    if (price < 0) {
      setError("価格は0以上の数値を入力してください");
      setResult(null);
      return;
    }

    try {
      // 割引計算
      const discountResult = calculateDiscountedPrice(price, couponCode);

      // 税込計算
      let taxIncludedPrice: number | undefined;
      if (includeTax) {
        taxIncludedPrice = calculateTotalPrice(discountResult.discountedPrice);
      }

      setError(null);
      setResult({
        originalPrice: discountResult.originalPrice,
        discountAmount: discountResult.discountAmount,
        discountedPrice: discountResult.discountedPrice,
        taxIncludedPrice,
      });
    } catch (e) {
      if (e instanceof Error) {
        setError(e.message);
      } else {
        setError("エラーが発生しました");
      }
      setResult(null);
    }
  }, [priceInput, couponCode, includeTax]);

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriceInput(e.target.value);
    setError(null);
    setResult(null);
  };

  const handleCouponChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCouponCode(e.target.value);
    setError(null);
    setResult(null);
  };

  const handleTaxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setIncludeTax(e.target.checked);
    setResult(null);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">割引計算</h2>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            価格
          </label>
          <input
            id="price"
            type="text"
            value={priceInput}
            onChange={handlePriceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            placeholder="価格を入力"
            aria-describedby={error ? "error-message" : undefined}
            data-testid="price-input"
          />
        </div>

        <div>
          <label
            htmlFor="coupon"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            クーポンコード（任意）
          </label>
          <input
            id="coupon"
            type="text"
            value={couponCode}
            onChange={handleCouponChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            placeholder="クーポンコードを入力"
            data-testid="coupon-input"
          />
        </div>

        <div className="flex items-center">
          <input
            id="includeTax"
            type="checkbox"
            checked={includeTax}
            onChange={handleTaxChange}
            className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
            data-testid="include-tax-checkbox"
          />
          <label
            htmlFor="includeTax"
            className="ml-2 block text-sm text-gray-700"
          >
            税込価格を計算する
          </label>
        </div>

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          data-testid="calculate-button"
        >
          計算する
        </button>

        {error && (
          <div
            id="error-message"
            className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md"
            role="alert"
            data-testid="error-message"
          >
            {error}
          </div>
        )}

        {result && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-md space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">元の価格:</span>
              <span className="font-semibold text-gray-900" data-testid="original-price">
                {result.originalPrice.toLocaleString()}円
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">割引額:</span>
              <span className="font-semibold text-gray-900" data-testid="discount-amount">
                {result.discountAmount.toLocaleString()}円
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">割引後価格:</span>
              <span className="font-bold text-lg text-gray-900" data-testid="discounted-price">
                {result.discountedPrice.toLocaleString()}円
              </span>
            </div>
            {result.taxIncludedPrice !== undefined && (
              <div className="flex justify-between border-t pt-2 mt-2">
                <span className="text-gray-600">税込価格:</span>
                <span className="font-bold text-lg text-gray-900" data-testid="tax-included-price">
                  {result.taxIncludedPrice.toLocaleString()}円
                </span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
