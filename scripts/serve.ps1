# ローカルサーバーを起動して、ブラウザで開く (DEV 表示・PWA の確認用。ファイル直開きだと LOCAL 表示になる)
# 使い方: pwsh -NoProfile -File scripts\serve.ps1 [-Port 8000]   (Ctrl+C で止める)
param([int]$Port = 8000)
$repo = '/home/sunone/develop/calendar00'
Start-Process "http://localhost:$Port/"
& wsl.exe -d Ubuntu -e python3 -m http.server $Port --bind 127.0.0.1 --directory $repo
