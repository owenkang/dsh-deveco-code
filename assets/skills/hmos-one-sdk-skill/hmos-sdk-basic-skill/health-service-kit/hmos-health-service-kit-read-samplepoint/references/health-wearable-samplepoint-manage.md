# 读取运动健康采样数据
---
# 读取运动健康采样数据
#### 场景介绍
读取最新一条运动健康采样数据。
#### 约束与限制
从5.1.1(19) Release版本开始支持。
#### 接口说明
| 接口名 | 描述 |
| --- | --- |
| [readData](health-api-healthstore.md)<T extends[SamplePoint](health-api-healthstore.md)>(request:[SamplePointReadRequest](health-api-healthstore.md)): Promise<T[]> | 查询最新一条运动健康采样数据。 |
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8f/v3/8nj3sex5T7apQiutPHVyjg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260701T105210Z&HW-CC-Expire=86400&HW-CC-Sign=A33DE5E0EA742BBEBCBAAC486B8071A9D8698855CC74222BF5224FD4427F770F)
当前SamplePointReadRequest里的时间参数暂不生效，仅支持返回手表侧最新一条数据，读取实时日常活动数据使用 [读取实时三环数据](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/health-wearable-three-ring-read) 接口。
#### 开发前检查
-
完成 [申请运动健康服务](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/health-apply) 与 [配置Client ID](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/health-configuration-client-id) 。
-
接口首次调用前，需先使用 [init](health-api-healthstore.md) 方法进行初始化。
-
需先通过 [用户授权](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/health-add-permissions) 接口引导用户授权，用户授权对应数据类型权限后，才有权限调用接口操作相关数据类型数据。
-
错误码请参考 [ArkTS API错误码](errorcode-healthservice.md) ，常见问题请参考 [Health Service Kit常见问题](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/health-faqs) 。
#### 开发步骤
1.
导入运动健康服务功能模块及相关公共模块。
```typescript
import { healthStore } from '@kit.HealthServiceKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
```
2.
创建查询请求。
```typescript
let samplePointReadRequest: healthStore.SamplePointReadRequest = {
  samplePointDataType: healthStore.samplePointHelper.bodyTemperature.DATA_TYPE,
  startTime: 1698633801000,
  endTime: 1698633801000,
  fields: {
    bodyTemperature: 39
  }
}
```
3.
调用 [readData](health-api-healthstore.md) 方法执行查询请求，并处理返回结果。
```typescript
try {
  let samplePoints = await healthStore.readData(samplePointReadRequest);
  samplePoints.forEach((samplePoint) => {
    hilog.info(0x0000, 'testTag', `Succeeded in reading data, the bodyTemperature is ${samplePoint.fields.bodyTemperature}.`);
  });
} catch (err) {
  hilog.error(0x0000, 'testTag', `Failed to read data. Code: ${err.code}, message: ${err.message}`);
}
```