# exerciseSequenceHelper(锻炼记录类型常量)
---
# exerciseSequenceHelper(锻炼记录类型常量)
本模块提供锻炼记录数据类型常量及数据模型。
**起始版本：** 5.0.0(12)
#### 导入模块
```typescript
import { healthStore } from '@kit.HealthServiceKit';
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/28/v3/poihsoJYQzetRUakGLaxCA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093815Z&HW-CC-Expire=86400&HW-CC-Sign=7D5BE2FE01043316389B352A63B435157405B7E86C5B1183947BCF684EFA01C7)
此模块为healthStore子模块，需通过healthStore.exerciseSequenceHelper方式使用。
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| DATA_TYPE | [healthStore.DataType](health-api-healthstore.md) | 锻炼记录数据类型。 |
#### adventures
户外探险数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 户外探险子数据类型。 |
#### Model
type Model = healthModels.Adventures
户外探险锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Adventures](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 户外探险锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.AdventuresSummary
户外探险统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.AdventuresSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外探险统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.AdventuresDetail
户外探险详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.AdventuresDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外探险详情数据字段列表。 |
#### basketball
篮球数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 篮球子数据类型。 |
#### Model
type Model = healthModels.Basketball
篮球锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Basketball](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 篮球锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.BasketballSummary
篮球统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BasketballSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 篮球统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.BasketballDetail
篮球详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BasketballDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 篮球详情数据字段列表。 |
#### biathlon
冬季两项数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 冬季两项子数据类型。 |
#### Model
type Model = healthModels.Biathlon
冬季两项锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Biathlon](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 冬季两项锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.BiathlonSummary
冬季两项统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BiathlonSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 冬季两项统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.BiathlonDetail
冬季两项详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BiathlonDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 冬季两项详情数据字段列表。 |
#### bmx
BMX自行车数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | BMX自行车子数据类型。 |
#### Model
type Model = healthModels.Bmx
BMX自行车锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Bmx](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | BMX自行车锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.CyclingSummary
BMX自行车统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | BMX自行车统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.CyclingDetail
BMX自行车详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | BMX自行车详情数据字段列表。 |
#### breathHoldingTest
闭气测试数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 闭气测试子数据类型。 |
#### Model
type Model = healthModels.BreathHoldingTest
闭气测试锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.BreathHoldingTest](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 闭气测试锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.BreathHoldingTestSummary
闭气测试统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BreathHoldingTestSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 闭气测试统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.BreathHoldingTestDetail
闭气测试详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BreathHoldingTestDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 闭气测试详情数据字段列表。 |
#### breathHoldingTrain
闭气训练数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 闭气训练子数据类型。 |
#### Model
type Model = healthModels.BreathHoldingTrain
闭气训练锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.BreathHoldingTrain](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 闭气训练锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.BreathHoldingTrainSummary
闭气训练统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BreathHoldingTrainSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 闭气训练统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.BreathHoldingTrainDetail
闭气训练详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.BreathHoldingTrainDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 闭气训练详情数据字段列表。 |
#### cycling
户外骑行数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 户外骑行子数据类型。 |
#### Model
type Model = healthModels.Cycling
户外骑行锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Cycling](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 户外骑行锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.CyclingSummary
户外骑行统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外骑行统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.CyclingDetail
户外骑行详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外骑行详情数据字段列表。 |
#### diving
自由潜水数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 自由潜水子数据类型。 |
#### Model
type Model = healthModels.Diving
自由潜水锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Diving](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 自由潜水锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.DivingSummary
自由潜水统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.DivingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 自由潜水统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.DivingDetail
自由潜水详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.DivingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 自由潜水详情数据字段列表。 |
#### elliptical
椭圆机数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 椭圆机子数据类型。 |
#### Model
type Model = healthModels.Elliptical
椭圆机锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Elliptical](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 椭圆机锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.EllipticalSummary
椭圆机统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.EllipticalSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 椭圆机统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.EllipticalDetail
椭圆机详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.EllipticalDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 椭圆机详情数据字段列表。 |
#### golfCourseModel
高尔夫场地模式数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 高尔夫场地模式子数据类型。 |
#### Model
type Model = healthModels.GolfCourseModel
高尔夫场地模式锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.GolfCourseModel](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 高尔夫场地模式锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.GolfCourseModelSummary
高尔夫场地模式统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.GolfCourseModelSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 高尔夫场地模式统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.GolfCourseModelDetail
高尔夫场地模式详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.GolfCourseModelDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 高尔夫场地模式详情数据字段列表。 |
#### golfPractice
高尔夫练习场模式数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 高尔夫练习场模式子数据类型。 |
#### Model
type Model = healthModels.GolfPractice
高尔夫练习场模式锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.GolfPractice](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 高尔夫练习场模式锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.GolfPracticeSummary
高尔夫练习场模式统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.GolfPracticeSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 高尔夫练习场模式统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.GolfPracticeDetail
高尔夫练习场模式详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.GolfPracticeDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 高尔夫练习场模式详情数据字段列表。 |
#### hiking
徒步数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 徒步子数据类型。 |
#### Model
type Model = healthModels.Hiking
徒步锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Hiking](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 徒步锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.WalkingSummary
徒步统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.WalkingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 徒步统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.WalkingDetail
徒步详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.WalkingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 徒步详情数据字段列表。 |
#### indoorCycling
室内骑行数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 室内骑行子数据类型。 |
#### Model
type Model = healthModels.IndoorCycling
室内骑行锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.IndoorCycling](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 室内骑行锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.CyclingSummary
室内骑行统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 室内骑行统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.CyclingDetail
室内骑行详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 室内骑行详情数据字段列表。 |
#### indoorRunning
室内跑步数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 室内跑步子数据类型。 |
#### Model
type Model = healthModels.IndoorRunning
室内跑步锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.IndoorRunning](#section202971045133710) | 室内跑步锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.RunningSummary
室内跑步统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RunningSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 室内跑步统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.RunningDetail
室内跑步详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RunningDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 室内跑步详情数据字段列表。 |
#### indoorWalking
室内步行数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 室内步行子数据类型。 |
#### Model
type Model = healthModels.IndoorWalking
室内步行锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.IndoorWalking](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 室内步行锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.WalkingSummary
室内步行统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.WalkingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 室内步行统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.WalkingDetail
室内步行详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.WalkingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 室内步行详情数据字段列表。 |
#### jumpingRope
跳绳数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 跳绳子数据类型。 |
#### Model
type Model = healthModels.JumpingRope
跳绳锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.JumpingRope](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 跳绳锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.JumpingRopeSummary
跳绳统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.JumpingRopeSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 跳绳统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.JumpingRopeDetail
跳绳详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.JumpingRopeDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 跳绳详情数据字段列表。 |
#### mountainHike
登山数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 登山子数据类型。 |
#### Model
type Model = healthModels.MountainHike
登山锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.MountainHike](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 登山锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.MountainHikeSummary
登山统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.MountainHikeSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 登山统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.MountainHikeDetail
登山详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.MountainHikeDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 登山详情数据字段列表。 |
#### openWaterSwim
开放水域游泳数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 开放水域游泳子数据类型。 |
#### Model
type Model = healthModels.OpenWaterSwim
开放水域游泳锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.OpenWaterSwim](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 开放水域游泳锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.OpenWaterSwimSummary
开放水域游泳统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.OpenWaterSwimSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 开放水域游泳统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.OpenWaterSwimDetail
开放水域游泳详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.OpenWaterSwimDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 开放水域游泳详情数据字段列表。 |
#### poolSwim
泳池游泳数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 泳池游泳子数据类型。 |
#### Model
type Model = healthModels.PoolSwim
泳池游泳锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.PoolSwim](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 泳池游泳锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.PoolSwimSummary
泳池游泳统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.PoolSwimSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 泳池游泳统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.PoolSwimDetail
泳池游泳详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.PoolSwimDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 泳池游泳详情数据字段列表。 |
#### rower
划船机数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 划船机子数据类型。 |
#### Model
type Model = healthModels.Rower
划船机锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Rower](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 划船机锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.RowerSummary
划船机统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RowerSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 划船机统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.RowerDetail
划船机详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RowerDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 划船机详情数据字段列表。 |
#### rowing
赛艇数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 赛艇子数据类型。 |
#### Model
type Model = healthModels.Rowing
赛艇锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Rowing](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 赛艇锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.RowingSummary
赛艇统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RowingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 赛艇统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.RowingDetail
赛艇详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RowingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 赛艇详情数据字段列表。 |
#### running
户外跑步数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 户外跑步子数据类型。 |
#### Model
type Model = healthModels.Running
户外跑步锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Running](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 户外跑步锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.RunningSummary
户外跑步统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RunningSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外跑步统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.RunningDetail
户外跑步详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RunningDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外跑步详情数据字段列表。 |
#### scubaDiving
水肺潜水数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 水肺潜水子数据类型。 |
#### Model
type Model = healthModels.ScubaDiving
水肺潜水锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.ScubaDiving](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 水肺潜水锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.ScubaDivingSummary
水肺潜水统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.ScubaDivingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 水肺潜水统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.ScubaDivingDetail
水肺潜水详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.ScubaDivingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 水肺潜水详情数据字段列表。 |
#### skiing
滑雪数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 滑雪子数据类型。 |
#### Model
type Model = healthModels.Skiing
滑雪锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Skiing](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 滑雪锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.SkiingSummary
滑雪统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SkiingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 滑雪统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.SkiingDetail
滑雪详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SkiingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 滑雪详情数据字段列表。 |
#### sled
滑雪橇数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 滑雪橇子数据类型。 |
#### Model
type Model = healthModels.Sled
滑雪橇锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Sled](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 滑雪橇锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.SledSummary
滑雪橇统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SledSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 滑雪橇统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.SledDetail
滑雪橇详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SledDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 滑雪橇详情数据字段列表。 |
#### snowboarding
单板滑雪数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 单板滑雪子数据类型。 |
#### Model
type Model = healthModels.Snowboarding
单板滑雪锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Snowboarding](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 单板滑雪锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.SnowboardingSummary
单板滑雪统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SnowboardingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 单板滑雪统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.SnowboardingDetail
单板滑雪详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SnowboardingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 单板滑雪详情数据字段列表。 |
#### spinning
动感单车数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 动感单车子数据类型。 |
#### Model
type Model = healthModels.Spinning
动感单车锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Spinning](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 动感单车锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.CyclingSummary
动感单车统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 动感单车统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.CyclingDetail
动感单车详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.CyclingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 动感单车详情数据字段列表。 |
#### sports
其他运动数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| AEROBICS | [healthStore.SubDataType](health-api-healthstore.md) | 健美操 |
| AIR_WALKER | [healthStore.SubDataType](health-api-healthstore.md) | 漫步机 |
| ARCHERY | [healthStore.SubDataType](health-api-healthstore.md) | 射箭 |
| BADMINTON | [healthStore.SubDataType](health-api-healthstore.md) | 羽毛球 |
| BALLET | [healthStore.SubDataType](health-api-healthstore.md) | 芭蕾舞 |
| BASEBALL | [healthStore.SubDataType](health-api-healthstore.md) | 棒球 |
| BEACH_SOCCER | [healthStore.SubDataType](health-api-healthstore.md) | 沙滩足球 |
| BEACH_VOLLEYBALL | [healthStore.SubDataType](health-api-healthstore.md) | 沙滩排球 |
| BELLY_DANCE | [healthStore.SubDataType](health-api-healthstore.md) | 肚皮舞 |
| BODY_COMBAT | [healthStore.SubDataType](health-api-healthstore.md) | 搏击操 |
| BOWLING | [healthStore.SubDataType](health-api-healthstore.md) | 保龄球 |
| BOXING | [healthStore.SubDataType](health-api-healthstore.md) | 拳击 |
| BUNGEE_JUMPING | [healthStore.SubDataType](health-api-healthstore.md) | 蹦极 |
| CANOEING | [healthStore.SubDataType](health-api-healthstore.md) | 皮划艇 |
| CORE_TRAINING | [healthStore.SubDataType](health-api-healthstore.md) | 核心训练 |
| CRICKET | [healthStore.SubDataType](health-api-healthstore.md) | 板球 |
| CROSS_COUNTRY_SKIING | [healthStore.SubDataType](health-api-healthstore.md) | 越野滑雪 |
| CROSS_FIT | [healthStore.SubDataType](health-api-healthstore.md) | Cross fit |
| CURLING | [healthStore.SubDataType](health-api-healthstore.md) | 冰壶 |
| DANCE | [healthStore.SubDataType](health-api-healthstore.md) | 舞蹈 |
| DARTS | [healthStore.SubDataType](health-api-healthstore.md) | 飞镖 |
| DODGE_BALL | [healthStore.SubDataType](health-api-healthstore.md) | 躲避球 |
| DRAGON_BOAT | [healthStore.SubDataType](health-api-healthstore.md) | 龙舟 |
| DRIFTING | [healthStore.SubDataType](health-api-healthstore.md) | 漂流 |
| ESPORTS | [healthStore.SubDataType](health-api-healthstore.md) | 电子竞技 |
| FENCING | [healthStore.SubDataType](health-api-healthstore.md) | 击剑 |
| FISHING | [healthStore.SubDataType](health-api-healthstore.md) | 钓鱼 |
| FREE_SPARRING | [healthStore.SubDataType](health-api-healthstore.md) | 自由搏击 |
| FREE_TRAINING | [healthStore.SubDataType](health-api-healthstore.md) | 自由训练 |
| FRISBEE | [healthStore.SubDataType](health-api-healthstore.md) | 飞盘 |
| FUNCTIONAL_TRAINING | [healthStore.SubDataType](health-api-healthstore.md) | 功能性训练 |
| GATEBALL | [healthStore.SubDataType](health-api-healthstore.md) | 门球 |
| HANDBALL | [healthStore.SubDataType](health-api-healthstore.md) | 手球 |
| HIIT | [healthStore.SubDataType](health-api-healthstore.md) | HIIT |
| HOCKEY | [healthStore.SubDataType](health-api-healthstore.md) | 曲棍球 |
| HORSE_RIDING | [healthStore.SubDataType](health-api-healthstore.md) | 骑马 |
| HULA_HOOP | [healthStore.SubDataType](health-api-healthstore.md) | 呼啦圈 |
| HUNTING | [healthStore.SubDataType](health-api-healthstore.md) | 对战游戏 |
| ICE_HOCKEY | [healthStore.SubDataType](health-api-healthstore.md) | 冰球 |
| JAZZ_DANCE | [healthStore.SubDataType](health-api-healthstore.md) | 爵士舞 |
| KARATE | [healthStore.SubDataType](health-api-healthstore.md) | 空手道 |
| KENDO | [healthStore.SubDataType](health-api-healthstore.md) | 剑道 |
| KITE_FLYING | [healthStore.SubDataType](health-api-healthstore.md) | 放风筝 |
| LATIN_DANCE | [healthStore.SubDataType](health-api-healthstore.md) | 拉丁舞 |
| MARTIAL_ARTS | [healthStore.SubDataType](health-api-healthstore.md) | 武术 |
| MOTORBOAT | [healthStore.SubDataType](health-api-healthstore.md) | 摩托艇 |
| OBSTACLE_RACE | [healthStore.SubDataType](health-api-healthstore.md) | 障碍赛 |
| ORIENTEERING | [healthStore.SubDataType](health-api-healthstore.md) | 定向越野 |
| PADEL | [healthStore.SubDataType](health-api-healthstore.md) | 笼式网球 |
| PARACHUTE | [healthStore.SubDataType](health-api-healthstore.md) | 跳伞 |
| PARALLEL_BARS | [healthStore.SubDataType](health-api-healthstore.md) | 双杠 |
| PARKOUR | [healthStore.SubDataType](health-api-healthstore.md) | 跑酷 |
| PHYSICAL_TRAINING | [healthStore.SubDataType](health-api-healthstore.md) | 体能训练 |
| PILATES | [healthStore.SubDataType](health-api-healthstore.md) | 普拉提 |
| PLAYGROUND_RACE | [healthStore.SubDataType](health-api-healthstore.md) | 操场赛跑 |
| PLAZA_DANCING | [healthStore.SubDataType](health-api-healthstore.md) | 广场舞 |
| POOL | [healthStore.SubDataType](health-api-healthstore.md) | 台球 |
| RACING_CAR | [healthStore.SubDataType](health-api-healthstore.md) | 赛车 |
| ROCK_CLIMBING | [healthStore.SubDataType](health-api-healthstore.md) | 攀岩 |
| ROLLER_SKATING | [healthStore.SubDataType](health-api-healthstore.md) | 轮滑 |
| RUGBY | [healthStore.SubDataType](health-api-healthstore.md) | 橄榄球 |
| SAILBOAT | [healthStore.SubDataType](health-api-healthstore.md) | 帆船 |
| SENSE_SPORT | [healthStore.SubDataType](health-api-healthstore.md) | 体感运动 |
| SEPAKTAKRAW | [healthStore.SubDataType](health-api-healthstore.md) | 藤球 |
| SHUTTLECOCK | [healthStore.SubDataType](health-api-healthstore.md) | 毽球 |
| SINGLE_BAR | [healthStore.SubDataType](health-api-healthstore.md) | 单杠 |
| SKATEBOARD | [healthStore.SubDataType](health-api-healthstore.md) | 滑板 |
| SKATING | [healthStore.SubDataType](health-api-healthstore.md) | 滑冰 |
| SNOWMOBILE | [healthStore.SubDataType](health-api-healthstore.md) | 雪地摩托 |
| SOCCER | [healthStore.SubDataType](health-api-healthstore.md) | 足球 |
| SOFTBALL | [healthStore.SubDataType](health-api-healthstore.md) | 垒球 |
| SQUASH | [healthStore.SubDataType](health-api-healthstore.md) | 壁球 |
| STAIR_CLIMBING | [healthStore.SubDataType](health-api-healthstore.md) | 爬楼 |
| STEPPER | [healthStore.SubDataType](health-api-healthstore.md) | 踏步机 |
| STREET_DANCE | [healthStore.SubDataType](health-api-healthstore.md) | 街舞 |
| STRENGTH_TRAINING | [healthStore.SubDataType](health-api-healthstore.md) | 力量训练 |
| SUP | [healthStore.SubDataType](health-api-healthstore.md) | 桨板冲浪 |
| SURFING | [healthStore.SubDataType](health-api-healthstore.md) | 冲浪 |
| SWINGING | [healthStore.SubDataType](health-api-healthstore.md) | 秋千 |
| TABLE_TENNIS | [healthStore.SubDataType](health-api-healthstore.md) | 乒乓球 |
| TAEKWONDO | [healthStore.SubDataType](health-api-healthstore.md) | 跆拳道 |
| TAI_CHI | [healthStore.SubDataType](health-api-healthstore.md) | 太极拳 |
| TENNIS | [healthStore.SubDataType](health-api-healthstore.md) | 网球 |
| TRIATHLON | [healthStore.SubDataType](health-api-healthstore.md) | 铁人三项 |
| TUG_OF_WAR | [healthStore.SubDataType](health-api-healthstore.md) | 拔河 |
| VOLLEYBALL | [healthStore.SubDataType](health-api-healthstore.md) | 排球 |
| YOGA | [healthStore.SubDataType](health-api-healthstore.md) | 瑜伽 |
#### Model
type Model = healthModels.Sports
通用锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Sports](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 通用锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.SportsSummary
通用统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SportsSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 通用统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.SportsDetail
通用详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.SportsDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 通用详情数据字段列表。 |
#### trailRunning
越野跑数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 越野跑子数据类型。 |
#### Model
type Model = healthModels.TrailRunning
越野跑锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.TrailRunning](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 越野跑锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.RunningSummary
越野跑统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RunningSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 越野跑统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.RunningDetail
越野跑详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.RunningDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 越野跑详情数据字段列表。 |
#### walking
户外步行数据类型常量及数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
#### 常量
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 名称 | 类型 | 说明 |
| --- | --- | --- |
| EXERCISE_TYPE | [healthStore.SubDataType](health-api-healthstore.md) | 户外步行子数据类型。 |
#### Model
type Model = healthModels.Walking
户外步行锻炼记录数据模型。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthModels.Walking](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthmodels) | 户外步行锻炼记录数据模型。 |
#### SummaryFields
type SummaryFields = healthFields.WalkingSummary
户外步行统计数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.WalkingSummary](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外步行统计数据字段列表。 |
#### DetailFields
type DetailFields = healthFields.WalkingDetail
户外步行详情数据字段列表。
**系统能力：** SystemCapability.Health.HealthStore
**起始版本：** 5.0.0(12)
| 类型 | **说明** |
| --- | --- |
| [healthFields.WalkingDetail](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-healthfields) | 户外步行详情数据字段列表。 |