# @ohos.driver.deviceManager (外设管理)
---
# @ohos.driver.deviceManager (外设管理)
本模块主要提供管理外部设备的相关功能，包括查询设备列表、绑定设备和解除绑定设备。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/0f/v3/dXWfMgt7TJy38l2yVDldcA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=3627D0209D12A787A015095128699B7E0AD62F088CF1829D9C3F069E3A0045FC)
本模块首批接口从API version 10开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
#### 导入模块
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
```
#### deviceManager.queryDevices
queryDevices(busType?: number): Array<Readonly<Device>>
获取接入主设备的外部设备列表。如果没有设备接入，那么将会返回一个空的列表。
**需要权限：** ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| busType | number | 否 | 由[BusType](#bustype)约定的设备总线类型，不填则查找所有类型设备。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Array<Readonly<[Device](#device)>> | 设备信息列表。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 22900001 | ExternalDeviceManager service exception or busType parameter error. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
try {
  let devices : Array<deviceManager.Device> = deviceManager.queryDevices(deviceManager.BusType.USB);
  for (let item of devices) {
    let device : deviceManager.USBDevice = item as deviceManager.USBDevice;
    console.info(`Device id is ${device.deviceId}`);
  }
} catch (error) {
  console.error(`Failed to query device. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.bindDriverWithDeviceId19+
