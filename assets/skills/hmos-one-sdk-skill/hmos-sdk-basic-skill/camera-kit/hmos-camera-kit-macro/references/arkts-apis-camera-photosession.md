# Interface (PhotoSession) - 微距相关接口

PhotoSession继承自Session、Flash、AutoExposure、WhiteBalance、Focus、Zoom、ColorManagement、AutoDeviceSwitch、Macro等多个接口,提供了对闪光灯、曝光、白平衡、对焦、变焦、色彩空间及微距的操作。

## 模块信息

- 本模块首批接口从API version 10开始支持
- 本Interface首批接口从API version 11开始支持
- 元服务API:从API version 19开始,该接口支持在元服务中使用
- 系统能力:SystemCapability.Multimedia.Camera.Core

## 导入模块

```typescript
import { camera } from '@kit.CameraKit';
```

## on('macroStatusChanged')20+

on(type: 'macroStatusChanged', callback: AsyncCallback<boolean>): void

监听相机微距状态变化,通过注册回调函数获取结果。使用callback异步回调。

**参数**:

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件,固定为'macroStatusChanged',session创建成功可监听。 |
| callback | AsyncCallback<boolean> | 是 | 回调函数,用于获取当前微距状态,返回true为开启状态,返回false为禁用状态。 |

**使用要求**:
- API version 20开始支持
- Session必须已创建并配置完成
- 不要在on监听回调中调用off注销监听

**示例代码**:

```typescript
import { BusinessError } from '@kit.BasicServicesKit';

function callback(err: BusinessError, macroStatus: boolean): void {
  if (err !== undefined && err.code !== 0) {
    console.error(`Callback Error, errorCode: ${err.code}`);
    return;
  }
  console.info(`Macro state: ${macroStatus}`);
}

function registerMacroStatusChanged(photoSession: camera.PhotoSession): void {
  photoSession.on('macroStatusChanged', callback);
}
```

## off('macroStatusChanged')20+

off(type: 'macroStatusChanged', callback?: AsyncCallback<boolean>): void

注销相机微距状态变化的监听。

**参数**:

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 注销监听事件,固定为'macroStatusChanged',session创建成功可触发此事件。 |
| callback | AsyncCallback<boolean> | 否 | 回调函数,如果指定参数则取消对应callback(callback对象不可是匿名函数),否则参数默认为空,取消所有callback。 |

**示例代码**:

```typescript
function unregisterMacroStatusChanged(photoSession: camera.PhotoSession): void {
  photoSession.off('macroStatusChanged');
}
```

**注意事项**:
- 不要在on监听回调中调用off注销监听
- 指定callback时,必须是同一个函数对象,不能是匿名函数
- 不指定callback时,取消所有注册的监听

## 继承关系

PhotoSession继承自 [Macro](arkts-apis-camera-macro.md) 接口,因此支持以下方法:
- [isMacroSupported](arkts-apis-camera-macroquery.md) - 查询微距能力支持
- [enableMacro](arkts-apis-camera-macro.md) - 开启/关闭微距能力

## 相关接口

- [Macro接口](arkts-apis-camera-macro.md) - 微距能力接口
- [MacroQuery接口](arkts-apis-camera-macroquery.md) - 微距查询接口
- [Session接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session) - 会话基类
- [Camera错误码](errorcode-camera.md) - 错误码详细说明