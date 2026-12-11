# 地点选取
---
# 地点选取
#### 场景介绍
本章节将向您介绍如何集成地点选取控件，您无需自己开发地图页面，可快速实现地点选取的能力。该控件不支持在智能表设备中调用。
**图1** 地点选取页
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7a/v3/ATltVeyCT0CBYej7XgSLGQ/zh-cn_image_0000002628861724.jpg?HW-CC-KV=V1&HW-CC-Date=20260701T105236Z&HW-CC-Expire=86400&HW-CC-Sign=E85498F689A297F1EF2B63F1309CA75DAB8E987B848924F3572FD20946191A16)
**图2** 地点选取
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9f/v3/a8PVEKwQSpWGw7_ceWitcw/zh-cn_image_0000002659221037.jpg?HW-CC-KV=V1&HW-CC-Date=20260701T105236Z&HW-CC-Expire=86400&HW-CC-Sign=DCA12A8AB40E4BD7ADE8A660809316F0823F93BF8773E2381547E9093E09CECC)
#### 约束与限制
使用该功能需满足以下条件：
- 仅支持手机、平板、PC/2in1和Car设备，并且从26.0.0版本开始，新增支持Car设备。
#### 接口说明
地点选取控件功能主要由 [sceneMap](map-scenemap.md) 命名空间下的 [chooseLocation](map-scenemap.md) 方法提供，更多接口及使用方法请参见 [接口文档](map-scenemap.md) 。
| 接口名 | 描述 |
| --- | --- |
| [LocationChoosingOptions](map-scenemap.md) | 地点选取的参数。 |
| [chooseLocation](map-scenemap.md)(context: common.[UIAbilityContext](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-uiabilitycontext), options:[LocationChoosingOptions](map-scenemap.md)): Promise<[LocationChoosingResult](map-scenemap.md)> | 地点选取。 |
| [LocationChoosingResult](map-scenemap.md) | 地点选取的返回结果。 |
#### 开发步骤
1.
导入相关模块。
```
import { sceneMap } from '@kit.MapKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
```
2.
创建地点选取参数，调用 [chooseLocation](map-scenemap.md) 方法拉起地点选取页。
```
let locationChoosingOptions: sceneMap.LocationChoosingOptions = {
  // 地图中心点坐标
  location: {
    latitude: 39.91804051376904,
    longitude: 116.3970536796932
  },
  // 展示搜索控件
  searchEnabled: true,
  // 展示附近POI
  showNearbyPoi: true
};
// 拉起地点选取页
sceneMap.chooseLocation(this.getUIContext().getHostContext() as common.UIAbilityContext,
  locationChoosingOptions).then((data) => {
  console.info('ChooseLocation', 'Succeeded in choosing location.');
}).catch((err: BusinessError) => {
  console.error('ChooseLocation', `Failed to choose location, code: ${err.code}, message: ${err.message}`);
});
```