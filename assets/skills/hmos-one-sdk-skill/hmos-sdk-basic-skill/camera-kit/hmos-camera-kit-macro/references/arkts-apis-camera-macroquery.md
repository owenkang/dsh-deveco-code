# Interface (MacroQuery)

提供查询设备是否支持相机微距拍摄的方法。

## 模块信息

- 本模块首批接口从API version 10开始支持
- 本Interface首批接口从API version 19开始支持
- 元服务API:从API version 19开始,该接口支持在元服务中使用
- 系统能力:SystemCapability.Multimedia.Camera.Core

## 导入模块

```typescript
import { camera } from '@kit.CameraKit';
```

## isMacroSupported19+

isMacroSupported(): boolean

检测当前状态下是否支持微距能力,需要在CaptureSession调用commitConfig之后进行调用。

**返回值**:

| 类型 | 说明 |
| --- | --- |
| boolean | 返回是否支持微距能力。true表示支持,false表示不支持。 |

**使用要求**:
- 需要在Session.commitConfig之后调用
- 设备必须支持微距硬件能力
- Session必须处于正常状态

**示例代码**:

```typescript
function isMacroSupported(photoSession: camera.PhotoSession): boolean {
  let isSupported: boolean = photoSession.isMacroSupported();
  return isSupported;
}
```

**最佳实践**:
- 在开启微距前必须先查询支持情况
- 不支持设备应提供友好提示和降级方案
- 查询结果可能因设备状态变化而改变

## 相关接口

- [Macro接口](arkts-apis-camera-macro.md) - 使能微距能力
- [PhotoSession接口](arkts-apis-camera-photosession.md) - 普通拍照会话类
- [Session接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session) - 会话基类