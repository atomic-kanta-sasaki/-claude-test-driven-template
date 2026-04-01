/**
 * @spec specs/features/discount-calculator/spec.md
 * @implements AC-01, AC-02, AC-03, AC-04, AC-05, EC-01, EC-02, EC-03
 */
import { DiscountCalculator } from "@/components/DiscountCalculator";

export default function DiscountPage() {
  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          割引計算機能
        </h1>
        <p className="text-gray-600 mb-8">
          クーポンコードを入力すると割引が適用されます。定額割引とパーセント割引の2種類をサポートしています。
        </p>

        <div className="mb-8">
          <h2 className="text-xl font-semibold text-gray-800 mb-3">
            利用可能なクーポンコード
          </h2>
          <div className="bg-white p-4 rounded-lg shadow">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-2 px-3 text-gray-700">コード</th>
                  <th className="text-left py-2 px-3 text-gray-700">タイプ</th>
                  <th className="text-left py-2 px-3 text-gray-700">割引内容</th>
                </tr>
              </thead>
              <tbody className="text-gray-900">
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">SAVE100</td>
                  <td className="py-2 px-3">定額</td>
                  <td className="py-2 px-3">100円割引</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">SAVE500</td>
                  <td className="py-2 px-3">定額</td>
                  <td className="py-2 px-3">500円割引</td>
                </tr>
                <tr className="border-b">
                  <td className="py-2 px-3 font-mono">OFF10</td>
                  <td className="py-2 px-3">パーセント</td>
                  <td className="py-2 px-3">10%割引</td>
                </tr>
                <tr>
                  <td className="py-2 px-3 font-mono">OFF20</td>
                  <td className="py-2 px-3">パーセント</td>
                  <td className="py-2 px-3">20%割引</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <DiscountCalculator />
      </div>
    </main>
  );
}
