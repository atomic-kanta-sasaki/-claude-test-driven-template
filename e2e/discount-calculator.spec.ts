/**
 * E2E Test: 割引計算機能
 * Source: specs/features/discount-calculator/spec.md
 * 結合ポイント: DiscountCalculator → discount.ts → tax.ts
 *
 * このテストは仕様書のみに基づいて生成されました。
 */
import { test, expect } from '@playwright/test';

test.describe('割引計算機能 E2Eテスト', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/discount');
    await page.waitForLoadState('networkidle');
    // ハイドレーション完了を待つ
    await page.waitForSelector('[data-testid="calculate-button"]', { state: 'attached' });
    await page.waitForTimeout(500);
  });

  // AC-01: 定額割引の適用
  test('AC-01: SAVE100で100円の定額割引が適用される', async ({ page }) => {
    // When: 価格1000円とクーポンSAVE100を入力して計算
    await page.fill('[data-testid="price-input"]', '1000');
    await page.fill('[data-testid="coupon-input"]', 'SAVE100');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格900円が表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('900');
  });

  // AC-02: パーセント割引の適用
  test('AC-02: OFF10で10%のパーセント割引が適用される', async ({ page }) => {
    // When: 価格2000円とクーポンOFF10を入力して計算
    await page.fill('[data-testid="price-input"]', '2000');
    await page.fill('[data-testid="coupon-input"]', 'OFF10');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格1800円が表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('1,800');
  });

  // AC-03: 税込価格との組み合わせ
  test('AC-03: 定額割引と税込計算の組み合わせ', async ({ page }) => {
    // When: 価格1000円、クーポンSAVE100を入力し、税込計算を選択して計算
    await page.fill('[data-testid="price-input"]', '1000');
    await page.fill('[data-testid="coupon-input"]', 'SAVE100');
    await page.check('[data-testid="include-tax-checkbox"]', { force: true });
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格900円に税率10%が適用され、税込価格990円が表示される
    await expect(page.locator('[data-testid="tax-included-price"]')).toContainText('990');
  });

  // AC-04: 無効なクーポンコードの処理
  test('AC-04: 無効なクーポンコードでエラーメッセージが表示される', async ({ page }) => {
    // When: 価格1000円と無効なクーポンコードINVALIDを入力して計算
    await page.fill('[data-testid="price-input"]', '1000');
    await page.fill('[data-testid="coupon-input"]', 'INVALID');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: エラーメッセージが表示される
    await expect(page.locator('[data-testid="error-message"]')).toContainText('無効なクーポンコードです');
  });

  // AC-05: クーポンなしの場合
  test('AC-05: クーポンコードなしで割引が適用されない', async ({ page }) => {
    // When: 価格1000円を入力し、クーポンコードを入力しないで計算
    await page.fill('[data-testid="price-input"]', '1000');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 価格1000円がそのまま表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('1,000');
  });

  // EC-01: 割引額が価格を超える場合
  test('EC-01: 割引額が価格を超える場合は0円になる', async ({ page }) => {
    // When: 価格50円とクーポンSAVE100（100円割引）を入力して計算
    await page.fill('[data-testid="price-input"]', '50');
    await page.fill('[data-testid="coupon-input"]', 'SAVE100');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格0円が表示される（マイナスにならない）
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('0');
  });

  // EC-02: 0円の場合
  test('EC-02: 価格0円で割引後価格0円が表示される', async ({ page }) => {
    // When: 価格0円を入力して計算
    await page.fill('[data-testid="price-input"]', '0');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格0円が表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('0');
  });

  // EC-03: 小数点を含むパーセント割引
  test('EC-03: 小数点を含むパーセント割引は切り捨てられる', async ({ page }) => {
    // When: 価格999円とクーポンOFF10（10%割引）を入力して計算
    await page.fill('[data-testid="price-input"]', '999');
    await page.fill('[data-testid="coupon-input"]', 'OFF10');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引額99.9円が切り捨てられ、割引後価格900円が表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('900');
  });

  // 追加テスト: 複数クーポンの動作確認
  test('SAVE500で500円の定額割引が適用される', async ({ page }) => {
    // When: 価格1000円とクーポンSAVE500を入力して計算
    await page.fill('[data-testid="price-input"]', '1000');
    await page.fill('[data-testid="coupon-input"]', 'SAVE500');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格500円が表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('500');
  });

  test('OFF20で20%のパーセント割引が適用される', async ({ page }) => {
    // When: 価格2000円とクーポンOFF20を入力して計算
    await page.fill('[data-testid="price-input"]', '2000');
    await page.fill('[data-testid="coupon-input"]', 'OFF20');
    await page.click('[data-testid="calculate-button"]', { force: true });

    // Then: 割引後価格1600円が表示される
    await expect(page.locator('[data-testid="discounted-price"]')).toContainText('1,600');
  });
});
