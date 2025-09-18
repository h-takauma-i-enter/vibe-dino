---
description: "指定したGitHub issueの詳細を取得し、内容に基づいて適切なfeatureブランチを作成して作業を開始します。"
---

## Issue作業開始

指定したGitHub issueの詳細を取得し、内容に基づいて適切なfeatureブランチを作成して作業を開始します。

### 使い方

```bash
# issue番号を指定して作業開始
/start-issue <issue-number>
```

### 基本例

```bash
# issue #2 で作業開始
/start-issue 2
```

### 実行される処理

1. `gh issue view $ARGUMENTS` でissue詳細を表示
2. issue内容を分析して適切なブランチ名を提案
3. ブランチを作成・切り替え
4. 作業開始準備完了

### Claude への指示

issue番号 $ARGUMENTS の詳細を取得し、以下の手順で作業を開始してください：

1. `gh issue view $ARGUMENTS` を実行してissue詳細を表示
2. issue内容（タイトル、説明、タスク詳細）を分析
3. 適切なブランチ名を決定（例：`feature/TASK-102-attendance-api`）
4. `git checkout -b <決定したブランチ名>` でブランチ作成・切り替え
5. issue内容に基づいて計画立案
6. 作業準備完了を報告

### ブランチ命名のガイドライン

- パターン: `feature/TASK-<issue-number>-<meaningful-description>`
- descriptionはissue内容から判断して簡潔に
- kebab-case（ハイフン区切り）を使用
- 英語で命名

### 注意事項

- 現在のブランチがcleanな状態で実行
- 有効なissue番号を指定
- 同名ブランチが既存の場合は適切に対応