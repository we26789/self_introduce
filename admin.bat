@echo off
echo ========================================
echo   后台管理 - 启动中...
echo ========================================
echo.
echo 启动开发服务器...
echo 后台管理地址: http://localhost:5173/#/admin
echo.
echo 按 Ctrl+C 停止服务器
echo ========================================
echo.
start http://localhost:5173/#/admin
npx vite
pause
