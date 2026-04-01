/**
 * @spec specs/features/tax-calculator/spec.md
 * @implements AC-01, AC-02, AC-03, EC-01, EC-02, EC-03, EC-04
 */
"use client";

import { useState, useCallback } from "react";
import {
  validatePrice,
  calculateTax,
  calculateTotalPrice,
  TaxRate,
} from "@/lib/tax";

export function TaxCalculator() {
  const [priceInput, setPriceInput] = useState("");
  const [taxRate, setTaxRate] = useState<TaxRate>("standard");
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{
    tax: number;
    total: number;
  } | null>(null);

  const handleCalculate = useCallback(() => {
    const validation = validatePrice(priceInput);

    if (!validation.valid) {
      setError(validation.error || null);
      setResult(null);
      return;
    }

    const price = Number(priceInput);
    setError(null);
    setResult({
      tax: calculateTax(price, taxRate),
      total: calculateTotalPrice(price, taxRate),
    });
  }, [priceInput, taxRate]);

  const handlePriceChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPriceInput(e.target.value);
    setError(null);
    setResult(null);
  };

  const handleRateChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setTaxRate(e.target.value as TaxRate);
    setResult(null);
  };

  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-6 text-gray-800">税金計算</h2>

      <div className="space-y-4">
        <div>
          <label
            htmlFor="price"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            価格（税抜）
          </label>
          <input
            id="price"
            type="text"
            value={priceInput}
            onChange={handlePriceChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
            placeholder="価格を入力"
            aria-describedby={error ? "price-error" : undefined}
          />
        </div>

        <div>
          <label
            htmlFor="taxRate"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            税率
          </label>
          <select
            id="taxRate"
            value={taxRate}
            onChange={handleRateChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900"
          >
            <option value="standard">標準税率（10%）</option>
            <option value="reduced">軽減税率（8%）</option>
          </select>
        </div>

        <button
          onClick={handleCalculate}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        >
          計算する
        </button>

        {error && (
          <div
            id="price-error"
            className="p-3 bg-red-100 border border-red-400 text-red-700 rounded-md"
            role="alert"
          >
            {error}
          </div>
        )}

        {result && (
          <div className="p-4 bg-green-50 border border-green-200 rounded-md space-y-2">
            <div className="flex justify-between">
              <span className="text-gray-600">消費税額:</span>
              <span className="font-semibold text-gray-900" data-testid="tax-amount">
                {result.tax.toLocaleString()}円
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">税込価格:</span>
              <span className="font-bold text-lg text-gray-900" data-testid="total-price">
                {result.total.toLocaleString()}円
              </span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
