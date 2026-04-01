/**
 * IT: 税金計算機能
 * Source: specs/features/tax-calculator/spec.md — US-01
 * 結合ポイント: TaxCalculator → tax.ts → page.tsx
 *
 * このテストは仕様書のみに基づいて生成されました。
 * 実装コードは参照していません。
 */
import { test, expect } from "@playwright/test";

test.describe("税金計算機能 結合テスト", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/tax");
  });

  // AC-01〜AC-03 を通した最長パス: 標準税率での計算フロー
  test("正常フロー: 標準税率で税込価格を計算する", async ({ page }) => {
    // Given: 税金計算画面を開いている（beforeEachで実行済み）
    await expect(page.locator("h1")).toContainText("消費税計算ツール");

    // When: 価格として1000を入力する
    await page.fill("#price", "1000");

    // And: 標準税率を選択（デフォルト）
    await expect(page.locator("#taxRate")).toHaveValue("standard");

    // And: 計算ボタンをクリック
    await page.click('button:has-text("計算する")');

    // Then: 税込価格1100が表示される
    await expect(page.getByTestId("total-price")).toContainText("1,100円");

    // And: 消費税額100が表示される
    await expect(page.getByTestId("tax-amount")).toContainText("100円");
  });

  // AC-02: 軽減税率フロー
  test("正常フロー: 軽減税率で税込価格を計算する", async ({ page }) => {
    // Given: 税金計算画面を開いている

    // When: 価格として1000を入力する
    await page.fill("#price", "1000");

    // And: 軽減税率を選択
    await page.selectOption("#taxRate", "reduced");

    // And: 計算ボタンをクリック
    await page.click('button:has-text("計算する")');

    // Then: 税込価格1080が表示される
    await expect(page.getByTestId("total-price")).toContainText("1,080円");

    // And: 消費税額80が表示される
    await expect(page.getByTestId("tax-amount")).toContainText("80円");
  });

  // EC-02: 負の価格エラーフロー
  test("エラーフロー: 負の価格を入力するとエラーが表示される", async ({
    page,
  }) => {
    // Given: 税金計算画面を開いている

    // When: 価格として-100を入力する
    await page.fill("#price", "-100");
    await page.click('button:has-text("計算する")');

    // Then: エラーメッセージが表示される
    await expect(page.locator('[role="alert"]')).toContainText(
      "価格は0以上の数値を入力してください"
    );
  });

  // EC-04: 非数値エラーフロー
  test("エラーフロー: 非数値を入力するとエラーが表示される", async ({
    page,
  }) => {
    // Given: 税金計算画面を開いている

    // When: 価格として"abc"を入力する
    await page.fill("#price", "abc");
    await page.click('button:has-text("計算する")');

    // Then: エラーメッセージが表示される
    await expect(page.locator('[role="alert"]')).toContainText(
      "数値を入力してください"
    );
  });

  // EC-01: ゼロ価格
  test("エッジケース: 0円の計算", async ({ page }) => {
    // Given: 税金計算画面を開いている

    // When: 価格として0を入力する
    await page.fill("#price", "0");
    await page.click('button:has-text("計算する")');

    // Then: 税込価格0、消費税額0が表示される
    await expect(page.getByTestId("total-price")).toContainText("0円");
    await expect(page.getByTestId("tax-amount")).toContainText("0円");
  });
});
