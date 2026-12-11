# healthSequenceHelper(健康记录类型常量)
---
# healthSequenceHelper(健康记录类型常量)
本模块提供健康记录数据类型常量及数据模型。
**起始版本：** 5.0.0(12)
#### 导入模块
```typescript
import { healthStore } from '@kit.HealthServiceKit';
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f1/v3/Ci7SEV0BTEmF2K0taxWKWQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093815Z&HW-CC-Expire=86400&HW-CC-Sign=05C5D43E63629F2B8C1A92D38DF58B5F1F26634F361864B714FE819B9E1A006B)
此模块为healthStore子模块，需通过healthStore.healthSequenceHelper方式使用。
#### sleepRecord
夜间睡眠数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| DATA_TYPE | [healthStore.DataType](health-api-healthstore.md) | 夜间睡眠数据类型。 |
#### Model
type Model = healthModels.SleepRecord
夜间睡眠健康记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.SleepRecord](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 夜间睡眠健康记录数据模型。 |
#### Fields
type Fields = healthFields.Sleep
夜间睡眠健康记录数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.Sleep](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 夜间睡眠健康记录数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.SleepDetail
睡眠详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SleepDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 睡眠详情数据字段列表。 |
#### sleepNapRecord
零星小睡数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| DATA_TYPE | [healthStore.DataType](health-api-healthstore.md) | 零星小睡数据类型。 |
#### Model
type Model = healthModels.SleepNapRecord
零星小睡健康记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.SleepNapRecord](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 零星小睡健康记录数据模型。 |
#### Fields
type Fields = healthFields.SleepNap
零星小睡健康记录数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SleepNap](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 零星小睡健康记录数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.SleepDetail
睡眠详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SleepDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 睡眠详情数据字段列表。 |