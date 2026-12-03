# 09 · 首次登录已出现从未添加的常旅客

**需求依据**　REQ-7.1、REQ-8.3.3.2。[课程需求](../../../requirements/requirements.yaml)

**测试设计**　白盒，覆盖从空库初始化的分支。backend/app.py 的 ensure_initialised 在创建本人记录后，还会为 SEED_BOOKING_PASSENGERS 中的账号插入一名常旅客。取样账号为 booking_edit_user。

**新增覆盖**　基线在进入确认页前调用 helpers.ts 中的 confirmation 和 booking，由辅助函数先新增乘客。本例在任何新增操作前检查初始列表。 [对应基线](../../baseline/REQ-8.3.3.2.spec.ts)

## 复现步骤

使用索引中说明的干净实例与课程账号密码。

1. 启动全新实例，用 booking_edit_user 登录。
2. 进入 My 12306 → Information management → My Passengers。不要添加乘客，记录列表中的姓名和护照号。

**预期**　按该用例的初始数据约束，只应看到账号本人。其他常旅客由测试通过界面添加。

**实测**　列表有本人 P20261147 和额外的 Passenger Example（P20269992）。

[09-first-login](evidence/09-first-login.png)
