# AI Test-Safe Next.js Template

AIがテストを生成する際に「実装を見てしまう」ことによる品質低下を防ぐ、テスト安全なNext.jsテンプレートです。

**ユーザーは普通にチャットするだけ。** Claude Codeが自動的にテスト安全なワークフローを実行します。

## 背景と問題

AIにテストを書かせる際、実装コードを参照させると「トートロジカルテスト」が発生します。

**トートロジカルテストとは：**
- 実装のロジックをそのまま期待値に転写してしまう問題
- 例：税率10%のはずが `price * 0.08` と実装されていた場合、AIは `expect(calculateTax(100)).toBe(8)` と書いてしまう
- カバレッジ87%でもミューテーションスコア38%という事態が発生

**解決策：**
- AIに実装を見せずに仕様（Given/When/Then形式）だけを見せてテストを書かせる
- エージェント分離によりテスト精度61%→87.8%に向上

参考記事: [AIが書いたテスト品質の問題と解決策](https://zenn.dev/ryuka_lucas/articles/agent-teams-ai-test-cheating)

## 技術スタック

- **Next.js 16** (App Router)
- **TypeScript**
- **Vitest** - ユニットテスト
- **Playwright** - E2Eテスト
- **Stryker** - ミューテーションテスト
- **Claude Code** - AIアシスタント + サブエージェント

## セットアップ

```bash
# 1. 依存関係のインストール
npm install

# 2. Playwrightブラウザのインストール
npx playwright install chromium

# 3. 開発サーバーの起動
npm run dev
```

## 使い方（シンプル）

**普通にClaude Codeとチャットするだけです。**

```
あなた：「ユーザーログイン機能を作って」
    ↓
Claude：仕様書と計画を作成 → 確認を求める
    ↓
あなた：「OK」
    ↓
Claude：並列でAgentを起動
    ├─ 実装Agent → src/に実装
    └─ テストAgent → テストを生成（src/は見れない）
    ↓
Claude：テストを実行して結果を報告
```

スラッシュコマンドを覚える必要はありません。

## 技術的担保：なぜ「実装を見ない」が保証されるのか

### Claude Code公式のサブエージェント機能を使用

`.claude/agents/` ディレクトリに定義されたサブエージェントを使用：

| Agent | tools | 役割 |
|-------|-------|------|
| `implementer` | Read, Write, Edit, Glob, Grep, Bash | 実装を担当 |
| `test-generator` | **Write, Bash のみ** | テスト生成を担当 |

### Readツール制限による物理的遮断

```yaml
# .claude/agents/test-generator.md
tools: Write, Bash  # ← Readがない！
```

**`test-generator`はReadツールを持っていないため、src/を物理的に読めません。**

- src/を読もうとしても、ツールがないので不可能
- プロンプトで渡された仕様書の情報のみでテストを書く
- これはプロンプトの「お願い」ではなく、ツール制限による構造的遮断

### 並列実行による追加保証

```
時間軸 ─────────────────────────────────────→

implementer:     [仕様を読む]──[実装中...]──[完了]
test-generator:  [プロンプトを受け取る]──[テスト生成中...]──[完了]
                        ↑
                  同時に開始するので、
                  仮にReadがあっても実装はまだ存在しない
```

### 研究結果に基づく効果

| 対策 | 効果 |
|------|------|
| 実装コードへのアクセス制限 | チート率≒0%（ImpossibleBench実証） |
| エージェント分離 | テスト生成精度 61% → 87.8% |
| コンテキスト分離 | HumanEval pass@1 67% → 96.3% |

## プロジェクト構造

```
├── src/                          # 実装コード
│   ├── app/                      # Next.js App Router
│   ├── components/               # UIコンポーネント
│   └── lib/                      # ビジネスロジック
├── specs/                        # 仕様書
│   └── features/                 # 機能別仕様（Given/When/Then形式）
├── plans/                        # 実装計画
├── e2e/                          # E2Eテスト (Playwright)
├── .claude/
│   ├── agents/                   # サブエージェント定義（公式機能）
│   │   ├── implementer.md        # 実装Agent（全ツール使用可能）
│   │   └── test-generator.md     # テストAgent（Readツールなし）
│   ├── skills/                   # スキル定義（手動実行用）
│   │   ├── spec.md               # 仕様書作成
│   │   ├── plan.md               # 計画作成
│   │   ├── impl.md               # 実装
│   │   ├── test-unit.md          # ユニットテスト生成
│   │   └── test-it.md            # 結合テスト生成
│   ├── rules/                    # パス固有ルール
│   │   ├── src.md                # src/ディレクトリのルール
│   │   ├── specs.md              # specs/ディレクトリのルール
│   │   ├── tests.md              # テストファイルのルール
│   │   └── e2e.md                # E2Eテストのルール
│   └── settings.json             # 権限・Hooks設定
├── CLAUDE.md                     # AI設定・ワークフロー定義
├── vitest.config.mts             # Vitest設定
├── playwright.config.ts          # Playwright設定
└── stryker.config.json           # Stryker設定
```

## Claude Code設定ファイル

### .claude/agents/

サブエージェントの定義。`tools`フィールドで使用可能なツールを制限。

### .claude/skills/

手動実行用のスキル定義。`/skill-name {args}` で呼び出し可能。

### .claude/rules/

パス固有のルール。特定ディレクトリ内のファイル編集時に自動適用。

### .claude/settings.json

```json
{
  "permissions": {
    "allow": ["Bash(npm run *)", "Read", "Write", ...],
    "deny": ["Bash(rm -rf /)", ...]
  },
  "hooks": {
    "PostToolUse": [
      {
        "matcher": "Write|Edit",
        "hooks": [{ "type": "command", "command": "npx prettier --write $TOOL_FILE_PATH" }]
      }
    ]
  }
}
```

## スキル（手動実行用）

自動ワークフローを使わず、個別に実行したい場合：

| スキル | 説明 |
|--------|------|
| `/spec {name}` | 仕様書を作成 |
| `/plan {name}` | 実装計画を作成 |
| `/impl {name}` | 実装のみ実行 |
| `/test-unit {name}` | ユニットテスト生成のみ |
| `/test-it {name}` | 結合テスト生成のみ |

## テスト失敗時の判断ルール

1. テストがspecに基づいているか確認
2. **spec合致** → 実装側のバグ（テストは修正しない）
3. **spec乖離** → テスト側を修正
4. 判断困難 → 人間にエスカレーション

## npm scripts

| コマンド | 説明 |
|----------|------|
| `npm run dev` | 開発サーバー起動 |
| `npm run build` | プロダクションビルド |
| `npm run test` | Vitestウォッチモード |
| `npm run test:run` | Vitest単発実行 |
| `npm run test:coverage` | カバレッジレポート |
| `npm run test:e2e` | Playwright E2Eテスト |
| `npm run test:mutation` | Strykerミューテーションテスト |

## サンプル機能

このテンプレートには「税金計算機能」のサンプルが含まれています。

- 仕様書: `specs/features/tax-calculator/spec.md`
- 計画: `plans/tax-calculator/plan.md`
- 実装: `src/lib/tax.ts`, `src/components/TaxCalculator.tsx`
- テスト: `src/lib/tax.test.ts`, `e2e/tax-calculator.spec.ts`
- 画面: http://localhost:3000/tax

## ライセンス

MIT
