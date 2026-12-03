# 12306 · 第 01 组新增测试

组长为杨佳源（Jessica）。本次提交账号为 qry-Sylvia。测试版本为课程 main 的 cfacdb1322043bbd3b34b90ac74ad65fef9595c7。

- [08 · 售票日历把星期二的日期排到了星期日列](08-calendar-weekdays.md)
- [09 · 首次登录已出现从未添加的常旅客](09-extra-seeded-passenger.md)
- [10 · 同一未支付订单在列表里丢失具体车站](10-order-stations.md)
- [13 · 注册表单的出生日期无法从日历选择](13-registration-date-picker.md)

## 手工复现

在全新课程仓库副本中进入 applications/12306，运行 `sh start.sh`（Windows 运行 `start.bat`），打开终端显示的地址。使用各用例指定的课程预置账号，密码均为 `Password123!`。应用采用内置的 2026 年 7 月时钟。整套重跑请换用另一份全新应用数据。自动化和手工复现均通过用户界面操作。

## 自动化与实测

在单独的终端进入本 README 所在目录。需要 Node.js 22+ 和 Playwright；本次使用 Playwright 1.62.1。将下方端口替换为实际启动端口。第三个命令会生成本轮截图；可把标准输出重定向到 JSONL 文件保存断言结果。

```sh
npm install --no-save --package-lock=false playwright@1.62.1
npx playwright install chromium
node reproduce.cjs http://127.0.0.1:3000 run-evidence
```

每行输出一个用例的期望与实测值。PASS 表示符合需求，FAIL 表示观察到差异，ERROR 表示执行失败。全部符合时退出码为 0；出现需求差异时为 1；执行出错时为 2。两次运行分别从全新本地数据库启动，四例的实测值逐项一致。预期依据课程需求、参考图、时刻表和同一订单的页面对照；本次运行对象为课程提供的目标实现。

[第一次运行](evidence/run-1.jsonl) · [第二次运行](evidence/run-2.jsonl) · [复现脚本](reproduce.cjs)
