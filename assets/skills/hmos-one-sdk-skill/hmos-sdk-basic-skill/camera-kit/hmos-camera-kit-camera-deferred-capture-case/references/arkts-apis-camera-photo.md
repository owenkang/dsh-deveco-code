# Interface (Photo)
---
# Interface (Photo)
全质量图对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8/v3/Fm3WX_TRRnC4jEWhTL8SKw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=70D418CABA2CDF86C96EC1CD03165BA8559255B4C779DAC1CCA49D2B4A33D681)
- 本模块首批接口从API version 10开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
- 本Interface首批接口从API version 11开始支持。
#### 导入模块
```
import { camera } from '@kit.CameraKit';
```
#### 属性
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| main11+ | [image.Image](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-image) | 否 | 否 | 全质量图Image。 |
#### release11+
release(): Promise<void>
释放输出资源。使用Promise异步回调。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<void> | Promise对象，无返回结果。 |
**示例：**
```
async function releasePhoto(photo: camera.Photo): Promise<void> {
  await photo.release();
}
```