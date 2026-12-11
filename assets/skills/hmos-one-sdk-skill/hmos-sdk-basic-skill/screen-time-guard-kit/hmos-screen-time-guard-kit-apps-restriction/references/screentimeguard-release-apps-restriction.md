# 解除应用访问限制
---
# 解除应用访问限制
#### 场景介绍
当管控应用希望解除被管控应用的访问限制时，可以通过调用解除应用访问限制接口实现。Screen Time Guard Kit会根据传入的应用token以及限制类型，解除对应应用的访问限制。
#### 业务流程
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/38/v3/OC-JMJRFQMuAOs_Qp3hkew/zh-cn_image_0000002628701974.png?HW-CC-KV=V1&HW-CC-Date=20260701T105315Z&HW-CC-Expire=86400&HW-CC-Sign=4CD4279316C62B58AA02FFA52CCAA65CA6095915B9A50DE09BEF98A091DADD4B)
流程说明：
1.
应用调用解除应用访问限制的接口，拉起健康使用设备查询开发者是否已申请权限，以及用户是否授权。
2.
若开发者没有权限或用户没有授权，则抛出相应错误码。若开发者有权限且用户已授权，则解析参数中传入的限制类型以及token。
3.
该接口判断传入的应用列表，是否其中有应用被其他三方应用或健康使用设备设置的策略给管控，若有，则对应的应用不解除限制。
4.
对剩余的应用解除限制，返回处理结果。
#### 接口说明
解除应用访问限制的关键接口如下表所示：
| 接口名 | 描述 |
| --- | --- |
| [releaseAppsRestriction](screentimeguard-guardservice.md)(appInfo:[AppInfo](screentimeguard-guardservice.md), restrictionType:[RestrictionType](screentimeguard-guardservice.md)): Promise<void> | 可根据传入应用token数组，以及限制类型（许可/禁用清单），来解除对应应用的访问限制 |
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b3/v3/iAzG5tFrSHSr-gRTS6ceIw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260701T105315Z&HW-CC-Expire=86400&HW-CC-Sign=DF990D4177A8253E2D336C97E3B17A872204792C998604F5D8FB2852006BF93A)
**定义释义：**
-
限制类型为禁用清单时，对应用数组中的应用做解除限制。
-
限制类型为许可清单时，对应用数组以外的应用做解除限制。
**边界场景：**
-
如果传入的应用数组为空，限制类型为禁用清单，则不对任何应用做解除限制。
-
如果传入的应用数组为空，限制类型为许可清单，则对除了系统内置许可清单应用（电话、联系人、设置、未成年人模式）、管控发起应用本身、已授权的管控应用之外的所有应用做解除限制。
-
同一个管控应用的限制和解除限制需对称使用，即解除限制必须和其限制的类型匹配上，如不匹配，则为参数错误；如果之前没有做过setAppsRestriction管控，也为参数错误。
-
如果要对之前用禁用清单方式做限制的应用做解除限制，则传入的应用数组需包含所有的禁用清单应用，才可全部解除。
-
传入的应用数组中如果包含了限制时传入的应用数组以外的应用（或包含无效token），则为参数错误。
#### 开发前提
解除应用访问限制需要申请用户授权，请先参考 [请求用户授权](screentimeguard-request-user-auth.md) 章节完成用户授权。
#### 开发步骤
1.
导入相关模块。
```typescript
import { guardService } from '@kit.ScreenTimeGuardKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
```
2.
调用releaseAppsRestriction，解除应用访问限制。
```
private async releaseApps(appInfo: guardService.AppInfo): Promise<void> {
  try {
    await guardService.releaseAppsRestriction(appInfo, guardService.RestrictionType.BLOCKLIST_TYPE);
    // ...
  } catch (error) {
    let err: BusinessError = error as BusinessError;
    hilog.error(0x0000, 'GuardService',
      `releaseAppsRestriction failed, errCode is ${err.code}, errMessage is ${err.message}`);
  }
}
```
