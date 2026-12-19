# calendar00

`index.html` 1 ファイルで完結する個人用カレンダー。ビルドなし。GitHub Pages (sunonex.github.io/calendar00) に push で公開される。

## 定型作業(スクリプト化済み)
- 検査: `pwsh -NoProfile -File scripts\check.ps1 [-Diff]`
  - インライン JS の構文、外部 URL が CSP の許可先だけか、`debugger` / `console.log` の消し忘れ、変更の概要(`git status` + `diff --stat`)
  - 作業の区切りと commit の前に 1 回走らせる。依頼外の差分が混ざっていないかは、ここの概要で見る
  - 外部 URL を意図して増やしたときは、CSP と `scripts\check.mjs` の `allowed` を両方更新する
- ローカルサーバー: `pwsh -NoProfile -File scripts\serve.ps1 [-Port 8000]`(DEV 表示・PWA の確認用。直開きは LOCAL 表示)
- commit / push: グローバルの `ship.ps1`。この公開リポジトリには最初から `-AllowPublic` を付ける

## 注意
- git は WSL 側でだけ動く。手で打つなら PowerShell から `wsl.exe -d Ubuntu -e git -C /home/sunone/develop/calendar00 ...`(Bash ツールからは Git Bash がパスを書き換えて失敗する)
- 行番号指定の sed 置換は使わない。Edit の一意な文字列で置換する
- このリポジトリの外(`~/develop/` の他ディレクトリ)には触らない
