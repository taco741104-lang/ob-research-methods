@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo ======================================================
echo   正在將「組織行為量化研究方法平台」同步推送到 GitHub...
echo ======================================================
git add .
git commit -m "Update OB research methods hub"
git push -u origin main
echo.
echo 若看到 pushed 或 Everything up-to-date 即代表同步成功！
echo 你的線上平台網址：https://taco741104-lang.github.io/ob-research-methods/
echo.
pause