bindDriverWithDeviceId(deviceId: number, onDisconnect: AsyncCallback<number>): Promise<RemoteDeviceDriver>
根据queryDevices()返回的设备信息绑定设备。使用Promise异步回调。
需要调用 [deviceManager.queryDevices](#devicemanagerquerydevices) 获取设备信息列表。
**需要权限：** ohos.permission.ACCESS_DDK_DRIVERS
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
| onDisconnect | AsyncCallback<number> | 是 | 回调函数。当绑定设备断开时，err为undefined，data为解绑的设备ID；否则为错误对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[RemoteDeviceDriver](#remotedevicedriver11)> | Promise对象，返回RemoteDeviceDriver对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 26300001 | ExternalDeviceManager service exception. |
| 26300002 | The driver service does not allow any client to bind. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.bindDriverWithDeviceId(12345678, (error : BusinessError, data : number) => {
    console.error(`Device is disconnected`);
  }).then((data: deviceManager.RemoteDeviceDriver) => {
    console.info(`bindDriverWithDeviceId success, Device_Id is ${data.deviceId}.
    remote is ${data.remote != null ? data.remote.getDescriptor() : "null"}`);
  }, (error: BusinessError) => {
    console.error(`bindDriverWithDeviceId async fail. Code is ${error.code}, message is ${error.message}`);
  });
} catch (error) {
  console.error(`bindDriverWithDeviceId fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.unbindDriverWithDeviceId19+
unbindDriverWithDeviceId(deviceId: number): Promise<number>
解除设备绑定。使用Promise异步回调。
**需要权限** ：ohos.permission.ACCESS_DDK_DRIVERS
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过[queryDevices](#devicemanagerquerydevices)获得。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象，返回解除绑定的设备ID。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 26300001 | ExternalDeviceManager service exception. |
| 26300003 | There is no binding relationship. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.unbindDriverWithDeviceId(12345678).then((data : number) => {
    console.info(`unbindDriverWithDeviceId success, Device_Id is ${data}.`);
  }, (error : BusinessError) => {
    console.error(`unbindDriverWithDeviceId async fail. Code is ${error.code}, message is ${error.message}`);
  });
} catch (error) {
  console.error(`unbindDriverWithDeviceId fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.bindDevice(deprecated)
bindDevice(deviceId: number, onDisconnect: AsyncCallback<number>, callback: AsyncCallback<{deviceId: number; remote: rpc.IRemoteObject;}>): void
根据queryDevices()返回的设备信息绑定设备。
需要调用 [deviceManager.queryDevices()](#devicemanagerquerydevices) 获取设备信息以及device。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/98/v3/Ztgg-RN2QQGKsC8CTmWC0A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=B40A14B4EC2EFD315C3CBDF91A6D713FE33A55A847C324A1CE574C0BBC6FDE0F)
从 API version 10开始支持，从API version 19开始废弃。建议使用 [deviceManager.bindDriverWithDeviceId](#devicemanagerbinddriverwithdeviceid19) 替代。
**需要权限：** ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
| onDisconnect | AsyncCallback<number> | 是 | 回调函数。当绑定设备断开时，err为undefined，data为解绑的设备ID；否则为错误对象。 |
| callback | AsyncCallback<{deviceId: number; remote:[rpc.IRemoteObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-rpc);}> | 是 | 回调函数。当绑定设备成功时，err为undefined，data包含设备ID和绑定设备驱动通信对象；否则为错误对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Incorrect parameter types. 3.Parameter verification failed. |
| 22900001 | ExternalDeviceManager service exception. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { rpc } from '@kit.IPCKit';
interface DataType {
  deviceId : number;
  remote : rpc.IRemoteObject;
}
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.bindDevice(12345678, (error : BusinessError, data : number) => {
    console.error(`Device is disconnected`);
  }, (error : BusinessError, data : DataType) => {
    if (error) {
      console.error(`bindDevice async fail. Code is ${error.code}, message is ${error.message}`);
      return;
    }
    console.info(`bindDevice success`);
  });
} catch (error) {
  console.error(`bindDevice fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.bindDeviceDriver(deprecated)
bindDeviceDriver(deviceId: number, onDisconnect: AsyncCallback<number>, callback: AsyncCallback<RemoteDeviceDriver>): void
根据queryDevices()返回的设备信息绑定设备。
需要调用 [deviceManager.queryDevices()](#devicemanagerquerydevices) 获取设备信息以及device。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/70/v3/kpnfWnvmRnKT56CfMAxlSg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=6D3A3F104454B3D57623A0999D94292F1A3C6BBA1500CC4220317EB6995E2F4B)
从 API version 11开始支持，从API version 19开始废弃。建议使用 [deviceManager.bindDriverWithDeviceId](#devicemanagerbinddriverwithdeviceid19) 替代。
**需要权限：** ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
| onDisconnect | AsyncCallback<number> | 是 | 回调函数。当绑定设备断开时，err为undefined，data为解绑的设备ID；否则为错误对象。 |
| callback | AsyncCallback<[RemoteDeviceDriver](#remotedevicedriver11)> | 是 | 回调函数。当绑定设备驱动成功时，err为undefined，data为包括设备ID和远程对象的[RemoteDeviceDriver](#remotedevicedriver11)对象；否则为错误对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Incorrect parameter types. 3.Parameter verification failed. |
| 22900001 | ExternalDeviceManager service exception. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.bindDeviceDriver(12345678, (error : BusinessError, data : number) => {
    console.error(`Device is disconnected`);
  }, (error : BusinessError, data : deviceManager.RemoteDeviceDriver) => {
    if (error) {
      console.error(`bindDeviceDriver async fail. Code is ${error.code}, message is ${error.message}`);
      return;
    }
    console.info(`bindDeviceDriver success`);
  });
} catch (error) {
  console.error(`bindDeviceDriver fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.bindDevice(deprecated)
bindDevice(deviceId: number, onDisconnect: AsyncCallback<number>): Promise<{deviceId: number; remote: rpc.IRemoteObject;}>;
根据queryDevices()返回的设备信息绑定设备。
需要调用 [deviceManager.queryDevices](#devicemanagerquerydevices) 获取设备信息以及device。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d0/v3/iKqlFNimRIKKuUtYf2QnUw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=DF689ECA7CFB5BE088CC7511902C2352C5EB37A212C69BA2EDA283D95770E5B5)
从 API version 10开始支持，从API version 19开始废弃。建议使用 [deviceManager.bindDriverWithDeviceId](#devicemanagerbinddriverwithdeviceid19) 替代。
**需要权限：** ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
| onDisconnect | AsyncCallback<number> | 是 | 回调函数。当绑定设备断开时，err为undefined，data为解绑的设备ID；否则为错误对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<{deviceId: number; remote:[rpc.IRemoteObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-rpc);}> | Promise对象，返回一个包含设备ID和IRemoteObject的对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Incorrect parameter types. 3.Parameter verification failed. |
| 22900001 | ExternalDeviceManager service exception. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.bindDevice(12345678, (error : BusinessError, data : number) => {
    console.error(`Device is disconnected`);
  }).then(data => {
    console.info(`bindDevice success, Device_Id is ${data.deviceId}.
    remote is ${data.remote != null ? data.remote.getDescriptor() : "null"}`);
  }, (error: BusinessError) => {
    console.error(`bindDevice async fail. Code is ${error.code}, message is ${error.message}`);
  });
} catch (error) {
  console.error(`bindDevice fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.bindDeviceDriver(deprecated)
bindDeviceDriver(deviceId: number, onDisconnect: AsyncCallback<number>): Promise<RemoteDeviceDriver>;
根据queryDevices()返回的设备信息绑定设备。
需要调用 [deviceManager.queryDevices](#devicemanagerquerydevices) 获取设备信息以及device。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d4/v3/9wh2nd51QzC3H1EIO7cVxQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=046DFDA6BFC83563CC02769B3B73072BEF0B671B6BC5267D0924455131B3EB26)
从 API version 11开始支持，从API version 19开始废弃。建议使用 [deviceManager.bindDriverWithDeviceId](#devicemanagerbinddriverwithdeviceid19) 替代。
**需要权限：** ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
| onDisconnect | AsyncCallback<number> | 是 | 回调函数。当绑定设备断开时，err为undefined，data为解绑的设备ID；否则为错误对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[RemoteDeviceDriver](#remotedevicedriver11)> | Promise对象，返回RemoteDeviceDriver对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Incorrect parameter types. 3.Parameter verification failed. |
| 22900001 | ExternalDeviceManager service exception. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.bindDeviceDriver(12345678, (error : BusinessError, data : number) => {
    console.error(`Device is disconnected`);
  }).then((data: deviceManager.RemoteDeviceDriver) => {
    console.info(`bindDeviceDriver success, Device_Id is ${data.deviceId}.
    remote is ${data.remote != null ? data.remote.getDescriptor() : "null"}`);
  }, (error: BusinessError) => {
    console.error(`bindDeviceDriver async fail. Code is ${error.code}, message is ${error.message}`);
  });
} catch (error) {
  console.error(`bindDeviceDriver fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.unbindDevice(deprecated)
unbindDevice(deviceId: number, callback: AsyncCallback<number>): void
解除设备绑定。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ee/v3/FKrZ2RM4RZaox21mM3XfgA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=6A612F92A9F443EDA6973F1257D4EDF9673C05579BC9725BB6EAD2031FF2B130)
从 API version 10开始支持，从API version 19开始废弃。建议使用 [deviceManager.unbindDriverWithDeviceId](#devicemanagerunbinddriverwithdeviceid19) 替代。
**需要权限** ：ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
| callback | AsyncCallback<number> | 是 | 回调函数。当解绑设备成功时，err为undefined，data为设备ID；否则为错误对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Incorrect parameter types. |
| 22900001 | ExternalDeviceManager service exception. |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.unbindDevice(12345678, (error : BusinessError, data : number) => {
    if (error) {
      console.error(`unbindDevice async fail. Code is ${error.code}, message is ${error.message}`);
      return;
    }
    console.info(`unbindDevice success`);
  });
} catch (error) {
  console.error(`unbindDevice fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### deviceManager.unbindDevice(deprecated)
unbindDevice(deviceId: number): Promise<number>
解除设备绑定。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/55/v3/IgH_gZcWQEKnjGNfHzbuYA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093424Z&HW-CC-Expire=86400&HW-CC-Sign=E6EF35C42D266E7D331E59B4C5223ABBB19A665F3B7428543B5D2129766F2C4D)
从 API version 10开始支持，从API version 19开始废弃。建议使用 [deviceManager.unbindDriverWithDeviceId](#devicemanagerunbinddriverwithdeviceid19) 替代。
**需要权限** ：ohos.permission.ACCESS_EXTENSIONAL_DEVICE_DRIVER
**系统能力：** SystemCapability.Driver.ExternalDevice
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| deviceId | number | 是 | 设备ID，通过queryDevices获得。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [驱动错误码](errorcode-devicemanager.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | The permission check failed. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Incorrect parameter types. 3.Parameter verification failed. |
| 22900001 | ExternalDeviceManager service exception. |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象，返回解除绑定的设备ID。 |
**示例：**
```
import { deviceManager } from '@kit.DriverDevelopmentKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  // 12345678为示例deviceId，应用开发时可通过queryDevices查询到相应设备的deviceId作为入参
  deviceManager.unbindDevice(12345678).then((data : number) => {
    console.info(`unbindDevice success, Device_Id is ${data}.`);
  }, (error : BusinessError) => {
    console.error(`unbindDevice async fail. Code is ${error.code}, message is ${error.message}`);
  });
} catch (error) {
  console.error(`unbindDevice fail. Code is ${error.code}, message is ${error.message}`);
}
```
#### Device
外设信息。
**系统能力：** SystemCapability.Driver.ExternalDevice
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| busType | [BusType](#bustype) | 否 | 否 | 总线类型。 |
| deviceId | number | 否 | 否 | 设备ID。 |
| description | string | 否 | 否 | 设备描述。 |
#### USBDevice
USB设备信息，继承自 [Device](#device) 。
**系统能力：** SystemCapability.Driver.ExternalDevice
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| vendorId | number | 否 | 否 | USB设备Vendor ID。 |
| productId | number | 否 | 否 | USB设备Product ID。 |
#### BusType
设备总线类型。
**系统能力：** SystemCapability.Driver.ExternalDevice
| 名称 | 值 | 说明 |
| --- | --- | --- |
| USB | 1 | USB总线类型。 |
#### RemoteDeviceDriver11+
远程设备驱动。
**系统能力：** SystemCapability.Driver.ExternalDevice
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| deviceId11+ | number | 否 | 否 | 设备ID。 |
| remote11+ | [rpc.IRemoteObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-rpc) | 否 | 否 | 远程驱动程序对象。 |