# Interface (PhotoSession)
---
# Interface (PhotoSession)
PhotoSession 继承自 [Session](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session) 、 [Flash](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-flash) 、 [AutoExposure](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-autoexposure) 、 [WhiteBalance](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-whitebalance) 、 [Focus](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-focus) 、 [Zoom](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-zoom) 、 [ColorManagement](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-colormanagement) 、 [AutoDeviceSwitch](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-autodeviceswitch) 、 [Macro](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-macro) 。
普通拍照模式会话类，提供了对闪光灯、曝光、白平衡、对焦、变焦、色彩空间及微距的操作。
默认的拍照模式，用于拍摄标准照片。支持多种照片格式和分辨率，适合大多数日常拍摄场景。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/55/v3/OlFNxLOTSy2C0JSpBc8cdA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=218C7D0E4D487121598CD86484190FA603E87DFBA793C10C02E1C896A52AF34C)
- 本模块首批接口从API version 10开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
- 本Interface首批接口从API version 11开始支持。
#### 导入模块
```
import { camera } from '@kit.CameraKit';
```
#### canPreconfig12+
canPreconfig(preconfigType: PreconfigType, preconfigRatio?: PreconfigRatio): boolean
查询当前Session是否支持指定的预配置类型。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| preconfigType | [PreconfigType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e) | 是 | 指定配置预期分辨率。 |
| preconfigRatio | [PreconfigRatio](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e) | 否 | 可选画幅比例，默认为4:3。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | 是否支持指定预配置类型。true表示支持，fals表示不支持。 |
**错误码：**
以下错误码的详细介绍请参见 [Camera错误码](errorcode-camera.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 7400201 | Camera service fatal error. |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function testCanPreconfig(photoSession: camera.PhotoSession, preconfigType: camera.PreconfigType,
  preconfigRatio: camera.PreconfigRatio): void {
  try {
    let result = photoSession.canPreconfig(preconfigType, preconfigRatio);
    console.info(`canPreconfig ${preconfigType} ${preconfigRatio} result is : ${result}`);
  } catch (error) {
    let err = error as BusinessError;
    console.error(`The canPreconfig call failed. error code: ${err.code}`);
  }
}
```
#### preconfig12+
preconfig(preconfigType: PreconfigType, preconfigRatio?: PreconfigRatio): void
对当前Session进行预配置。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| preconfigType | [PreconfigType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e) | 是 | 指定配置预期分辨率。 |
| preconfigRatio | [PreconfigRatio](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e) | 否 | 可选画幅比例，默认为4:3。 |
**错误码：**
以下错误码的详细介绍请参见 [Camera错误码](errorcode-camera.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 7400201 | Camera service fatal error. |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function testPreconfig(photoSession: camera.PhotoSession, preconfigType: camera.PreconfigType,
  preconfigRatio: camera.PreconfigRatio): void {
  try {
    photoSession.preconfig(preconfigType, preconfigRatio);
    console.info(`preconfig success preconfigType: ${preconfigType}, preconfigRatio: ${preconfigRatio}`);
  } catch (error) {
    let err = error as BusinessError;
    console.error(`The preconfig call failed. error code: ${err.code}`);
  }
}
```
#### on('error')11+
on(type: 'error', callback: ErrorCallback): void
监听普通拍照会话的错误事件，通过注册回调函数获取结果。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/38/v3/utshonIOTomHmDZvJm-YjQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=5128A6925F9765A4BBF23ED91E32244BC2B83DFBD1D5397FE752938469623AFB)
当前注册监听接口，不支持在on监听的回调方法里，调用off注销回调。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'error'，session创建成功之后可监听该接口。session调用相关接口出现错误时会触发该事件，比如调用[beginConfig](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session)，[commitConfig](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session)，[addInput](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session)等接口发生错误时返回错误信息。 |
| callback | [ErrorCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-base) | 是 | 回调函数，用于获取错误信息。返回错误码，错误码类型[CameraErrorCode](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e)。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function callback(err: BusinessError): void {
  console.error(`Photo session error code: ${err.code}`);
}
function registerSessionError(photoSession: camera.PhotoSession): void {
  photoSession.on('error', callback);
}
```
#### off('error')11+
off(type: 'error', callback?: ErrorCallback): void
注销监听普通拍照会话的错误事件，通过注册回调函数获取结果。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'error'，session创建成功之后可监听该接口。 |
| callback | [ErrorCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-base) | 否 | 回调函数，如果指定参数则取消对应callback（callback对象不可是匿名函数），否则取消所有callback。 |
**示例：**
```
function unregisterSessionError(photoSession: camera.PhotoSession): void {
  photoSession.off('error');
}
```
#### on('focusStateChange')11+
on(type: 'focusStateChange', callback: AsyncCallback<FocusState>): void
监听相机聚焦的状态变化，通过注册回调函数获取结果。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8d/v3/s1idlm4CS9qbgVNye0tzUw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=1DBD4C021302E36186EDEF64500A29650022D66EAD9DB3786639193060576FD0)
当前注册监听接口，不支持在on监听的回调方法里，调用off注销回调。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'focusStateChange'，session创建成功可监听。仅当自动对焦模式时，且相机对焦状态发生改变时可触发该事件。 |
| callback | AsyncCallback<[FocusState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e)> | 是 | 回调函数，用于获取当前对焦状态。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function callback(err: BusinessError, focusState: camera.FocusState): void {
  if (err !== undefined && err.code !== 0) {
    console.error(`Callback Error, errorCode: ${err.code}`);
    return;
  }
  console.info(`Focus state: ${focusState}`);
}
function registerFocusStateChange(photoSession: camera.PhotoSession): void {
  photoSession.on('focusStateChange', callback);
}
```
#### off('focusStateChange')11+
off(type: 'focusStateChange', callback?: AsyncCallback<FocusState>): void
注销监听相机聚焦的状态变化。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'focusStateChange'，session创建成功可监听。 |
| callback | AsyncCallback<[FocusState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e)> | 否 | 回调函数，如果指定参数则取消对应callback（callback对象不可是匿名函数），否则取消所有callback。 |
**示例：**
```
function unregisterFocusStateChange(photoSession: camera.PhotoSession): void {
  photoSession.off('focusStateChange');
}
```
#### on('smoothZoomInfoAvailable')11+
on(type: 'smoothZoomInfoAvailable', callback: AsyncCallback<SmoothZoomInfo>): void
监听相机平滑变焦的状态变化，通过注册回调函数获取结果。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/fa/v3/0IGfpOvSTreysrgCV17T0Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=AEE133791E60DA74D95350AF974562A6FC787817E5C6C46B4B584106F666AD3A)
当前注册监听接口，不支持在on监听的回调方法里，调用off注销回调。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'smoothZoomInfoAvailable'，session创建成功可监听。 |
| callback | AsyncCallback<[SmoothZoomInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-i)> | 是 | 回调函数，用于获取当前平滑变焦状态。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function callback(err: BusinessError, smoothZoomInfo: camera.SmoothZoomInfo): void {
  if (err !== undefined && err.code !== 0) {
    console.error(`Callback Error, errorCode: ${err.code}`);
    return;
  }
  console.info(`The duration of smooth zoom: ${smoothZoomInfo.duration}`);
}
function registerSmoothZoomInfo(photoSession: camera.PhotoSession): void {
  photoSession.on('smoothZoomInfoAvailable', callback);
}
```
#### off('smoothZoomInfoAvailable')11+
off(type: 'smoothZoomInfoAvailable', callback?: AsyncCallback<SmoothZoomInfo>): void
注销监听相机平滑变焦的状态变化。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'smoothZoomInfoAvailable'，session创建成功可监听。 |
| callback | AsyncCallback<[SmoothZoomInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-i)> | 否 | 回调函数，如果指定参数则取消对应callback（callback对象不可是匿名函数），否则取消所有callback。 |
**示例：**
```
function unregisterSmoothZoomInfo(photoSession: camera.PhotoSession): void {
  photoSession.off('smoothZoomInfoAvailable');
}
```
#### on('autoDeviceSwitchStatusChange')13+
on(type: 'autoDeviceSwitchStatusChange', callback: AsyncCallback<AutoDeviceSwitchStatus>): void
监听相机自动切换镜头状态变化，通过注册回调函数获取结果。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c8/v3/l8so61hLQV6e53vs4mLamQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=BEA99CF19F1FD4F8E453080D4F87E8BCF1ADC15821EFA0086BEFF098591682F6)
当前注册监听接口，不支持在on监听的回调方法里，调用off注销回调。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'autoDeviceSwitchStatusChange'，session创建成功可监听。 |
| callback | AsyncCallback<[AutoDeviceSwitchStatus](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-i)> | 是 | 回调函数，用于获取当前自动切换镜头的状态。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function callback(err: BusinessError, autoDeviceSwitchStatus: camera.AutoDeviceSwitchStatus): void {
  if (err !== undefined && err.code !== 0) {
    console.error(`Callback Error, errorCode: ${err.code}`);
    return;
  }
  console.info(`isDeviceSwitched: ${autoDeviceSwitchStatus.isDeviceSwitched}, isDeviceCapabilityChanged: ${autoDeviceSwitchStatus.isDeviceCapabilityChanged}`);
}
function registerAutoDeviceSwitchStatus(photoSession: camera.PhotoSession): void {
  photoSession.on('autoDeviceSwitchStatusChange', callback);
}
```
#### off('autoDeviceSwitchStatusChange')13+
off(type: 'autoDeviceSwitchStatusChange', callback?: AsyncCallback<AutoDeviceSwitchStatus>): void
注销监听相机自动切换镜头状态变化。
**元服务API：** 从API version 19开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'autoDeviceSwitchStatusChange'，session创建成功可监听。 |
| callback | AsyncCallback<[AutoDeviceSwitchStatus](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-i)> | 否 | 回调函数，如果指定参数则取消对应callback（callback对象不可是匿名函数），否则取消所有callback。 |
**示例：**
```
function unregisterSmoothZoomInfo(photoSession: camera.PhotoSession): void {
  photoSession.off('autoDeviceSwitchStatusChange');
}
```
#### on('systemPressureLevelChange')20+
on(type: 'systemPressureLevelChange', callback: AsyncCallback<SystemPressureLevel>): void
监听系统压力状态变化，通过注册回调函数获取结果。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/73/v3/CdjEFc42QN6rseTpcIpnPA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093535Z&HW-CC-Expire=86400&HW-CC-Sign=18C349773339ADD18331E20CFBFBF4F922CEEABB4D2AF2EE417825364B4C750A)
当前注册监听接口，不支持在on监听的回调方法里，调用off注销回调。
**元服务API：** 从API version 20开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'systemPressureLevelChange'，session创建成功可监听。 |
| callback | AsyncCallback<[SystemPressureLevel](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e)> | 是 | 回调函数，用于获取当前系统压力状态. |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
function callback(err: BusinessError, systemPressureLevel: camera.SystemPressureLevel): void {
  if (err !== undefined && err.code !== 0) {
    console.error(`Callback Error, errorCode: ${err.code}`);
    return;
  }
  console.info(`systemPressureLevel: ${systemPressureLevel}`);
}
function registerSystemPressureLevelChangeCallback(photoSession: camera.PhotoSession): void {
    photoSession.on('systemPressureLevelChange', callback);
}
```
#### off('systemPressureLevelChange')20+
off(type: 'systemPressureLevelChange', callback?: AsyncCallback<SystemPressureLevel>): void
注销监听系统压力状态变化。
**元服务API：** 从API version 20开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 注销监听事件，固定为'systemPressureLevelChange'，session创建成功可触发此事件。 |
| callback | AsyncCallback<[SystemPressureLevel](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-e)> | 否 | 回调函数，如果指定参数则取消对应callback (callback对象不可是匿名函数)，否则参数默认为空，取消所有callback。 |
**示例：**
```
function unregisterSystemPressureLevelChangeCallback(photoSession: camera.PhotoSession): void {
  photoSession.off('systemPressureLevelChange');
}
```
#### on('macroStatusChanged')20+
on(type: 'macroStatusChanged', callback: AsyncCallback<boolean>): void
监听相机微距状态变化，通过注册回调函数获取结果。使用callback异步回调。
**元服务API：** 从API version 20开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 监听事件，固定为'macroStatusChanged'，session创建成功可监听。 |
| callback | AsyncCallback<boolean> | 是 | 回调函数，用于获取当前微距状态，返回true为开启状态，返回false为禁用状态。 |
**示例：**
```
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
#### off('macroStatusChanged')20+
off(type: 'macroStatusChanged', callback?: AsyncCallback<boolean>): void
注销相机微距状态变化的监听。
**元服务API：** 从API version 20开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Camera.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 注销监听事件，固定为'macroStatusChanged'，session创建成功可触发此事件。 |
| callback | AsyncCallback<boolean> | 否 | 回调函数，如果指定参数则取消对应callback（callback对象不可是匿名函数），否则参数默认为空，取消所有callback。 |
**示例：**
```
function unregisterMacroStatusChanged(photoSession: camera.PhotoSession): void {
  photoSession.off('macroStatusChanged');
}
```