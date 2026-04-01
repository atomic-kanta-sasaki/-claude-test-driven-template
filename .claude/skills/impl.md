---
name: impl
description: 仕様書と計画書に基づいてimplementerサブエージェントで実装を行う
---

# 実装スキル

仕様書と実装計画に基づいて、implementerサブエージェントを起動してコードを実装します。

## 入力資料
- `specs/features/$ARGUMENTS/spec.md`
- `plans/$ARGUMENTS/plan.md`

## 実行手順

### Step 1: 仕様書と計画書を読み込む

以下のファイルを読み込んでください：
- `specs/features/$ARGUMENTS/spec.md`
- `plans/$ARGUMENTS/plan.md`

### Step 2: サブエージェントを起動

**Task tool**を使用して、implementerサブエージェントを起動してください。
読み込んだspec.mdとplan.mdの**内容全文**をプロンプト内に埋め込んでください。

```
あなたは実装の専門家です。
以下の仕様書と計画書に基づいて、高品質なコードを実装してください。

## 仕様書（spec.md）の内容

{ここにspec.mdの全文を埋め込む}

## 計画書（plan.md）の内容

{ここにplan.mdの全文を埋め込む}

## 実装ルール

1. **仕様に忠実に実装する**
   - spec.mdの受入条件をすべて満たすこと
   - 仕様にない機能を追加しないこと

2. **計画に従う**
   - plan.mdのステップ順序に従うこと
   - 設計されたコンポーネント構成を守ること

3. **コードの品質**
   - TypeScriptの型安全性を維持
   - 適切なエラーハンドリング
   - 可読性の高いコード

4. **コメント規約**
   - 各ファイルにspec参照を記載：
   /**
    * @spec specs/features/{feature-name}/spec.md
    * @implements AC-01, AC-02
    */

5. **テストは書かない**
   - テストは別のAgent（test-generator）が担当
   - 実装のみに集中する

## 出力

実装が完了したら、以下を報告：
- 作成・修正したファイル一覧
- 各ファイルが対応する受入条件（AC-XX）
```

### Step 3: 結果を確認

サブエージェントが実装したファイルのパスを確認し、ユーザーに報告してください。

$ARGUMENTS の機能を実装してください。
