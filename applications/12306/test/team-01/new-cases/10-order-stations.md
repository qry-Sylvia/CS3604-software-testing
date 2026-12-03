# 10 · 同一未支付订单在列表里丢失具体车站

**需求依据**　REQ-5.3.2、REQ-8.4。[课程需求](../../../requirements/requirements.yaml)

**测试设计**　白盒，跨页面核对同一订单。frontend/js/pages-personal.js 的 currentOrdersTable 在车站列取 from_city 与 to_city；支付页读取 from_station 与 to_station。选择两端站名都与城市名不同的 G1001。

**新增覆盖**　基线用子串 Shanghai、Beijing 检查订单行，没有对照同一订单号下两个车站字段的完整值。 [对应基线](../../baseline/REQ-5.3.2.spec.ts)

## 复现步骤

使用索引中说明的干净实例与课程账号密码。

1. 用 orders_unpaid_user 登录，查询 2026-07-22 上海至北京的 G1001。选本人，选 Standing ticket，点击 Place order、Confirm。
2. 在支付页记下订单号和两端站名，保留未支付状态。
3. 进入 My 12306 → Order center → Ticket orders → Uncompleted orders，以订单号定位同一行，读取 Departure station 和 Arrival station。

**预期**　列表中应显示支付页和该车次时刻表给出的 Shanghai Hongqiao、Beijing South。

**实测**　支付页的两个站名正确，订单列表却仅显示 Shanghai、Beijing。

[10-payment](evidence/10-payment.png) · [10-order-list](evidence/10-order-list.png)
