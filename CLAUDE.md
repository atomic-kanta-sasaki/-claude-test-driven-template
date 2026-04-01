@AGENTS.md

# CLAUDE.md - AI Test Safety Guidelines

このプロジェクトは「テスト安全」な開発ワークフローを実現するためのテンプレートです。
**ユーザーは普通にチャットするだけ**で、AIが自動的にテスト安全なワークフローを実行します。

## プロジェクト構成

```
├── src/                      # 実装コード
├── specs/                    # 仕様書（Given/When/Then形式）
├── plans/                    # 実装計画
├── e2e/                      # E2Eテスト（Playwright）
└── .claude/
    ├── agents/               # サブエージェント定義
    │   ├── implementer.md    # 実装Agent（全ツール）
    │   └── test-generator.md # テストAgent（Readなし）
    ├── skills/               # スキル定義（手動実行用）
    ├── rules/                # パス固有ルール
    └── settings.json         # 権限・Hooks設定
```

## 自動ワークフロー

ユーザーから機能実装を依頼されたら、以下を**自動的に**実行：

```
ユーザー：「〇〇機能を作って」
    │
    ▼
┌─────────────────────────────────────┐
│ Step 1: 仕様と計画を作成             │
│   - specs/features/{name}/spec.md   │
│   - plans/{name}/plan.md            │
│   - ユーザーに確認                   │
└─────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────┐
│ Step 2: 並列でAgentを起動            │
│                                     │
│   ┌─────────────┐ ┌─────────────┐   │
│   │implementer  │ │test-generator│  │
│   │ (実装Agent) │ │(テストAgent) │   │
│   │             │ │              │   │
│   │ 全ツール    │ │ Write のみ   │   │
│   │ Read可      │ │ ※Readなし   │   │
│   └─────────────┘ └─────────────┘   │
└─────────────────────────────────────┘
    │
    ▼
┌─────────────────────────────────────┐
│ Step 3: テスト実行・結果報告          │
│   - npm run test:run                │
└─────────────────────────────────────┘
```

## サブエージェント

| Agent | tools | 役割 |
|-------|-------|------|
| `implementer` | Read, Write, Edit, Glob, Grep, Bash | 実装を担当 |
| `test-generator` | **Write, Bash のみ** | テスト生成を担当 |

**重要**: `test-generator`は**Readツールを持っていない**ため、src/を物理的に読めません。
これが「テスト安全」の技術的担保です。

## Agent起動方法

Task toolで `subagent_type` に `implementer` / `test-generator` を指定：

```
Task tool:
  subagent_type: implementer
  prompt: |
    以下の機能を実装してください。
    ## 仕様書
    {spec.mdの全文を埋め込む}
    ## 計画書
    {plan.mdの全文を埋め込む}
```

**test-generatorへはspec/planの内容をプロンプトに埋め込んで渡す**（Readがないため）

## 技術的担保

### ツール制限による物理的遮断

```yaml
# .claude/agents/test-generator.md
tools: Write, Bash  # ← Readがない！
```

- Readツールがないため物理的にファイルを読めない
- プロンプトで渡された情報のみでテストを書く
- 構造的遮断（「お願い」ではない）

### 並列実行による追加保証

```
時間軸 ─────────────────────────────→

implementer:     [実装中...]──[完了]
test-generator:  [テスト生成中...]──[完了]
                      ↑
                同時に開始するので、
                仮にReadがあっても実装はまだ存在しない
```

## 設定ファイル

### .claude/rules/

パス固有のルールを定義：
- `src.md` - 実装コードのルール
- `specs.md` - 仕様書のルール
- `tests.md` - テストファイルのルール
- `e2e.md` - E2Eテストのルール

### .claude/settings.json

- 権限設定（allow/deny patterns）
- Hooks設定（PostToolUseでPrettier自動フォーマット）

## スキル（手動実行用）

`.claude/skills/` に定義。自動ワークフローを使わない場合：

| スキル | 説明 |
|--------|------|
| `/spec {name}` | 仕様書を作成 |
| `/plan {name}` | 実装計画を作成 |
| `/impl {name}` | 実装のみ実行 |
| `/test-unit {name}` | ユニットテスト生成のみ |
| `/test-it {name}` | 結合テスト生成のみ |

## Given/When/Then形式

仕様は必ずBDD形式で記述：

```markdown
### AC-01: 正常ログイン
- **Given**: ログインページを開いている
- **When**: 正しいメールとパスワードを入力する
- **Then**: ダッシュボードに遷移する
```

## テスト失敗時の判断

1. テストがspecに基づいているか確認
2. **spec合致** → 実装側のバグ（テストは修正しない）
3. **spec乖離** → テスト側を修正
4. 判断困難 → 人間にエスカレーション

## npm scripts

```bash
npm run dev           # 開発サーバー
npm run test          # Vitest（watchモード）
npm run test:run      # Vitest（単発実行）
npm run test:coverage # カバレッジレポート
npm run test:e2e      # Playwright E2Eテスト
npm run test:mutation # Strykerミューテーションテスト
```
