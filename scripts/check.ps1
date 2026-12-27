# 区切りの検査: 構文・外部 URL チェック + 変更の概要 (依頼外の差分が混ざっていないかの確認用)
# 使い方: pwsh -NoProfile -File scripts\check.ps1 [-Diff]   (-Diff で差分の本体も出す)
param([switch]$Diff)
$ErrorActionPreference = 'Stop'
$repo = '/home/sunone/develop/calendar00'
$node = '/home/sunone/.nix-profile/bin/node'  # Nix の Node。版が上がってもこのパスは変わらない
& wsl.exe -d Ubuntu -e $node "$repo/scripts/check.mjs"
$code = $LASTEXITCODE
Write-Host "`n--- 変更の概要 ---"
& wsl.exe -d Ubuntu -e git -C $repo status --short
& wsl.exe -d Ubuntu -e git -C $repo diff --stat
if ($Diff) { & wsl.exe -d Ubuntu -e git -C $repo diff -U2 }
exit $code
