# 配件接入开发指导
---
# 配件接入开发指导
本文档旨在帮助开发者为华为分享生态合作设备及其生态应用提供关联唤醒、系统服务关联、按需调度和安全授信管理等能力。
#### 场景介绍
Accessory Kit助力华为分享生态合作设备实现更高级的体验。例如：结合Accessory Kit与Share Kit，可实现无感回传功能。
#### 约束与限制
-
通信能力依赖
本功能需调用以下通信能力与配件进行交互：
- 蓝牙低功耗（BLE）广播
- 蓝牙低功耗（BLE）连接
- Wi-Fi连接
-
权限申请说明
需申请权限ohos.permission.ALLOW_ACCESSORY_ACCESS，该能力受限开放，仅支持部分生态合作企业应用接入。权限申请方式请参考 [申请使用受限权限](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/declare-permissions-in-acl) 。
#### 接口说明
具体API说明详见 [接口文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 。
| 接口名 | 功能描述 |
| --- | --- |
| showAccessPicker(items: Array<PickerItemInfo>, callback: Callback<AccessEventInfo>): number | 接入配件设备信息及其关联的服务信息。 |
| modifyDisplayName(accessoryId: string, displayName: string): number | 重命名配件，用于修改配件设备的展示名称。 |
| queryAttachedService(): Array<AttachServiceInfo> | 查询已经关联的配件和服务信息。 |
| detachService(attachId: number, callback: Callback<DetachServiceEvent>): number | 移除某个已关联的配件或配件关联的服务信息。 |
| registerConnectListener(attachId: number, stateCallback: Callback<ChannelEventInfo>): number | 注册一个连接事件监听器。 |
| unregisterConnectListener(attachId: number): number | 取消注册连接事件监听器。 |
| connect(connectRequestInfo: ConnectRequestInfo): number | 建立与配件的连接。 |
| disconnect(attachId: number): number | 断开与配件的连接。 |
#### 接入配件
#### 导入模块
```typescript
import { accessoryAccessManager } from '@kit.AccessoryKit';
import { image } from '@kit.ImageKit';
```
#### 配件接入
1.
配置briefDesc对象以指定被唤醒应用的简要描述信息。
```typescript
let briefDesc: accessoryAccessManager.StringResourceInfo = {
  'bundleName': 'com.huawei.accessoryDemo',
  'moduleName': 'EntryAbility',
  'stringResourceId': $r('app.string.EntryAbility_desc').id // 被唤醒应用的简要描述字串的资源Id
}
```
2.
定义唤醒方式的类型和被唤醒应用的信息。
```typescript
let wakeupInfo: accessoryAccessManager.WakeupInfo = {
  'wakeupType': accessoryAccessManager.WakeupType.START_ABILITY_BY_CALL, // 唤醒应用的方式
  'bundleName': 'com.huawei.accessoryDemo', // 被唤醒的包名
  'abilityName': 'EntryAbility', // 被唤醒的能力名称
  'briefDesc': briefDesc // 被唤醒应用的简要描述
}
```
3.
定义关联的服务类型和对应的服务参数。
```typescript
let serviceInfo: Array<accessoryAccessManager.ServiceInfo> = [
  {
    serviceName: accessoryAccessManager.ServiceName.PARTNER_APP_ACCESSORY_COLLABORATION, // 关联的服务类型
    parameters: {
      serviceName: wakeupInfo
    }
  }
];
```
4.
定义配件的信息及配件关联的服务。
```typescript
// 此处创建了一张空图，开发时可自行换成所需图片
const color: ArrayBuffer = new ArrayBuffer(96);
let bufferArr: Uint8Array = new Uint8Array(color);
for (let i = 0; i < bufferArr.length; i++) {
  bufferArr[i] = 0x80;
}
let opts: image.InitializationOptions = {
  editable: true,
  pixelFormat: image.PixelMapFormat.BGRA_8888,
  size: { height: 4, width: 6 },
  alphaType: image.AlphaType.UNPREMUL
}
let pixelMap: image.PixelMap | undefined = undefined;
image.createPixelMap(color, opts).then((srcPixelMap: image.PixelMap) => {
  pixelMap = srcPixelMap;
}).catch((err: BusinessError) => {
  // 异常处理
});
let items: Array<accessoryAccessManager.PickerItemInfo> = [
  {
    discoveryType: accessoryAccessManager.DiscoveryType.PARTNER_BLE_CONNECT, // 发现方式
    hasScreen: true, // 设备是否有屏幕
    bleAddress: 'XXX.XXX.XXX.XXX', // 设备的ble地址
    bleMtuSize: 1,// 最大传输单元（MTU）大小
    productId: 'productId1',// 产品编号
    subProductId: 'subProductId',// 子产品编号
    displayName: '有屏设备',// 设备展示名称
    displayImage: pixelMap, // 设备展示图片
    requestAttachServiceInfo: serviceInfo // 关联的服务信息
  }
];
```
5.
通过前4步构建好的 [PickerItemInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 对象，明确拉起的目标配件设备以及关联的服务信息，通过调用 [showAccessPicker](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口来接入配件设备和关联服务。当配件接入状态发生改变时，会通过callback回调函数通知应用。
```typescript
let accessoryManager: accessoryAccessManager.AccessManager = new accessoryAccessManager.AccessManager();
let result: number = accessoryManager.showAccessPicker(items, (event: accessoryAccessManager.AccessEventInfo) => {
  if (!event) {
    return;
  }
});
```
#### 重命名配件
重命名配件，通过 [modifyDisplayName](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口修改配件设备的展示名称。
```typescript
let accessoryId = 'accessoryIdTest';
let deviceName = 'deviceNameTest';
let accessoryManager: accessoryAccessManager.AccessManager = new accessoryAccessManager.AccessManager();
let result: number = accessoryManager.modifyDisplayName(accessoryId, deviceName);
```
#### 查询已经关联的配件和服务信息
使用 [queryAttachedService](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口查询已经关联的配件和服务信息。
```typescript
let accessoryManager: accessoryAccessManager.AccessManager = new accessoryAccessManager.AccessManager();
let resultArr: Array<accessoryAccessManager.AttachServiceInfo> = accessoryManager.queryAttachedService();
```
#### 移除已关联的配件或配件关联的服务信息
使用 [detachService](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口移除某个已关联的配件或配件关联的服务信息。
```typescript
let accessoryManager: accessoryAccessManager.AccessManager = new accessoryAccessManager.AccessManager();
let attachId = 1;
let result: number = accessoryManager.detachService(attachId, (event: accessoryAccessManager.DetachServiceEvent) => {
  if (!event) {
    return;
  }
});
```
#### 连接配件
#### 导入模块
```typescript
import { accessoryAccessManager } from '@kit.AccessoryKit';
```
#### 注册配件连接状态监听器
使用 [registerConnectListener](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口注册连接状态监听器，当配件设备连接状态发生变化时会通过回调函数通知应用。
```typescript
let attachId = 0;
let connectManager: accessoryAccessManager.ConnectManager = new accessoryAccessManager.ConnectManager();
let result: number =
  connectManager.registerConnectListener(attachId, (event: accessoryAccessManager.ChannelEventInfo) => {
    if (!event) {
      return;
    }
  });
```
#### 取消配件连接状态监听器
使用 [unregisterConnectListener](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口取消连接状态监听器。
```typescript
let attachId = 1;
let connectManager: accessoryAccessManager.ConnectManager = new accessoryAccessManager.ConnectManager();
let result: number = connectManager.unregisterConnectListener(attachId);
```
#### 主动连接配件
使用 [connect](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口主动建立与配件的连接，通过 [registerConnectListener](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口注册的回调来通知配件的连接状态。
```typescript
let connectAttachId = 1;
let connectManager: accessoryAccessManager.ConnectManager = new accessoryAccessManager.ConnectManager();
let shareDesc: accessoryAccessManager.StringResourceInfo = {
  bundleName: "com.huawei.accessoryDemo",
  moduleName: "EntryAbility",
  stringResourceId: $r('app.string.EntryAbility_desc').id // 服务简要描述信息字串的资源Id
};
let info: accessoryAccessManager.ConnectRequestInfo = {
    attachId: connectAttachId,
    channelType: accessoryAccessManager.ChannelType.PARTNER_WIFI_CHANNEL,// 连接通道类型
    serviceDesc: shareDesc // 服务简要描述信息
  };
let result: number = connectManager.connect(info);
```
#### 断开与配件的连接
使用 [disconnect](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口断开与配件的连接，通过 [registerConnectListener](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/accessory-accessoryaccessmanager) 接口注册的回调来通知配件的断连状态。
```typescript
let attachId = 1;
let connectManager: accessoryAccessManager.ConnectManager = new accessoryAccessManager.ConnectManager();
let result: number = connectManager.disconnect(attachId);
```