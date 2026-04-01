/**
 * @spec specs/features/tax-calculator/spec.md
 */
import { TaxCalculator } from "@/components/TaxCalculator";

export default function TaxPage() {
  return (
    <main className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center text-gray-900 mb-8">
          消費税計算ツール
        </h1>
        <TaxCalculator />
      </div>
    </main>
  );
}
