# 13 · 注册表单的出生日期无法从日历选择

**需求依据**　REQ-2.1.1。[课程需求](../../../requirements/requirements.yaml)

**测试设计**　白盒，检查注册页日期输入的交互路径。frontend/js/pages-public.js 将 reg-dob 渲染成普通 text 输入，注册页 bind 未给它绑定日期选择器。需求完整描述明确要求 Date of birth 提供 date picker。

**新增覆盖**　基线检查注册入口与表单字段；注册辅助函数直接填入日期文本，未检验用户能否通过日历选日期。本例检查注册页生日字段，08 例检查购票日历中已显示日期的星期位置。 [对应基线](../../baseline/REQ-2.1.1.spec.ts)

## 复现步骤

使用索引中说明的干净实例与课程账号密码。

1. 未登录，从首页右上角点击 Register。
2. 点击 Date of birth 输入框，查看是否出现日历或原生日期选择器，尝试不键入字符而选择生日。

**预期**　用户能打开日期选择器并选择出生日期。

**实测**　点击后只有普通文本框和 YYYY-MM-DD 占位；没有可选择的日历日期。浏览器读到的输入类型为 text。

[13-birthdate-control](evidence/13-birthdate-control.png)
