# @ohos.rpc (RPC通信)
---
# @ohos.rpc (RPC通信)
本模块提供进程间通信能力，包括设备内的进程间通信（IPC）和设备间的进程间通信（RPC），前者基于Binder驱动，后者基于软总线驱动。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a5/v3/1cpj1rmDSYyjI4Uo088oAg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=344CF58E6D7DF7F32D564290FAC1FDF344C87ECAACAC50CA5FCE2D74C6A4C865)
-
本模块首批接口从API version 7开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
-
本模块从API version 9开始支持异常返回功能。
#### 导入模块
```
import { rpc } from '@kit.IPCKit';
```
#### ErrorCode9+
从API version 9起，IPC支持异常返回功能。错误码对应数值及含义如下。
**系统能力：** SystemCapability.Communication.IPC.Core
| 名称 | 值 | 说明 |
| --- | --- | --- |
| CHECK_PARAM_ERROR | 401 | 检查参数失败。 |
| OS_MMAP_ERROR | 1900001 | 执行系统调用mmap失败。 |
| OS_IOCTL_ERROR | 1900002 | 在共享内存文件描述符上执行系统调用ioctl失败。 |
| WRITE_TO_ASHMEM_ERROR | 1900003 | 向共享内存写数据失败。 |
| READ_FROM_ASHMEM_ERROR | 1900004 | 从共享内存读数据失败。 |
| ONLY_PROXY_OBJECT_PERMITTED_ERROR | 1900005 | 只有proxy对象允许该操作。 |
| ONLY_REMOTE_OBJECT_PERMITTED_ERROR | 1900006 | 只有remote对象允许该操作。 |
| COMMUNICATION_ERROR | 1900007 | 和远端对象进行进程间通信失败。 |
| PROXY_OR_REMOTE_OBJECT_INVALID_ERROR | 1900008 | 非法的代理对象或者远端对象。 |
| WRITE_DATA_TO_MESSAGE_SEQUENCE_ERROR | 1900009 | 向MessageSequence写数据失败。 |
| READ_DATA_FROM_MESSAGE_SEQUENCE_ERROR | 1900010 | 读取MessageSequence数据失败。 |
| PARCEL_MEMORY_ALLOC_ERROR | 1900011 | 序列化过程中内存分配失败。 |
| CALL_JS_METHOD_ERROR | 1900012 | 执行JS回调方法失败。 |
| OS_DUP_ERROR | 1900013 | 执行系统调用dup失败。 |
#### TypeCode12+
从API version 12起，IPC新增 [writeArrayBuffer](#writearraybuffer12) 和 [readArrayBuffer](#readarraybuffer12) 方法传递ArrayBuffer数据，传递数据时通过具体类型值来分辨业务是以哪一种TypedArray去进行数据的读写。类型码对应数值及含义如下。
**系统能力：** SystemCapability.Communication.IPC.Core
| 名称 | 值 | 说明 |
| --- | --- | --- |
| INT8_ARRAY | 0 | TypedArray类型为INT8_ARRAY。 |
| UINT8_ARRAY | 1 | TypedArray类型为UINT8_ARRAY。 |
| INT16_ARRAY | 2 | TypedArray类型为INT16_ARRAY。 |
| UINT16_ARRAY | 3 | TypedArray类型为UINT16_ARRAY。 |
| INT32_ARRAY | 4 | TypedArray类型为INT32_ARRAY。 |
| UINT32_ARRAY | 5 | TypedArray类型为UINT32_ARRAY。 |
| FLOAT32_ARRAY | 6 | TypedArray类型为FLOAT32_ARRAY。 |
| FLOAT64_ARRAY | 7 | TypedArray类型为FLOAT64_ARRAY。 |
| BIGINT64_ARRAY | 8 | TypedArray类型为BIGINT64_ARRAY。 |
| BIGUINT64_ARRAY | 9 | TypedArray类型为BIGUINT64_ARRAY。 |
#### MessageSequence9+
在RPC或IPC过程中，发送方可以使用MessageSequence提供的写方法，将待发送的数据以特定格式写入该对象。接收方可以使用MessageSequence提供的读方法从该对象中读取特定格式的数据。数据格式包括：基础类型及数组、IPC对象、接口描述符和自定义序列化对象。
#### create9+
static create(): MessageSequence
静态方法，创建MessageSequence对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [MessageSequence](#messagesequence9) | 返回创建的MessageSequence对象。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  hilog.info(0x0000, 'testTag', 'data is ' + data);
  // 当MessageSequence对象不再使用，由业务主动调用reclaim方法去释放资源。
  data.reclaim();
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### reclaim9+
reclaim(): void
释放不再使用的MessageSequence对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let reply = rpc.MessageSequence.create();
  reply.reclaim();
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeRemoteObject9+
writeRemoteObject(obj: IRemoteObject): void
序列化远程对象并将其写入 [MessageSequence](#messagesequence9) 对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| obj | [IRemoteObject](#iremoteobject) | 是 | 要序列化并写入MessageSequence的远程对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900008 | The proxy or remote object is invalid. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let data = rpc.MessageSequence.create();
  let testRemoteObject = new TestRemoteObject("testObject");
  data.writeRemoteObject(testRemoteObject);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readRemoteObject9+
readRemoteObject(): IRemoteObject
从MessageSequence读取远程对象。此方法用于反序列化MessageSequence对象以生成IRemoteObject。远程对象按写入MessageSequence的顺序读取。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteObject](#iremoteobject) | 读取到的远程对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900008 | The proxy or remote object is invalid. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let data = rpc.MessageSequence.create();
  let testRemoteObject = new TestRemoteObject("testObject");
  data.writeRemoteObject(testRemoteObject);
  let proxy = data.readRemoteObject();
  hilog.info(0x0000, 'testTag', 'readRemoteObject is ' + proxy);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeInterfaceToken9+
writeInterfaceToken(token: string): void
将接口描述符写入MessageSequence对象，远端对象可使用该信息校验本次通信。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| token | string | 是 | 字符串类型描述符，其长度应小于40960字节。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The string length is greater than or equal to 40960 bytes;4.The number of bytes copied to the buffer is different from the length of the obtained string. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInterfaceToken("aaa");
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readInterfaceToken9+
readInterfaceToken(): string
从MessageSequence对象中读取接口描述符，接口描述符按写入MessageSequence的顺序读取，本地对象可使用该信息检验本次通信。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回读取到的接口描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInterfaceToken("aaa");
  let interfaceToken = data.readInterfaceToken();
  hilog.info(0x0000, 'testTag', 'RpcServer: interfaceToken is ' + interfaceToken);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getSize9+
getSize(): number
获取当前创建的MessageSequence对象的数据大小。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取的MessageSequence实例的数据大小。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let size = data.getSize();
  hilog.info(0x0000, 'testTag', 'size is ' + size);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getCapacity9+
getCapacity(): number
获取当前MessageSequence对象的容量大小。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取的MessageSequence实例的容量大小。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let result = data.getCapacity();
  hilog.info(0x0000, 'testTag', 'capacity is ' + result);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### setSize9+
setSize(size: number): void
设置MessageSequence对象中包含的数据大小。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | MessageSequence实例的数据大小。以字节为单位。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeString('Hello World');
  data.setSize(16);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### setCapacity9+
setCapacity(size: number): void
设置MessageSequence对象的存储容量。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | MessageSequence实例的存储容量。以字节为单位。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
| 1900011 | Memory allocation failed. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.setCapacity(100);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getWritableBytes9+
getWritableBytes(): number
获取MessageSequence的可写字节空间大小。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取到的MessageSequence实例的可写字节空间。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.setCapacity(100);
  let getWritableBytes = data.getWritableBytes();
  hilog.info(0x0000, 'testTag', 'RpcServer: getWritableBytes is ' + getWritableBytes);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getReadableBytes9+
getReadableBytes(): number
获取MessageSequence的可读字节空间。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取到的MessageSequence实例的可读字节空间。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeString("hello world");
  let result = data.getReadableBytes();
  hilog.info(0x0000, 'testTag', 'RpcServer: getReadableBytes is ' + result);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getReadPosition9+
getReadPosition(): number
获取MessageSequence的读位置。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回MessageSequence实例中的当前读取位置。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeString("hello world");
  let readPos = data.getReadPosition();
  hilog.info(0x0000, 'testTag', 'readPos is ' + readPos);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getWritePosition9+
getWritePosition(): number
获取MessageSequence的写位置。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回MessageSequence实例中的当前写入位置。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInt(10);
  let bwPos = data.getWritePosition();
  hilog.info(0x0000, 'testTag', 'bwPos is ' + bwPos);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### rewindRead9+
rewindRead(pos: number): void
重新偏移读取位置到指定的位置。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| pos | number | 是 | 开始读取数据的目标位置。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInt(12);
  data.writeString("sequence");
  let number = data.readInt();
  hilog.info(0x0000, 'testTag', 'number is ' + number);
  data.rewindRead(0);
  let number2 = data.readInt();
  hilog.info(0x0000, 'testTag', 'rewindRead is ' + number2);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### rewindWrite9+
rewindWrite(pos: number): void
重新偏移写位置到指定的位置。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| pos | number | 是 | 开始写入数据的目标位置。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInt(4);
  data.rewindWrite(0);
  data.writeInt(5);
  let number = data.readInt();
  hilog.info(0x0000, 'testTag', 'rewindWrite is: ' + number);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeByte9+
writeByte(val: number): void
将字节值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的字节值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeByte(2);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readByte9+
readByte(): number
从MessageSequence实例中读取字节值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回字节值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeByte(2);
  let ret = data.readByte();
  hilog.info(0x0000, 'testTag', 'readByte is: ' +  ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeShort9+
writeShort(val: number): void
将短整数值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的短整数值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeShort(8);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readShort9+
readShort(): number
从MessageSequence实例中读取短整数值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回短整数值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeShort(8);
  let ret = data.readShort();
  hilog.info(0x0000, 'testTag', 'readShort is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeInt9+
writeInt(val: number): void
将整数值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的整数值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInt(10);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readInt9+
readInt(): number
从MessageSequence实例中读取整数值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回整数值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeInt(10);
  let ret = data.readInt();
  hilog.info(0x0000, 'testTag', 'readInt is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeLong9+
writeLong(val: number): void
将长整数值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的长整数值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeLong(10000);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readLong9+
readLong(): number
从MessageSequence实例中读取长整数值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回长整数值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeLong(10000);
  let ret = data.readLong();
  hilog.info(0x0000, 'testTag', 'readLong is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeFloat9+
writeFloat(val: number): void
将双精度浮点值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的双精度浮点值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeFloat(1.2);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readFloat9+
readFloat(): number
从MessageSequence实例中读取双精度浮点值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回双精度浮点值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeFloat(1.2);
  let ret = data.readFloat();
  hilog.info(0x0000, 'testTag', 'readFloat is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeDouble9+
writeDouble(val: number): void
将双精度浮点值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的双精度浮点值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeDouble(10.2);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readDouble9+
readDouble(): number
从MessageSequence实例中读取双精度浮点值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回双精度浮点值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeDouble(10.2);
  let ret = data.readDouble();
  hilog.info(0x0000, 'testTag', 'readDouble is ' +  ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeBoolean9+
writeBoolean(val: boolean): void
将布尔值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | boolean | 是 | 要写入的布尔值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeBoolean(false);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readBoolean9+
readBoolean(): boolean
从MessageSequence实例中读取布尔值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | 返回读取到的布尔值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeBoolean(false);
  let ret = data.readBoolean();
  hilog.info(0x0000, 'testTag', 'readBoolean is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeChar9+
writeChar(val: number): void
将单个字符值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的单个字符值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeChar(97);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readChar9+
readChar(): number
从MessageSequence实例中读取单个字符值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回单个字符值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeChar(97);
  let ret = data.readChar();
  hilog.info(0x0000, 'testTag', 'readChar is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeString9+
writeString(val: string): void
将字符串值写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | string | 是 | 要写入的字符串值，其长度应小于40960字节。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The string length is greater than or equal to 40960 bytes;4.The number of bytes copied to the buffer is different from the length of the obtained string. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeString('abc');
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readString9+
readString(): string
从MessageSequence实例中读取字符串值。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回字符串值。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeString('abc');
  let ret = data.readString();
  hilog.info(0x0000, 'testTag', 'readString is ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeParcelable9+
writeParcelable(val: Parcelable): void
将自定义序列化对象写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | [Parcelable](#parcelable9) | 是 | 要写入的可序列对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyParcelable implements rpc.Parcelable {
  num: number = 0;
  str: string = '';
  constructor( num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageSequence: rpc.MessageSequence): boolean {
    messageSequence.writeInt(this.num);
    messageSequence.writeString(this.str);
    return true;
  }
  unmarshalling(messageSequence: rpc.MessageSequence): boolean {
    this.num = messageSequence.readInt();
    this.str = messageSequence.readString();
    return true;
  }
}
try {
  let parcelable = new MyParcelable(1, "aaa");
  let data = rpc.MessageSequence.create();
  data.writeParcelable(parcelable);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readParcelable9+
readParcelable(dataIn: Parcelable): void
从MessageSequence实例中读取成员变量到指定的对象（dataIn）。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | [Parcelable](#parcelable9) | 是 | 需要从MessageSequence读取成员变量的对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect. |
| 1900010 | Failed to read data from the message sequence. |
| 1900012 | Failed to call the JS callback function. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyParcelable implements rpc.Parcelable {
  num: number = 0;
  str: string = '';
  constructor( num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageSequence: rpc.MessageSequence): boolean {
    messageSequence.writeInt(this.num);
    messageSequence.writeString(this.str);
    return true;
  }
  unmarshalling(messageSequence: rpc.MessageSequence): boolean {
    this.num = messageSequence.readInt();
    this.str = messageSequence.readString();
    return true;
  }
}
try {
  let parcelable = new MyParcelable(1, "aaa");
  let data = rpc.MessageSequence.create();
  data.writeParcelable(parcelable);
  let ret = new MyParcelable(0, "");
  data.readParcelable(ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeByteArray9+
writeByteArray(byteArray: number[]): void
将字节数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| byteArray | number[] | 是 | 要写入的字节数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array.5.The type of the element in the array is incorrect. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  data.writeByteArray(ByteArrayVar);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readByteArray9+
readByteArray(dataIn: number[]): void
从MessageSequence实例中读取字节数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的字节数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  data.writeByteArray(ByteArrayVar);
  let array: Array<number> = new Array(5);
  data.readByteArray(array);
  hilog.info(0x0000, 'testTag', 'readByteArray is  ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readByteArray9+
readByteArray(): number[]
从MessageSequence实例中读取字节数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回字节数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  data.writeByteArray(ByteArrayVar);
  let array = data.readByteArray();
  hilog.info(0x0000, 'testTag', 'readByteArray is  ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeShortArray9+
writeShortArray(shortArray: number[]): void
将短整数数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| shortArray | number[] | 是 | 要写入的短整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array;5.The type of the element in the array is incorrect. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeShortArray([11, 12, 13]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readShortArray9+
readShortArray(dataIn: number[]): void
从MessageSequence实例中读取短整数数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的短整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeShortArray([11, 12, 13]);
  let array: Array<number> = new Array(3);
  data.readShortArray(array);
  hilog.info(0x0000, 'testTag', 'readShortArray is  ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readShortArray9+
readShortArray(): number[]
从MessageSequence实例中读取短整数数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回短整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeShortArray([11, 12, 13]);
  let array = data.readShortArray();
  hilog.info(0x0000, 'testTag', 'readShortArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeIntArray9+
writeIntArray(intArray: number[]): void
将整数数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| intArray | number[] | 是 | 要写入的整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array;5.The type of the element in the array is incorrect. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeIntArray([100, 111, 112]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readIntArray9+
readIntArray(dataIn: number[]): void
从MessageSequence实例中读取整数数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeIntArray([100, 111, 112]);
  let array: Array<number> = new Array(3);
  data.readIntArray(array);
  hilog.info(0x0000, 'testTag', 'readIntArray is  ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readIntArray9+
readIntArray(): number[]
从MessageSequence实例中读取整数数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeIntArray([100, 111, 112]);
  let array = data.readIntArray();
  hilog.info(0x0000, 'testTag', 'readIntArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeLongArray9+
writeLongArray(longArray: number[]): void
将长整数数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| longArray | number[] | 是 | 要写入的长整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array;5.The type of the element in the array is incorrect. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeLongArray([1111, 1112, 1113]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readLongArray9+
readLongArray(dataIn: number[]): void
从MessageSequence实例中读取的长整数数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的长整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeLongArray([1111, 1112, 1113]);
  let array: Array<number> = new Array(3);
  data.readLongArray(array);
  hilog.info(0x0000, 'testTag', 'readLongArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readLongArray9+
readLongArray(): number[]
从MessageSequence实例中读取所有的长整数数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回长整数数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeLongArray([1111, 1112, 1113]);
  let array = data.readLongArray();
  hilog.info(0x0000, 'testTag', 'readLongArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeFloatArray9+
writeFloatArray(floatArray: number[]): void
将双精度浮点数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| floatArray | number[] | 是 | 要写入的双精度浮点数组。由于系统内部对float类型的数据是按照double处理的，使用时对于数组所占的总字节数应按照double类型来计算。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array;5.The type of the element in the array is incorrect. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeFloatArray([1.2, 1.3, 1.4]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readFloatArray9+
readFloatArray(dataIn: number[]): void
从MessageSequence实例中读取双精度浮点数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的双精度浮点数组。由于系统内部对float类型的数据是按照double处理的，使用时对于数组所占的总字节数应按照double类型来计算。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeFloatArray([1.2, 1.3, 1.4]);
  let array: Array<number> = new Array(3);
  data.readFloatArray(array);
  hilog.info(0x0000, 'testTag', 'readFloatArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readFloatArray9+
readFloatArray(): number[]
从MessageSequence实例中读取双精度浮点数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回双精度浮点数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeFloatArray([1.2, 1.3, 1.4]);
  let array = data.readFloatArray();
  hilog.info(0x0000, 'testTag', 'readFloatArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeDoubleArray9+
writeDoubleArray(doubleArray: number[]): void
将双精度浮点数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| doubleArray | number[] | 是 | 要写入的双精度浮点数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array;5.The type of the element in the array is incorrect. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeDoubleArray([11.1, 12.2, 13.3]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readDoubleArray9+
readDoubleArray(dataIn: number[]): void
从MessageSequence实例中读取双精度浮点数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的双精度浮点数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeDoubleArray([11.1, 12.2, 13.3]);
  let array: Array<number> = new Array(3);
  data.readDoubleArray(array);
  hilog.info(0x0000, 'testTag', 'readDoubleArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readDoubleArray9+
readDoubleArray(): number[]
从MessageSequence实例中读取所有双精度浮点数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回双精度浮点数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeDoubleArray([11.1, 12.2, 13.3]);
  let array = data.readDoubleArray();
  hilog.info(0x0000, 'testTag', 'readDoubleArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeBooleanArray9+
writeBooleanArray(booleanArray: boolean[]): void
将布尔数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| booleanArray | boolean[] | 是 | 要写入的布尔数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeBooleanArray([false, true, false]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readBooleanArray9+
readBooleanArray(dataIn: boolean[]): void
从MessageSequence实例中读取布尔数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | boolean[] | 是 | 要读取的布尔数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeBooleanArray([false, true, false]);
  let array: Array<boolean> = new Array(3);
  data.readBooleanArray(array);
  hilog.info(0x0000, 'testTag', 'readBooleanArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readBooleanArray9+
readBooleanArray(): boolean[]
从MessageSequence实例中读取所有布尔数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean[] | 返回布尔数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeBooleanArray([false, true, false]);
  let array = data.readBooleanArray();
  hilog.info(0x0000, 'testTag', 'readBooleanArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeCharArray9+
writeCharArray(charArray: number[]): void
将单个字符数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| charArray | number[] | 是 | 要写入的单个字符数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeCharArray([97, 98, 88]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readCharArray9+
readCharArray(dataIn: number[]): void
从MessageSequence实例中读取单个字符数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的单个字符数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeCharArray([97, 98, 88]);
  let array: Array<number> = new Array(3);
  data.readCharArray(array);
  hilog.info(0x0000, 'testTag', 'readCharArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readCharArray9+
readCharArray(): number[]
从MessageSequence实例中读取单个字符数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回单个字符数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeCharArray([97, 98, 88]);
  let array = data.readCharArray();
  hilog.info(0x0000, 'testTag', 'readCharArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeStringArray9+
writeStringArray(stringArray: string[]): void
将字符串数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| stringArray | string[] | 是 | 要写入的字符串数组，数组单个元素的长度应小于40960字节。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The string length is greater than or equal to 40960 bytes;5.The number of bytes copied to the buffer is different from the length of the obtained string. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeStringArray(["abc", "def"]);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readStringArray9+
readStringArray(dataIn: string[]): void
从MessageSequence实例中读取字符串数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | string[] | 是 | 要读取的字符串数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeStringArray(["abc", "def"]);
  let array: Array<string> = new Array(2);
  data.readStringArray(array);
  hilog.info(0x0000, 'testTag', 'readStringArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readStringArray9+
readStringArray(): string[]
从MessageSequence实例中读取字符串数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string[] | 返回字符串数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  data.writeStringArray(["abc", "def"]);
  let array = data.readStringArray();
  hilog.info(0x0000, 'testTag', 'readStringArray is ' + array);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeNoException9+
writeNoException(): void
向MessageSequence写入“指示未发生异常”的信息。
**系统能力：** SystemCapability.Communication.IPC.Core
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    if (code === 1) {
      hilog.info(0x0000, 'testTag', 'RpcServer: onRemoteMessageRequest called');
      try {
        reply.writeNoException();
      } catch (error) {
        let e: BusinessError = error as BusinessError;
        hilog.error(0x0000, 'testTag', 'rpc write no exception fail, errorCode ' + e.code);
        hilog.error(0x0000, 'testTag', 'rpc write no exception fail, errorMessage ' + e.message);
      }
      return true;
    } else {
      hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
      return false;
    }
  }
}
```
#### readException9+
readException(): void
从MessageSequence中读取异常。
**系统能力：** SystemCapability.Communication.IPC.Core
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a0/v3/QALc3Bh7SPqG-IisHpArnw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=9CBA66A57463BF415DBD88AEA224A5F1B21B61D8E6246D04C0987A13F6BB81B3)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的sendMessageRequest接口方法发送消息
```
import { rpc } from '@kit.IPCKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let data = rpc.MessageSequence.create();
  let reply = rpc.MessageSequence.create();
  data.writeNoException();
  data.writeInt(6);
  if (proxy != undefined) {
    proxy.sendMessageRequest(1, data, reply, option)
      .then((result: rpc.RequestResult) => {
        if (result.errCode === 0) {
          hilog.info(0x0000, 'testTag', 'sendMessageRequest got result');
          result.reply.readException();
          let num = result.reply.readInt();
          hilog.info(0x0000, 'testTag', 'reply num: ' + num);
        } else {
          hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, errCode: ' + result.errCode);
        }
      }).catch((e: Error) => {
        hilog.error(0x0000, 'testTag', 'sendMessageRequest got exception: ' + JSON.stringify(e));
      }).finally (() => {
        hilog.info(0x0000, 'testTag', 'sendMessageRequest ends, reclaim parcel');
        data.reclaim();
        reply.reclaim();
      });
  }
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeParcelableArray9+
writeParcelableArray(parcelableArray: Parcelable[]): void
将可序列化对象数组写入MessageSequence实例。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| parcelableArray | [Parcelable](#parcelable9)[] | 是 | 要写入的可序列化对象数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyParcelable implements rpc.Parcelable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageSequence: rpc.MessageSequence): boolean {
    messageSequence.writeInt(this.num);
    messageSequence.writeString(this.str);
    return true;
  }
  unmarshalling(messageSequence: rpc.MessageSequence): boolean {
    this.num = messageSequence.readInt();
    this.str = messageSequence.readString();
    return true;
  }
}
try {
  let parcelable = new MyParcelable(1, "aaa");
  let parcelable2 = new MyParcelable(2, "bbb");
  let parcelable3 = new MyParcelable(3, "ccc");
  let a = [parcelable, parcelable2, parcelable3];
  let data = rpc.MessageSequence.create();
  data.writeParcelableArray(a);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'rpc write parcelable array fail, errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'rpc write parcelable array fail, errorMessage ' + e.message);
}
```
#### readParcelableArray9+
readParcelableArray(parcelableArray: Parcelable[]): void
从MessageSequence实例中读取可序列化对象数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| parcelableArray | [Parcelable](#parcelable9)[] | 是 | 要读取的可序列化对象数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The length of the array passed when reading is not equal to the length passed when writing to the array;5.The element does not exist in the array. |
| 1900010 | Failed to read data from the message sequence. |
| 1900012 | Failed to call the JS callback function. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyParcelable implements rpc.Parcelable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageSequence: rpc.MessageSequence): boolean {
    messageSequence.writeInt(this.num);
    messageSequence.writeString(this.str);
    return true;
  }
  unmarshalling(messageSequence: rpc.MessageSequence): boolean {
    this.num = messageSequence.readInt();
    this.str = messageSequence.readString();
    return true;
  }
}
try {
  let parcelable = new MyParcelable(1, "aaa");
  let parcelable2 = new MyParcelable(2, "bbb");
  let parcelable3 = new MyParcelable(3, "ccc");
  let a = [parcelable, parcelable2, parcelable3];
  let data = rpc.MessageSequence.create();
  data.writeParcelableArray(a);
  let b = [new MyParcelable(0, ""), new MyParcelable(0, ""), new MyParcelable(0, "")];
  data.readParcelableArray(b);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'rpc write parcelable array fail, errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'rpc write parcelable array fail, errorMessage ' + e.message);
}
```
#### writeRemoteObjectArray9+
writeRemoteObjectArray(objectArray: IRemoteObject[]): void
将IRemoteObject对象数组写入MessageSequence。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| objectArray | [IRemoteObject](#iremoteobject)[] | 是 | 要写入MessageSequence的IRemoteObject对象数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The element does not exist in the array;5.The obtained remoteObject is null. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let a = [new TestRemoteObject("testObject1"), new TestRemoteObject("testObject2"), new TestRemoteObject("testObject3")];
  let data = rpc.MessageSequence.create();
  data.writeRemoteObjectArray(a);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readRemoteObjectArray9+
readRemoteObjectArray(objects: IRemoteObject[]): void
从MessageSequence读取IRemoteObject对象数组，并将其写入到创建的空数组中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| objects | [IRemoteObject](#iremoteobject)[] | 是 | 从MessageSequence读取的IRemoteObject对象数组。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The length of the array passed when reading is not equal to the length passed when writing to the array. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let a = [new TestRemoteObject("testObject1"), new TestRemoteObject("testObject2"), new TestRemoteObject("testObject3")];
  let data = rpc.MessageSequence.create();
  data.writeRemoteObjectArray(a);
  let b: Array<rpc.IRemoteObject> = new Array(3);
  data.readRemoteObjectArray(b);
  hilog.info(0x0000, 'testTag', 'readRemoteObjectArray is ' + b);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readRemoteObjectArray9+
readRemoteObjectArray(): IRemoteObject[]
从MessageSequence读取IRemoteObject对象数组。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteObject](#iremoteobject)[] | 返回IRemoteObject对象数组；当写入的是空数组时，返回的是null。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let a = [new TestRemoteObject("testObject1"), new TestRemoteObject("testObject2"), new TestRemoteObject("testObject3")];
  let data = rpc.MessageSequence.create();
  let b = data.readRemoteObjectArray();
  hilog.info(0x0000, 'testTag', 'readRemoteObjectArray is ' + b);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### closeFileDescriptor9+
static closeFileDescriptor(fd: number): void
静态方法，关闭给定的文件描述符。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 要关闭的文件描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  rpc.MessageSequence.closeFileDescriptor(file.fd);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### dupFileDescriptor9+
static dupFileDescriptor(fd: number): number
静态方法，复制给定的文件描述符。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 表示已存在的文件描述符。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回新的文件描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900013 | Failed to call dup. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  rpc.MessageSequence.dupFileDescriptor(file.fd);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### containFileDescriptors9+
containFileDescriptors(): boolean
检查此MessageSequence对象是否包含文件描述符。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：包含文件描述符，false：不包含文件描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  let containFD = sequence.containFileDescriptors();
  hilog.info(0x0000, 'testTag', 'sequence after write fd containFd result is ' + containFD);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeFileDescriptor9+
writeFileDescriptor(fd: number): void
写入文件描述符到MessageSequence。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 文件描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  sequence.writeFileDescriptor(file.fd);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readFileDescriptor9+
readFileDescriptor(): number
从MessageSequence中读取文件描述符。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回文件描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  sequence.writeFileDescriptor(file.fd);
  let readFD = sequence.readFileDescriptor();
  hilog.info(0x0000, 'testTag', 'readFileDescriptor is ' + readFD);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeAshmem9+
writeAshmem(ashmem: Ashmem): void
将指定的匿名共享对象写入此MessageSequence。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| ashmem | [Ashmem](#ashmem8) | 是 | 要写入MessageSequence的匿名共享对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter is not an instance of the Ashmem object. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let ashmem = rpc.Ashmem.create("ashmem", 1024);
  // ashmem里写入数据
  let buffer = new ArrayBuffer(1024);
  let int32View = new Int32Array(buffer);
  for (let i = 0; i < int32View.length; i++) {
    int32View[i] = i * 2 + 1;
  }
  let size = buffer.byteLength;
  ashmem.mapReadWriteAshmem();
  ashmem.writeDataToAshmem(buffer, size, 0);
  // 将ashmem对象写入messageSequence对象中
  sequence.writeAshmem(ashmem);
  // 将传递的数据大小写入messageSequence对象中
  sequence.writeInt(size);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readAshmem9+
readAshmem(): Ashmem
从MessageSequence读取匿名共享对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [Ashmem](#ashmem8) | 返回匿名共享对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let ashmem = rpc.Ashmem.create("ashmem", 1024);
  // ashmem里写入数据
  let buffer = new ArrayBuffer(1024);
  let int32View = new Int32Array(buffer);
  for (let i = 0; i < int32View.length; i++) {
    int32View[i] = i * 2 + 1;
  }
  let size = buffer.byteLength;
  ashmem.mapReadWriteAshmem();
  ashmem.writeDataToAshmem(buffer, size, 0);
  // 将传递的数据大小写入messageSequence对象中
  sequence.writeInt(size);
  // 将ashmem对象写入messageSequence对象中
  sequence.writeAshmem(ashmem);
  // 读取传递的数据大小
  let dataSize = sequence.readInt();
  // 从messageSequence对象中读取ashmem对象
  let ashmem1 = sequence.readAshmem();
  // 从ashmem对象中读取数据
  ashmem1.mapReadWriteAshmem();
  let readResult = ashmem1.readDataFromAshmem(dataSize, 0);
  let readInt32View = new Int32Array(readResult);
  hilog.info(0x0000, 'testTag', 'read from Ashmem result is ' + readInt32View);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getRawDataCapacity9+
getRawDataCapacity(): number
获取MessageSequence可以容纳的最大原始数据量。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回MessageSequence可以容纳的最大原始数据量，即128MB。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let result = sequence.getRawDataCapacity();
  hilog.info(0x0000, 'testTag', 'sequence get RawDataCapacity result is ' + result);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeRawData(deprecated)
writeRawData(rawData: number[], size: number): void
将原始数据写入MessageSequence对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/de/v3/pO6nVXZ2TrWWCkvnEAqtgw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=7E0AB3014745E3B09F054E3F3C8904A47A7EF8E3D2DDCE5186B512B00DAB23D2)
从API version 9 开始支持，API version 11 开始废弃，建议使用 [writeRawDataBuffer](#writerawdatabuffer11) 替代。
该接口是一次性接口，不允许在一次parcel通信中多次调用该接口。
该接口在传输数据时，当数据量较大时（超过32KB），会使用共享内存传输数据，此时需注意selinux配置。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| rawData | number[] | 是 | 要写入的原始数据，大小不能超过128MB。 |
| size | number | 是 | 发送的原始数据大小，以字节为单位。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The transferred size cannot be obtained;5.The transferred size is less than or equal to 0;6.The element does not exist in the array;7.Failed to obtain typedArray information;8.The array is not of type int32;9.The length of typedarray is smaller than the size of the original data sent. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let arr = [1, 2, 3, 4, 5];
  sequence.writeRawData(arr, arr.length);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeRawDataBuffer11+
writeRawDataBuffer(rawData: ArrayBuffer, size: number): void
将原始数据写入MessageSequence对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a9/v3/iuJEM0-gSWONt-e_52GCAw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=EDB44491174BB8BD2BFB5558EEAFC0CA716141E57FAABA6C1B0EB92887E116C8)
该接口是一次性接口，不允许在一次parcel通信中多次调用该接口。
该接口在传输数据时，当数据量较大时（超过32KB），会使用共享内存传输数据，此时需注意selinux配置。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| rawData | ArrayBuffer | 是 | 要写入的原始数据，大小不能超过128MB。 |
| size | number | 是 | 发送的原始数据大小，以字节为单位。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain arrayBuffer information;4.The transferred size cannot be obtained;5.The transferred size is less than or equal to 0;6.The transferred size is greater than the byte length of ArrayBuffer. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let buffer = new ArrayBuffer(64 * 1024);
  let int32View = new Int32Array(buffer);
  for (let i = 0; i < int32View.length; i++) {
    int32View[i] = i * 2 + 1;
  }
  let size = buffer.byteLength;
  let sequence = rpc.MessageSequence.create();
  sequence.writeRawDataBuffer(buffer, size);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readRawData(deprecated)
readRawData(size: number): number[]
从MessageSequence读取原始数据。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/33/v3/3IplJymtTFS-2tgzyHINkA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=4090A41BAB4531E4D6B25D0A005CA87B6C4815645071C5931AE9DF50A82AB752)
从API version 9 开始支持，API version 11 开始废弃，建议使用 [readRawDataBuffer](#readrawdatabuffer11) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | 要读取的原始数据的大小。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回原始数据（以字节为单位）。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let sequence = rpc.MessageSequence.create();
  let arr = [1, 2, 3, 4, 5];
  sequence.writeRawData(arr, arr.length);
  let size = arr.length;
  let result = sequence.readRawData(size);
  hilog.info(0x0000, 'testTag', 'sequence read raw data result is ' + result);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readRawDataBuffer11+
readRawDataBuffer(size: number): ArrayBuffer
从MessageSequence读取原始数据。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | 要读取的原始数据的大小。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| ArrayBuffer | 返回原始数据（以字节为单位）。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let buffer = new ArrayBuffer(64 * 1024);
  let int32View = new Int32Array(buffer);
  for (let i = 0; i < int32View.length; i++) {
    int32View[i] = i * 2 + 1;
  }
  let size = buffer.byteLength;
  let sequence = rpc.MessageSequence.create();
  sequence.writeRawDataBuffer(buffer, size);
  let result = sequence.readRawDataBuffer(size);
  let readInt32View = new Int32Array(result);
  hilog.info(0x0000, 'testTag', 'sequence read raw data result is ' + readInt32View);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeArrayBuffer12+
writeArrayBuffer(buf: ArrayBuffer, typeCode: TypeCode): void
将ArrayBuffer类型数据写入MessageSequence对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| buf | ArrayBuffer | 是 | 要写入的ArrayBuffer数据。 |
| typeCode | [TypeCode](#typecode12) | 是 | ArrayBuffer数据具体是以哪一种TypedArray来访问和操作(会根据业务传递的类型枚举值去决定底层的写入方式，需要业务正确传递枚举值。) |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The parameter is an empty array;2.The number of parameters is incorrect;3.The parameter type does not match;4.The obtained value of typeCode is incorrect;5.Failed to obtain arrayBuffer information. |
| 1900009 | Failed to write data to the message sequence. |
**示例：**
```
// TypeCode 类型枚举较多，示例代码以Int16Array为例
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let buffer = new ArrayBuffer(10);
  let int16View = new Int16Array(buffer);
  for (let i = 0; i < int16View.length; i++) {
    int16View[i] = i * 2 + 1;
  }
  data.writeArrayBuffer(buffer, rpc.TypeCode.INT16_ARRAY);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readArrayBuffer12+
readArrayBuffer(typeCode: TypeCode): ArrayBuffer
从MessageSequence读取ArrayBuffer类型数据。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| typeCode | [TypeCode](#typecode12) | 是 | ArrayBuffer数据具体是以哪一种TypedArray来访问和操作(会根据业务传递的类型枚举值去决定底层的读取方式，需要业务正确传递枚举值，读写枚举值不匹配会导致数据异常。) |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| ArrayBuffer | 返回ArrayBuffer类型数据（以字节为单位）。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The obtained value of typeCode is incorrect; |
| 1900010 | Failed to read data from the message sequence. |
**示例：**
```
// TypeCode 类型枚举较多，示例代码以Int16Array为例
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let data = rpc.MessageSequence.create();
  let buffer = new ArrayBuffer(10);
  let int16View = new Int16Array(buffer);
  for (let i = 0; i < int16View.length; i++) {
    int16View[i] = i * 2 + 1;
  }
  data.writeArrayBuffer(buffer, rpc.TypeCode.INT16_ARRAY);
  let result = data.readArrayBuffer(rpc.TypeCode.INT16_ARRAY);
  let readInt16View = new Int16Array(result);
  hilog.info(0x0000, 'testTag', 'read ArrayBuffer result is ' + readInt16View);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### MessageParcel(deprecated)
在RPC过程中，发送方可以使用MessageParcel提供的写方法，将待发送的数据以特定格式写入该对象。接收方可以使用MessageParcel提供的读方法从该对象中读取特定格式的数据。数据格式包括：基础类型及数组、IPC对象、接口描述符和自定义序列化对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b6/v3/ypytdiAwSl6-ldf0Skra7g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F0ACC5C9E5C4B63C4B9DAD803D4FAAF0B14B3D2D2355E515A984F679B813B04E)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [MessageSequence](#messagesequence9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
#### create(deprecated)
static create(): MessageParcel
静态方法，创建MessageParcel对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a3/v3/nwHn3dA5SxSOvEmZDF9DRw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=6DFA70A3E6B3FE9DB5A31C3E3C3AE6C555502EAF7E303D699CC7B12A54450C59)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [create](#create9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [MessageParcel](#messageparceldeprecated) | 返回创建的MessageParcel对象。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  hilog.info(0x0000, 'testTag', 'data is ' + data);
  // 当MessageParcel对象不再使用，由业务主动调用reclaim方法去释放资源。
  data.reclaim();
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### reclaim(deprecated)
reclaim(): void
释放不再使用的MessageParcel对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/76/v3/snX0ilIRSqOtluY5DQ0TIg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=599BB5FF6BF09DC63E1F1AD587DA54AA4C25DE0BFD885DBAE91EAEA8C5B155BA)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [reclaim](#reclaim9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let reply = rpc.MessageParcel.create();
  reply.reclaim();
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeRemoteObject(deprecated)
writeRemoteObject(object: IRemoteObject): boolean
序列化远程对象并将其写入MessageParcel对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/77/v3/isoC0gaYT8e5r8xMKaoIfQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=82928A149058F0F43C4F783B626C90E14F724F63A6789530A1C7C6DB42E65CB4)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeRemoteObject](#writeremoteobject9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| object | [IRemoteObject](#iremoteobject) | 是 | 要序列化并写入MessageParcel的远程对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：操作成功，false：操作失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel, option: rpc.MessageOption): boolean {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let data = rpc.MessageParcel.create();
  let testRemoteObject = new TestRemoteObject("testObject");
  data.writeRemoteObject(testRemoteObject);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readRemoteObject(deprecated)
readRemoteObject(): IRemoteObject
从MessageParcel读取远程对象。此方法用于反序列化MessageParcel对象以生成IRemoteObject。远程对象按写入MessageParcel的顺序读取。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/42/v3/n5MqNDHRSJGlyxvMlstPUw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=EDCC071DFD943F2C17DA7D18BF9325D6576988D1275A2D955F958F073F90A9CC)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readRemoteObject](#readremoteobject9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteObject](#iremoteobject) | 读取到的远程对象。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel,
    option: rpc.MessageOption): boolean {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let data = rpc.MessageParcel.create();
  let testRemoteObject = new TestRemoteObject("testObject");
  data.writeRemoteObject(testRemoteObject);
  let proxy = data.readRemoteObject();
  hilog.info(0x0000, 'testTag', 'readRemoteObject is ' + proxy);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeInterfaceToken(deprecated)
writeInterfaceToken(token: string): boolean
将接口描述符写入MessageParcel对象，远端对象可使用该信息校验本次通信。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/df/v3/ftue1WiFSmu9095baAqxDg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=6678BA455FFA81646D07EA12DF0502673E958886199A9F556BFB309B68E2A214)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeInterfaceToken](#writeinterfacetoken9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| token | string | 是 | 字符串类型描述符，其长度应小于40960字节。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：操作成功，false：操作失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeInterfaceToken("aaa");
  hilog.info(0x0000, 'testTag', 'RpcServer: writeInterfaceToken is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readInterfaceToken(deprecated)
readInterfaceToken(): string
从MessageParcel中读取接口描述符，接口描述符按写入MessageParcel的顺序读取，本地对象可使用该信息检验本次通信。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/21/v3/fXGnG4_5SkiT8RapDSrgbw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2DAF91D2A35E76F36B20CC08826B1279CE03A8587202350EDFABBD1063D52B13)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readInterfaceToken](#readinterfacetoken9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回读取到的接口描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeInterfaceToken("aaa");
  let interfaceToken = data.readInterfaceToken();
  hilog.info(0x0000, 'testTag', 'RpcServer: interfaceToken is ' + interfaceToken);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getSize(deprecated)
getSize(): number
获取当前MessageParcel的数据大小。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/19/v3/KpkozA3aTW671Wj7wCD9Tw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=920CF2CB57C89C007B26F2997D802859EB9636BB26C2029E9F961991477BAF06)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getSize](#getsize9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取的MessageParcel的数据大小。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  data.writeInt(1);
  let size = data.getSize();
  hilog.info(0x0000, 'testTag', 'size is ' + size);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getCapacity(deprecated)
getCapacity(): number
获取当前MessageParcel的容量。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e7/v3/ywfxyn8_QDOlDYnuHf-RuA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=EA176DDB5CF897D07490DB4967F21AE907ACFB633A6453B7FBD669EF1A3F3934)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getCapacity](#getcapacity9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取的MessageParcel的容量大小。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.getCapacity();
  hilog.info(0x0000, 'testTag', 'capacity is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### setSize(deprecated)
setSize(size: number): boolean
设置MessageParcel实例中包含的数据大小。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ec/v3/kay5XiHlR5ClK4Dwlx8ESw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=29918B4162EC1177074515B988B9A567F2B9407979CBC2EDD5F2969BD7AD0575)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [setSize](#setsize9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | MessageParcel实例的数据大小。以字节为单位。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：设置成功，false：设置失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let setSize = data.setSize(16);
  hilog.info(0x0000, 'testTag', 'setSize is ' + setSize);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### setCapacity(deprecated)
setCapacity(size: number): boolean
设置MessageParcel实例的存储容量。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6b/v3/_DZ_VG8pRBCTrPOtUjij9w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=3EF8E66CBA6A8302FE108D059841DAAC287937688C6F8E3720027F4B1A269B6E)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [setCapacity](#setcapacity9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | MessageParcel实例的存储容量。以字节为单位。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：设置成功，false：设置失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.setCapacity(100);
  hilog.info(0x0000, 'testTag', 'setCapacity is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getWritableBytes(deprecated)
getWritableBytes(): number
获取MessageParcel的可写字节空间。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c5/v3/lnBSJz7tRGqF3TzPBV2b7w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=9990E3BB2896D96642CE50F14C87DA19F32BB99A8333AD83D25C412F33F4EB63)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getWritableBytes](#getwritablebytes9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取到的MessageParcel的可写字节空间。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  data.writeInt(1);
  let getWritableBytes = data.getWritableBytes();
  hilog.info(0x0000, 'testTag', 'RpcServer: getWritableBytes is ' + getWritableBytes);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getReadableBytes(deprecated)
getReadableBytes(): number
获取MessageParcel的可读字节空间。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2c/v3/8IM0AVb8Tw-zKN8w0fRlFQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=9E4487F36302572310E71398052C05F934A880EDD776FD8B132AAFB9A1E85990)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getReadableBytes](#getreadablebytes9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 获取到的MessageParcel的可读字节空间。以字节为单位。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  data.writeInt(1);
  let result = data.getReadableBytes();
  hilog.info(0x0000, 'testTag', 'RpcServer: getReadableBytes is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getReadPosition(deprecated)
getReadPosition(): number
获取MessageParcel的读位置。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/21/v3/NeZW23saTmaubvwKUpud2Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=3207DACCBB7A26251C196BFBBB963CCB6B394236D420FECB7F50F7C537C9BA16)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getReadPosition](#getreadposition9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回MessageParcel实例中的当前读取位置。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let readPos = data.getReadPosition();
  hilog.info(0x0000, 'testTag', 'readPos is ' + readPos);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getWritePosition(deprecated)
getWritePosition(): number
获取MessageParcel的写位置。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/10/v3/DAfH1XEeQhSYsqE7XLntnQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=5361B2683E70551E400899615793FE9752FEB16FEB510A2CAF6636147769D2AE)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getWritePosition](#getwriteposition9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回MessageParcel实例中的当前写入位置。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  data.writeInt(10);
  let bwPos = data.getWritePosition();
  hilog.info(0x0000, 'testTag', 'bwPos is ' + bwPos);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### rewindRead(deprecated)
rewindRead(pos: number): boolean
重新偏移读取位置到指定的位置。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1c/v3/OojYaI6zQwa3hMzLPUM-Jw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=7557D59D185E19C744A0B08B7E02EBFE27175292A92BCA35A465021F0C589271)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [rewindRead](#rewindread9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| pos | number | 是 | 开始读取数据的目标位置。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：读取位置发生更改，false：读取位置未发生更改。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  data.writeInt(12);
  data.writeString("parcel");
  let number = data.readInt();
  hilog.info(0x0000, 'testTag', 'number is ' + number);
  data.rewindRead(0);
  let number2 = data.readInt();
  hilog.info(0x0000, 'testTag', 'rewindRead is ' + number2);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### rewindWrite(deprecated)
rewindWrite(pos: number): boolean
重新偏移写位置到指定的位置。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6d/v3/IRlX9_k4ShK-24NcncTOVA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=D0E94723F16FAED01F5BD6E7C4C0163270EFD32A8D4D0ECBA4F636B3AC93951E)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [rewindWrite](#rewindwrite9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| pos | number | 是 | 开始写入数据的目标位置。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入位置发生更改，false：写入位置未发生更改。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  data.writeInt(4);
  data.rewindWrite(0);
  data.writeInt(5);
  let number = data.readInt();
  hilog.info(0x0000, 'testTag', 'rewindWrite is ' + number);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeByte(deprecated)
writeByte(val: number): boolean
将字节值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a5/v3/zzSi0FpkRJeSRTl5ihX1lA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=8DE26EF55AC50BB43672C5650A82E544264B0D0DCE37906612D0A863BBBA2072)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeByte](#writebyte9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的字节值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeByte(2);
  hilog.info(0x0000, 'testTag', 'writeByte is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readByte(deprecated)
readByte(): number
从MessageParcel实例中读取字节值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f5/v3/prNWtoizSCuOMyiHi6mBpw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=4DD4E6FF3A6DF411E17D946C1B13106B8E2F7E2920927434E6E161FC3319A74E)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readByte](#readbyte9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回字节值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeByte(2);
  hilog.info(0x0000, 'testTag', 'writeByte is ' + result);
  let ret = data.readByte();
  hilog.info(0x0000, 'testTag', 'readByte is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeShort(deprecated)
writeShort(val: number): boolean
将短整数值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c7/v3/7wb8b-1pQfavh_ORxdOrSg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=9D4164CD824DE4DDBE8B21C91115615B8BA8231AD00A96DACA57AC35B38BEA88)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeShort](#writeshort9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的短整数值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeShort(8);
  hilog.info(0x0000, 'testTag', 'writeShort is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readShort(deprecated)
readShort(): number
从MessageParcel实例中读取短整数值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/52/v3/y9ZyxpugTWqM1wJIM_zsMg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F6F1B4A95B602EB2F6CB3023F18668B4E7827192FC521AF5581692305182DAB6)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readShort](#readshort9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回短整数值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeShort(8);
  hilog.info(0x0000, 'testTag', 'writeShort is ' + result);
  let ret = data.readShort();
  hilog.info(0x0000, 'testTag', 'readShort is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeInt(deprecated)
writeInt(val: number): boolean
将整数值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8/v3/cqXqLcipSKCarhz6KRW2hA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=614C06DAC07BB29CEA2550E39254687A45EC09880338933CDD34702BB23121BE)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeInt](#writeint9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的整数值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeInt(10);
  hilog.info(0x0000, 'testTag', 'writeInt is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readInt(deprecated)
readInt(): number
从MessageParcel实例中读取整数值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b3/v3/6oCpLgoHR6iJVvAah0MskQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=FADED099E8FBBE376D3564F65413C641E7F9250B63F4374C126EC7B1A33C5BEA)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readInt](#readint9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回整数值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeInt(10);
  hilog.info(0x0000, 'testTag', 'writeInt is ' + result);
  let ret = data.readInt();
  hilog.info(0x0000, 'testTag', 'readInt is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeLong(deprecated)
writeLong(val: number): boolean
将长整数值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/af/v3/Hz_omyBWRCimWCu3myIOlg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E8F80906563A800A23D2393CF5629685B3C6ED72FA74CEFA23530449120D66C4)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeLong](#writelong9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的长整数值 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeLong(10000);
  hilog.info(0x0000, 'testTag', 'writeLong is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readLong(deprecated)
readLong(): number
从MessageParcel实例中读取长整数值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/60/v3/rwm0xJkUTSCVHghTR1F3dw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E73AFBADA7AD9469AAC9623FC798E8EDC1B5EF4041B5A6FAE7471572AE886A8E)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readLong](#readlong9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回长整数值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeLong(10000);
  hilog.info(0x0000, 'testTag', 'writeLong is ' + result);
  let ret = data.readLong();
  hilog.info(0x0000, 'testTag', 'readLong is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeFloat(deprecated)
writeFloat(val: number): boolean
将双精度浮点值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e2/v3/XSVUvvbPRhCNwEbi60ljeQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=B187A7C7027184B4CEE411745EEE21CFBA457DC831F2312FAC6B9EBA43DFF803)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeFloat](#writefloat9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的双精度浮点值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeFloat(1.2);
  hilog.info(0x0000, 'testTag', 'writeFloat is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readFloat(deprecated)
readFloat(): number
从MessageParcel实例中读取双精度浮点值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/54/v3/XvXBBnc5QLeHMXjUBQ2Akg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E4504A74E46405CC6D3E37E4838A067E557F4A005FAE1BF25C915FC20B27D8A2)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readFloat](#readfloat9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回双精度浮点值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeFloat(1.2);
  hilog.info(0x0000, 'testTag', 'writeFloat is ' + result);
  let ret = data.readFloat();
  hilog.info(0x0000, 'testTag', 'readFloat is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeDouble(deprecated)
writeDouble(val: number): boolean
将双精度浮点值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/cf/v3/8uWUwFE5TtqvmdA023aZgw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=1AFBD8C367B72FB7B6DEF89FBEBBCEADB11B7A516424BD9F2B95A762E3104BF2)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeDouble](#writedouble9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的双精度浮点值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeDouble(10.2);
  hilog.info(0x0000, 'testTag', 'writeDouble is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readDouble(deprecated)
readDouble(): number
从MessageParcel实例中读取双精度浮点值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d5/v3/LrufK39mS16Z7FaGMEWROg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2C4B437A4FB26D0DF871E5964E6E2B6C8F523D1B6D8D1744BF1FF312F3613F81)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readDouble](#readdouble9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回双精度浮点值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeDouble(10.2);
  hilog.info(0x0000, 'testTag', 'writeDouble is ' + result);
  let ret = data.readDouble();
  hilog.info(0x0000, 'testTag', 'readDouble is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeBoolean(deprecated)
writeBoolean(val: boolean): boolean
将布尔值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/88/v3/bblSWnxYRm6c63iejUa7zA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=29AC4669BA2A29D07FADDA15F2CB3252F0272CCBA28C36AF7A1372EAE4AEB639)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeBoolean](#writeboolean9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | boolean | 是 | 要写入的布尔值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeBoolean(false);
  hilog.info(0x0000, 'testTag', 'writeBoolean is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readBoolean(deprecated)
readBoolean(): boolean
从MessageParcel实例中读取布尔值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7e/v3/xo4g38S1QM2zqdqRpMYrnQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A16321E1EEC2404D371BDBFC861BD94D7573AC77DE1A415430169E56C9B0CA38)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readBoolean](#readboolean9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | 返回读取到的布尔值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeBoolean(false);
  hilog.info(0x0000, 'testTag', 'writeBoolean is ' + result);
  let ret = data.readBoolean();
  hilog.info(0x0000, 'testTag', 'readBoolean is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeChar(deprecated)
writeChar(val: number): boolean
将单个字符值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b9/v3/hLbj8rr2RVSkjAWvkGHaEQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=DFAD0E57325D194D55467A1827B5DC365ED5374FEA379D6B890971EAF27904BF)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeChar](#writechar9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | number | 是 | 要写入的单个字符值。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeChar(97);
  hilog.info(0x0000, 'testTag', 'writeChar is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readChar(deprecated)
readChar(): number
从MessageParcel实例中读取单个字符值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/45/v3/Ns7xiTZvQqegfLkkPRc-Cg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=108DBB336E7DD03403D42D596BC315A107401E0EF286FE05C480CE4FBCA075DE)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readChar](#readchar9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回单个字符值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeChar(97);
  hilog.info(0x0000, 'testTag', 'writeChar is ' + result);
  let ret = data.readChar();
  hilog.info(0x0000, 'testTag', 'readChar is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeString(deprecated)
writeString(val: string): boolean
将字符串值写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b4/v3/gLbIiFkmSR-kVrI0RTESxQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=54368257D26C4854EA4E3657ECF707630E2434E3F29850B45CAEFE759F2D9DE1)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeString](#writestring9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | string | 是 | 要写入的字符串值，其长度应小于40960字节。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeString('abc');
  hilog.info(0x0000, 'testTag', 'writeString is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readString(deprecated)
readString(): string
从MessageParcel实例中读取字符串值。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/70/v3/gr3xzgq8THG_E8Vo6G2xtQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=CA7A9CE392574221984D38E3BE772A9E519B8CFF9CD4083B7FB8B14A844ABBC5)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readString](#readstring9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回字符串值。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeString('abc');
  hilog.info(0x0000, 'testTag', 'writeString is ' + result);
  let ret = data.readString();
  hilog.info(0x0000, 'testTag', 'readString is ' + ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeSequenceable(deprecated)
writeSequenceable(val: Sequenceable): boolean
将自定义序列化对象写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/84/v3/900ZUgfQS9W_MUWG-X8ztg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=0E87E145213BB7F27B02E43D0F93F9CEA6014031475150472390E4BC45DE5566)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeParcelable](#writeparcelable9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| val | [Sequenceable](#sequenceabledeprecated) | 是 | 要写入的可序列对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MySequenceable implements rpc.Sequenceable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageParcel: rpc.MessageParcel): boolean {
    messageParcel.writeInt(this.num);
    messageParcel.writeString(this.str);
    return true;
  }
  unmarshalling(messageParcel: rpc.MessageParcel): boolean {
    this.num = messageParcel.readInt();
    this.str = messageParcel.readString();
    return true;
  }
}
try {
  let sequenceable = new MySequenceable(1, "aaa");
  let data = rpc.MessageParcel.create();
  let result = data.writeSequenceable(sequenceable);
  hilog.info(0x0000, 'testTag', 'writeSequenceable is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readSequenceable(deprecated)
readSequenceable(dataIn: Sequenceable): boolean
从MessageParcel实例中读取成员变量到指定的对象（dataIn）。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3/v3/Je6Ng4RHTaGgdiHjt1_cIA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E46D0F7FD74D15235A6F9F96C02E799F943570B98BB0115AB182B651C4704A02)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readParcelable](#readparcelable9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | [Sequenceable](#sequenceabledeprecated) | 是 | 需要从MessageParcel读取成员变量的对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：反序列化成功，false：反序列化失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MySequenceable implements rpc.Sequenceable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageParcel: rpc.MessageParcel): boolean {
    messageParcel.writeInt(this.num);
    messageParcel.writeString(this.str);
    return true;
  }
  unmarshalling(messageParcel: rpc.MessageParcel): boolean {
    this.num = messageParcel.readInt();
    this.str = messageParcel.readString();
    return true;
  }
}
try {
  let sequenceable = new MySequenceable(1, "aaa");
  let data = rpc.MessageParcel.create();
  let result = data.writeSequenceable(sequenceable);
  hilog.info(0x0000, 'testTag', 'writeSequenceable is ' + result);
  let ret = new MySequenceable(0, "");
  let result2 = data.readSequenceable(ret);
  hilog.info(0x0000, 'testTag', 'readSequenceable is ' + result2);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeByteArray(deprecated)
writeByteArray(byteArray: number[]): boolean
将字节数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/19/v3/4gTe8SY-Q7WSpHUymeeFHw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=FCD2F401C5DC2D976498219381FDDCDBC5706328F2A81A18C82ED4BE14A5DAF9)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeByteArray](#writebytearray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| byteArray | number[] | 是 | 要写入的字节数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  let result = data.writeByteArray(ByteArrayVar);
  hilog.info(0x0000, 'testTag', 'writeByteArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readByteArray(deprecated)
readByteArray(dataIn: number[]): void
从MessageParcel实例中读取字节数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6c/v3/FK9cuInjSyi0KWnUo-Xs-A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=86D336B871541C67507E85191B2CB71B4F6384C202C65364D061D8D7CF3CE4FD)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readByteArray](#readbytearray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的字节数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  let result = data.writeByteArray(ByteArrayVar);
  let array: Array<number> = new Array(5);
  data.readByteArray(array);
  hilog.info(0x0000, 'testTag', 'readByteArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readByteArray(deprecated)
readByteArray(): number[]
从MessageParcel实例中读取字节数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e7/v3/eFjPawhCTSiY07JlYtzYJg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=CCE819D5C8EF6CB33338533F4626DFB1C7023505F0A74F02FC30B3236DFE6D70)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readByteArray](#readbytearray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回字节数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  let result = data.writeByteArray(ByteArrayVar);
  hilog.info(0x0000, 'testTag', 'writeByteArray is ' + result);
  let array = data.readByteArray();
  hilog.info(0x0000, 'testTag', 'readByteArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeShortArray(deprecated)
writeShortArray(shortArray: number[]): boolean
将短整数数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/87/v3/U2HFFGlUQ6uxradnC7FtRQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A2340795D7667D1C035DC1894614A3F55AC2753082F445F55706A1AED2C00A89)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeShortArray](#writeshortarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| shortArray | number[] | 是 | 要写入的短整数数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeShortArray([11, 12, 13]);
  hilog.info(0x0000, 'testTag', 'writeShortArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readShortArray(deprecated)
readShortArray(dataIn: number[]): void
从MessageParcel实例中读取短整数数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/28/v3/FdMmwt4QRwesI4paiMzcMA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=1BDCF16F755EC68F6874B47B4449CC527EEA4FEF0079523244E8FAE987A23937)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readShortArray](#readshortarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的短整数数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeShortArray([11, 12, 13]);
  hilog.info(0x0000, 'testTag', 'writeShortArray is ' + result);
  let array: Array<number> = new Array(3);
  data.readShortArray(array);
  hilog.info(0x0000, 'testTag', 'readShortArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readShortArray(deprecated)
readShortArray(): number[]
从MessageParcel实例中读取短整数数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3d/v3/CwxoliyBR767_7XD07QDIQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=521B92C3131A20BC27324546818DC964303FAA97365F2DDFAFB4C96EE53D2974)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readShortArray](#readshortarray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回短整数数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeShortArray([11, 12, 13]);
  hilog.info(0x0000, 'testTag', 'writeShortArray is ' + result);
  let array = data.readShortArray();
  hilog.info(0x0000, 'testTag', 'readShortArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeIntArray(deprecated)
writeIntArray(intArray: number[]): boolean
将整数数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f3/v3/9ay33gNCQuqW0y1zM4kaRA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A78018A3EF0C510A5158645E5557A65AFF98E4927C855D3FC71F4CA7A1C177CA)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeIntArray](#writeintarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| intArray | number[] | 是 | 要写入的整数数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeIntArray([100, 111, 112]);
  hilog.info(0x0000, 'testTag', 'writeIntArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readIntArray(deprecated)
readIntArray(dataIn: number[]): void
从MessageParcel实例中读取整数数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8f/v3/YK6rHR8HTrm_iRRJfsJ8lg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=CCE8B0EAF8F5804A987400EB4E81788E6E843D1A8D43BFA607B1B939396726A6)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readIntArray](#readintarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的整数数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeIntArray([100, 111, 112]);
  hilog.info(0x0000, 'testTag', 'writeIntArray is ' + result);
  let array: Array<number> = new Array(3);
  data.readIntArray(array);
  hilog.info(0x0000, 'testTag', 'readIntArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readIntArray(deprecated)
readIntArray(): number[]
从MessageParcel实例中读取整数数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e5/v3/cAZuwU3CThKwQ_gaxPkDBg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=834A3A854C9A36FCACC9884F009F62507478B03C79329C11714E01405FC8ED78)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readIntArray](#readintarray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回整数数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeIntArray([100, 111, 112]);
  hilog.info(0x0000, 'testTag', 'writeIntArray is ' + result);
  let array = data.readIntArray();
  hilog.info(0x0000, 'testTag', 'readIntArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeLongArray(deprecated)
writeLongArray(longArray: number[]): boolean
将长整数数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4e/v3/QsJqzIWtR021ZTlFrLtFuQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=FFF32A062E701A993E3B9ABB028722A4C8DA781AE35DB22CCDF9DC65FBE3A5B1)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeLongArray](#writelongarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| longArray | number[] | 是 | 要写入的长整数数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeLongArray([1111, 1112, 1113]);
  hilog.info(0x0000, 'testTag', 'writeLongArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readLongArray(deprecated)
readLongArray(dataIn: number[]): void
从MessageParcel实例中读取长整数数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6e/v3/bWKsZWvjSfWl2OaTpNusuA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=CB2EC2B83ABD32FB07F948823573D167580B5ED9B846339F968D28C896B661A4)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readLongArray](#readlongarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的长整数数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeLongArray([1111, 1112, 1113]);
  hilog.info(0x0000, 'testTag', 'writeLongArray is ' + result);
  let array: Array<number> = new Array(3);
  data.readLongArray(array);
  hilog.info(0x0000, 'testTag', 'readLongArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readLongArray(deprecated)
readLongArray(): number[]
从MessageParcel实例中读取长整数数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8f/v3/nbPR7gQtRWS5mHB4ABZSOg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=00A676145424E7CACA00B7A785FC3B0505FF255043EE1875BE8BDC4D96C53331)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readLongArray](#readlongarray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回长整数数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeLongArray([1111, 1112, 1113]);
  hilog.info(0x0000, 'testTag', 'writeLongArray is ' + result);
  let array = data.readLongArray();
  hilog.info(0x0000, 'testTag', 'readLongArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeFloatArray(deprecated)
writeFloatArray(floatArray: number[]): boolean
将双精度浮点数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9f/v3/dcjeMi3TSKeEVXoRQVkhxA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=62B264346430D112B7662DBC8233696C1368DB560B70CE261831F141565DE230)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeFloatArray](#writefloatarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| floatArray | number[] | 是 | 要写入的双精度浮点数组。由于系统内部对float类型的数据是按照double处理的，使用时对于数组所占的总字节数应按照double类型来计算。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeFloatArray([1.2, 1.3, 1.4]);
  hilog.info(0x0000, 'testTag', 'writeFloatArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readFloatArray(deprecated)
readFloatArray(dataIn: number[]): void
从MessageParcel实例中读取双精度浮点数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ec/v3/5gJzjkQrRdaFj2w1xDvPxA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=AEF17F36A440F4B6885FF10A57EBB11419D4A2434AE7CF7E912EC141E1D64B24)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readFloatArray](#readfloatarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的双精度浮点数组。由于系统内部对float类型的数据是按照double处理的，使用时对于数组所占的总字节数应按照double类型来计算。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeFloatArray([1.2, 1.3, 1.4]);
  hilog.info(0x0000, 'testTag', 'writeFloatArray is ' + result);
  let array: Array<number> = new Array(3);
  data.readFloatArray(array);
  hilog.info(0x0000, 'testTag', 'readFloatArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readFloatArray(deprecated)
readFloatArray(): number[]
从MessageParcel实例中读取双精度浮点数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d/v3/2li4bXeGRu2uoEFSuvosUw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=34E123A37E47F6B328630B9178FC01FF11DFD1C8E09F51604E118BFC23DBFA16)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readFloatArray](#readfloatarray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回双精度浮点数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeFloatArray([1.2, 1.3, 1.4]);
  hilog.info(0x0000, 'testTag', 'writeFloatArray is ' + result);
  let array = data.readFloatArray();
  hilog.info(0x0000, 'testTag', 'readFloatArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeDoubleArray(deprecated)
writeDoubleArray(doubleArray: number[]): boolean
将双精度浮点数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8a/v3/ST8Pc9VzSb6C8fj5JA3BEA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=FEDC686E25486596951BA75CE7FEA69DBD360B1FA14B763784770CEED397F623)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeDoubleArray](#writedoublearray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| doubleArray | number[] | 是 | 要写入的双精度浮点数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeDoubleArray([11.1, 12.2, 13.3]);
  hilog.info(0x0000, 'testTag', 'writeDoubleArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readDoubleArray(deprecated)
readDoubleArray(dataIn: number[]): void
从MessageParcel实例中读取双精度浮点数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/63/v3/RrCcrpelRe6nBwAlYW-u4A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=277742BF356C3B2D6D3225C7A62988FC01170A53F64444E4D0692A79BE1877CB)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readDoubleArray](#readdoublearray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的双精度浮点数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeDoubleArray([11.1, 12.2, 13.3]);
  hilog.info(0x0000, 'testTag', 'writeDoubleArray is ' + result);
  let array: Array<number> = new Array(3);
  data.readDoubleArray(array);
  hilog.info(0x0000, 'testTag', 'readDoubleArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readDoubleArray(deprecated)
readDoubleArray(): number[]
从MessageParcel实例中读取双精度浮点数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4f/v3/L-vk_ATvTBCBvPyq4k6myA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F908C4CBC0F545356EFC57068AEBF215361A7D93509F619EF0CF02AE3607020E)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readDoubleArray](#readdoublearray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回双精度浮点数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeDoubleArray([11.1, 12.2, 13.3]);
  hilog.info(0x0000, 'testTag', 'writeDoubleArray is ' + result);
  let array = data.readDoubleArray();
  hilog.info(0x0000, 'testTag', 'readDoubleArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeBooleanArray(deprecated)
writeBooleanArray(booleanArray: boolean[]): boolean
将布尔数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b7/v3/JuWQoB-mTFegsIOmTvG1Lw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2C16038E1CE11874B4864C918614BCE9E71274E5A9ACF8ED27B5EE6472057AE9)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeBooleanArray](#writebooleanarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| booleanArray | boolean[] | 是 | 要写入的布尔数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeBooleanArray([false, true, false]);
  hilog.info(0x0000, 'testTag', 'writeBooleanArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readBooleanArray(deprecated)
readBooleanArray(dataIn: boolean[]): void
从MessageParcel实例中读取布尔数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/bc/v3/TMENUsHiSPyW-kb2zKxSkQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E610770B769D12AAB53152A1E508C4E3D57A56165341B69A9BC5F6B919D6C217)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readBooleanArray](#readbooleanarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | boolean[] | 是 | 要读取的布尔数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeBooleanArray([false, true, false]);
  hilog.info(0x0000, 'testTag', 'writeBooleanArray is ' + result);
  let array: Array<boolean> = new Array(3);
  data.readBooleanArray(array);
  hilog.info(0x0000, 'testTag', 'readBooleanArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readBooleanArray(deprecated)
readBooleanArray(): boolean[]
从MessageParcel实例中读取布尔数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/81/v3/ctLT04nbSJeswGYxVwzh4A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=277CD1791ACC62F2B395B7602270CB2C533C1816CD22277DE078CBA64E0904DF)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readBooleanArray](#readbooleanarray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean[] | 返回布尔数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeBooleanArray([false, true, false]);
  hilog.info(0x0000, 'testTag', 'writeBooleanArray is ' + result);
  let array = data.readBooleanArray();
  hilog.info(0x0000, 'testTag', 'readBooleanArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeCharArray(deprecated)
writeCharArray(charArray: number[]): boolean
将单个字符数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ac/v3/Jv-Uz5ggTKiynPo0IKXjBA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F63A2FAB190C7C04AC9B5141CB9F1D9B742AC6EF14C8F1CA3028A2BD0881CB5F)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeCharArray](#writechararray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| charArray | number[] | 是 | 要写入的单个字符数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeCharArray([97, 98, 88]);
  hilog.info(0x0000, 'testTag', 'writeCharArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readCharArray(deprecated)
readCharArray(dataIn: number[]): void
从MessageParcel实例中读取单个字符数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/56/v3/LO05xIzTQHmHKDNBXxij4w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=EC4CC06D732E955F1BA3B05820153973FB5CA3AC43D341D5DC4C2A09FA10202F)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readCharArray](#readchararray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | number[] | 是 | 要读取的单个字符数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeCharArray([97, 98, 99]);
  hilog.info(0x0000, 'testTag', 'writeCharArray is ' + result);
  let array: Array<number> = new Array(3);
  data.readCharArray(array);
  hilog.info(0x0000, 'testTag', 'writeCharArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readCharArray(deprecated)
readCharArray(): number[]
从MessageParcel实例中读取单个字符数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4d/v3/qk-DVkyRQU27aSPaceRAfw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=32E96683DED248285EFC824B05F6A6A13760A2BA04FC3F9E403A61899ED4A1A9)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readCharArray](#readchararray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回单个字符数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeCharArray([97, 98, 99]);
  hilog.info(0x0000, 'testTag', 'writeCharArray is ' + result);
  let array = data.readCharArray();
  hilog.info(0x0000, 'testTag', 'readCharArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeStringArray(deprecated)
writeStringArray(stringArray: string[]): boolean
将字符串数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/99/v3/TH5WDToOScCTCcILPbgeHg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A1B0D3A586C4A5C2F79F8DC4B1E8B80D8D4BA253B4A1819D5C896060EB00756D)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeStringArray](#writestringarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| stringArray | string[] | 是 | 要写入的字符串数组，数组单个元素的长度应小于40960字节。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeStringArray(["abc", "def"]);
  hilog.info(0x0000, 'testTag', 'writeStringArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readStringArray(deprecated)
readStringArray(dataIn: string[]): void
从MessageParcel实例中读取字符串数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/92/v3/AqcDTPtWT-KpRzTlZpWNzQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=5FE28BC07B20C70DE1B2D45C9940462E1770FA7CF8BA5A9364FFB430F9D51462)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readStringArray](#readstringarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | string[] | 是 | 要读取的字符串数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeStringArray(["abc", "def"]);
  hilog.info(0x0000, 'testTag', 'writeStringArray is ' + result);
  let array: Array<string> = new Array(2);
  data.readStringArray(array);
  hilog.info(0x0000, 'testTag', 'readStringArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readStringArray(deprecated)
readStringArray(): string[]
从MessageParcel实例中读取字符串数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9b/v3/J7Vydl__T4K0G_93BDWcYw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=0A843621B1803223F5906A2CC8A65B1C4038521FE59A309033A676889DB2CB2D)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [readStringArray](#readstringarray9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string[] | 返回字符串数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let data = rpc.MessageParcel.create();
  let result = data.writeStringArray(["abc", "def"]);
  hilog.info(0x0000, 'testTag', 'writeStringArray is ' + result);
  let array = data.readStringArray();
  hilog.info(0x0000, 'testTag', 'readStringArray is ' + array);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeNoException(deprecated)
writeNoException(): void
向MessageParcel写入“指示未发生异常”的信息。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4c/v3/NbLa4B7kSgezz3Ji-I3DTg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E1CA9820A18D9125417271764EFC569BD11256D29C153C42BFCEC91B87F56B9C)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [writeNoException](#writenoexception9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel, option: rpc.MessageOption): boolean {
    if (code === 1) {
      hilog.info(0x0000, 'testTag', 'RpcServer: onRemoteRequest called');
      reply.writeNoException();
      return true;
    } else {
      hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
      return false;
    }
  }
}
```
#### readException(deprecated)
readException(): void
从MessageParcel中读取异常。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/31/v3/MDn1zjadSSaCTS7C_TCHTQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=AD1E8E764271BB11C8DE95A1A061CAB39A2D8B3176252FF03FA78A97FD4C831F)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readException](#readexception9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7b/v3/bthGHU7aST2EH1D31jZvUg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=C7D4D5902EC78260DAF8AC14D412CE63678F7EC575DCE16BB92EA075B5314EF1)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的sendRequest接口方法发送消息
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let data = rpc.MessageParcel.create();
  let reply = rpc.MessageParcel.create();
  data.writeNoException();
  data.writeString('hello');
  if (proxy != undefined) {
    let a = proxy.sendRequest(1, data, reply, option) as Object;
    let b = a as Promise<rpc.SendRequestResult>;
    b.then((result: rpc.SendRequestResult) => {
      if (result.errCode === 0) {
        hilog.info(0x0000, 'testTag', 'sendRequest got result');
        result.reply.readException();
        let msg = result.reply.readString();
        hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
      } else {
        hilog.error(0x0000, 'testTag', 'sendRequest failed, errCode: ' + result.errCode);
      }
    }).catch((e: Error) => {
      hilog.error(0x0000, 'testTag', 'sendRequest got exception: ' + JSON.stringify(e));
    }).finally (() => {
      hilog.info(0x0000, 'testTag', 'sendRequest ends, reclaim parcel');
      data.reclaim();
      reply.reclaim();
    });
  }
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeSequenceableArray(deprecated)
writeSequenceableArray(sequenceableArray: Sequenceable[]): boolean
将可序列化对象数组写入MessageParcel实例。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/70/v3/GT48bXPSTHG77sFET2szuw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=C40E7A7C75ACA2EC7B633C6C647CED8566CAB5C5C768D8F334B7F449E8D21B28)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [writeParcelableArray](#writeparcelablearray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| sequenceableArray | [Sequenceable](#sequenceabledeprecated)[] | 是 | 要写入的可序列化对象数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MySequenceable implements rpc.Sequenceable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageParcel: rpc.MessageParcel): boolean {
    messageParcel.writeInt(this.num);
    messageParcel.writeString(this.str);
    return true;
  }
  unmarshalling(messageParcel: rpc.MessageParcel): boolean {
    this.num = messageParcel.readInt();
    this.str = messageParcel.readString();
    return true;
  }
}
try {
  let sequenceable = new MySequenceable(1, "aaa");
  let sequenceable2 = new MySequenceable(2, "bbb");
  let sequenceable3 = new MySequenceable(3, "ccc");
  let a = [sequenceable, sequenceable2, sequenceable3];
  let data = rpc.MessageParcel.create();
  let result = data.writeSequenceableArray(a);
  hilog.info(0x0000, 'testTag', 'writeSequenceableArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readSequenceableArray(deprecated)
readSequenceableArray(sequenceableArray: Sequenceable[]): void
从MessageParcel实例中读取可序列化对象数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c4/v3/nFUjD-KRT06dXM1DcNCNxw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F40EFCE32D6D86607DC5AA2FD58F169F3D4EDF3B9ECCCEF7B189DE151CB1BB2B)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readParcelableArray](#readparcelablearray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| sequenceableArray | [Sequenceable](#sequenceabledeprecated)[] | 是 | 要读取的可序列化对象数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MySequenceable implements rpc.Sequenceable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageParcel: rpc.MessageParcel): boolean {
    messageParcel.writeInt(this.num);
    messageParcel.writeString(this.str);
    return true;
  }
  unmarshalling(messageParcel: rpc.MessageParcel): boolean {
    this.num = messageParcel.readInt();
    this.str = messageParcel.readString();
    return true;
  }
}
try {
  let sequenceable = new MySequenceable(1, "aaa");
  let sequenceable2 = new MySequenceable(2, "bbb");
  let sequenceable3 = new MySequenceable(3, "ccc");
  let a = [sequenceable, sequenceable2, sequenceable3];
  let data = rpc.MessageParcel.create();
  let result = data.writeSequenceableArray(a);
  hilog.info(0x0000, 'testTag', 'writeSequenceableArray is ' + result);
  let b = [new MySequenceable(0, ""), new MySequenceable(0, ""), new MySequenceable(0, "")];
  data.readSequenceableArray(b);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeRemoteObjectArray(deprecated)
writeRemoteObjectArray(objectArray: IRemoteObject[]): boolean
将IRemoteObject对象数组写入MessageParcel。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8f/v3/6GwTTg5HQeStu3CgLjFs8Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=3EDB6134F070AE4E4ADEA0A45100D5CBE7F55C5EA52C10D9106A2CE7E8EDFB5E)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [writeRemoteObjectArray](#writeremoteobjectarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| objectArray | [IRemoteObject](#iremoteobject)[] | 是 | 要写入MessageParcel的IRemoteObject对象数组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel,
    option: rpc.MessageOption): boolean {
    // 具体处理由业务决定
    return true;
  }
}
try {
  let a = [new TestRemoteObject("testObject1"), new TestRemoteObject("testObject2"), new TestRemoteObject("testObject3")];
  let data = rpc.MessageParcel.create();
  let result = data.writeRemoteObjectArray(a);
  hilog.info(0x0000, 'testTag', 'writeRemoteObjectArray is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readRemoteObjectArray(deprecated)
readRemoteObjectArray(objects: IRemoteObject[]): void
从MessageParcel读取IRemoteObject对象数组，并将其写入到创建的空数组中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c9/v3/8XYLCOEeSpmx206ihQxHIA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=D283638D34F66D06488A745632F9BB7AA2EF7AEDC52E274A866F398A69E0E33C)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readRemoteObjectArray](#readremoteobjectarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| objects | [IRemoteObject](#iremoteobject)[] | 是 | 从MessageParcel读取的IRemoteObject对象数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel,
    option: rpc.MessageOption): boolean {
    // 具体处理由业务决定
    return true;
  }
}
try {
  let a = [new TestRemoteObject("testObject1"), new TestRemoteObject("testObject2"),
    new TestRemoteObject("testObject3")];
  let data = rpc.MessageParcel.create();
  data.writeRemoteObjectArray(a);
  let b: Array<rpc.IRemoteObject> = new Array(3);
  data.readRemoteObjectArray(b);
  hilog.info(0x0000, 'testTag', 'readRemoteObjectArray is ' + b);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readRemoteObjectArray(deprecated)
readRemoteObjectArray(): IRemoteObject[]
从MessageParcel读取IRemoteObject对象数组。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a7/v3/PeNGATHOQpiVDqHZ5iZLSA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F1FD872B0E3CA802957203BE3121D5989187A15F2E3E743010B59D3ED7B12DEE)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readRemoteObjectArray](#readremoteobjectarray9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteObject](#iremoteobject)[] | 返回IRemoteObject对象数组。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel,
    option: rpc.MessageOption): boolean {
    // 具体处理由业务决定
    return true;
  }
}
try {
  let a = [new TestRemoteObject("testObject1"), new TestRemoteObject("testObject2"),
    new TestRemoteObject("testObject3")];
  let data = rpc.MessageParcel.create();
  let result = data.writeRemoteObjectArray(a);
  hilog.info(0x0000, 'testTag', 'readRemoteObjectArray is ' + result);
  let b = data.readRemoteObjectArray();
  hilog.info(0x0000, 'testTag', 'readRemoteObjectArray is ' + b);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### closeFileDescriptor(deprecated)
static closeFileDescriptor(fd: number): void
静态方法，关闭给定的文件描述符。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2d/v3/KMH_yaMrRrqHlvlgXrbDBQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=3DEAF5DE416E37E50EF8A17E2264A8C11D2E67674FB61A4B0DBED0B0F8471353)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [closeFileDescriptor](#closefiledescriptor9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 要关闭的文件描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  rpc.MessageParcel.closeFileDescriptor(file.fd);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### dupFileDescriptor(deprecated)
static dupFileDescriptor(fd: number) :number
静态方法，复制给定的文件描述符。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4b/v3/1NYO689uTKyyuGBinT6eRg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=AD396641F74D20E0D5273A50D6C79014B2B45066696B234241E1EEC60676EB2B)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [dupFileDescriptor](#dupfiledescriptor9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 表示已存在的文件描述符。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回新的文件描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  rpc.MessageParcel.dupFileDescriptor(file.fd);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### containFileDescriptors(deprecated)
containFileDescriptors(): boolean
检查此MessageParcel对象是否包含文件描述符。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ee/v3/KzvewIdnTLOPmN3EuVsGtg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=B1157EBD9574F19EAF8D0F3B353C0EFA42CFD32371B05C4A56569E0D0442DA94)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [containFileDescriptors](#containfiledescriptors9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：包含文件描述符，false：未包含文件描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  let writeResult = parcel.writeFileDescriptor(file.fd);
  hilog.info(0x0000, 'testTag', 'parcel writeFd result is ' + writeResult);
  let containFD = parcel.containFileDescriptors();
  hilog.info(0x0000, 'testTag', 'parcel after write fd containFd result is ' + containFD);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeFileDescriptor(deprecated)
writeFileDescriptor(fd: number): boolean
写入文件描述符到MessageParcel。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/98/v3/DPHWOtr0QWqlLHeESLZ8Ag/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=4184BAFD6578562A7C32A5330FBB95D05A29B34027901CB6A5642068D61C6573)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [writeFileDescriptor](#writefiledescriptor9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 文件描述符。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：操作成功，false：操作失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  let writeResult = parcel.writeFileDescriptor(file.fd);
  hilog.info(0x0000, 'testTag', 'parcel writeFd result is ' + writeResult);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readFileDescriptor(deprecated)
readFileDescriptor(): number
从MessageParcel中读取文件描述符。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e4/v3/pQv1t0QaTpyQqc_6Eipk1Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=4D4B1D0BBBAB0350CC5D3F08100779E988396472FD023647B98D2704933E1EFD)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readFileDescriptor](#readfiledescriptor9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回文件描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let filePath = "path/to/file";
  let file = fileIo.openSync(filePath, fileIo.OpenMode.READ_WRITE | fileIo.OpenMode.CREATE);
  parcel.writeFileDescriptor(file.fd);
  let readFD = parcel.readFileDescriptor();
  hilog.info(0x0000, 'testTag', 'parcel read fd is ' + readFD);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeAshmem(deprecated)
writeAshmem(ashmem: Ashmem): boolean
将指定的匿名共享对象写入此MessageParcel。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c8/v3/AdiSkl2NSqKzXiIki8k5LQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=D55810A2C142D6A87D1109389083FF00D947D9CB6B8579906FEC9EF420BC4A04)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [writeAshmem](#writeashmem9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| ashmem | [Ashmem](#ashmem8) | 是 | 要写入MessageParcel的匿名共享对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let ashmem = rpc.Ashmem.createAshmem("ashmem", 1024);
  let isWriteSuccess = parcel.writeAshmem(ashmem);
  hilog.info(0x0000, 'testTag', 'write ashmem to result is ' + isWriteSuccess);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readAshmem(deprecated)
readAshmem(): Ashmem
从MessageParcel读取匿名共享对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/47/v3/isabSPgdQY-GB_EcLnO0uw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=14B1E353DA300DFFEE0DDD15B959453F276991BF9AE11FDFA40D36AC14E0AA28)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readAshmem](#readashmem9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [Ashmem](#ashmem8) | 返回匿名共享对象。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let ashmem = rpc.Ashmem.createAshmem("ashmem", 1024);
  let isWriteSuccess = parcel.writeAshmem(ashmem);
  hilog.info(0x0000, 'testTag', 'write ashmem to result is ' + isWriteSuccess);
  let readAshmem = parcel.readAshmem();
  hilog.info(0x0000, 'testTag', 'read ashmem to result is ' + readAshmem);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getRawDataCapacity(deprecated)
getRawDataCapacity(): number
获取MessageParcel可以容纳的最大原始数据量。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/49/v3/1zyLWHWORMir6bwvNaHofA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=4045723EDE19823508C0BAF9F718185250BCE4185E574DB75C8851D9A01F68BE)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [getRawDataCapacity](#getrawdatacapacity9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回MessageParcel可以容纳的最大原始数据量，即128MB。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let result = parcel.getRawDataCapacity();
  hilog.info(0x0000, 'testTag', 'parcel get RawDataCapacity result is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeRawData(deprecated)
writeRawData(rawData: number[], size: number): boolean
将原始数据写入MessageParcel对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/af/v3/ggTdkxBZQmui7AS0ZQNLSA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=D64D18349AC12C2F7474A680F4F88D2B287A7D7576553677F2C2F24E4D09B5B6)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [writeRawDataBuffer](#writerawdatabuffer11) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| rawData | number[] | 是 | 要写入的原始数据，大小不能超过128MB。 |
| size | number | 是 | 发送的原始数据大小，以字节为单位。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：写入成功，false：写入失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let arr = [1, 2, 3, 4, 5];
  let isWriteSuccess = parcel.writeRawData(arr, arr.length);
  hilog.info(0x0000, 'testTag', 'parcel write raw data result is ' + isWriteSuccess);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### readRawData(deprecated)
readRawData(size: number): number[]
从MessageParcel读取原始数据。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/71/v3/DQmWvapkQ-mDqhq-wgWvBA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=747EF81DBD075EB280B55BAEF349B9A7B7555D84CEEC22B213C2D45A63E47665)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readRawDataBuffer](#readrawdatabuffer11) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | 要读取的原始数据的大小。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回原始数据（以字节为单位）。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let parcel = new rpc.MessageParcel();
  let arr = [1, 2, 3, 4, 5];
  let isWriteSuccess = parcel.writeRawData(arr, arr.length);
  hilog.info(0x0000, 'testTag', 'parcel write raw data result is ' + isWriteSuccess);
  let result = parcel.readRawData(5);
  hilog.info(0x0000, 'testTag', 'parcel read raw data result is ' + result);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### Parcelable9+
在进程间通信（IPC）期间，将类的对象写入MessageSequence并从MessageSequence中恢复它们。
**系统能力：** SystemCapability.Communication.IPC.Core
#### marshalling9+
marshalling(dataOut: MessageSequence): boolean
将此可序列对象封送到MessageSequence中。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataOut | [MessageSequence](#messagesequence9) | 是 | 可序列对象将被封送到的MessageSequence对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：封送成功，false：封送失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyParcelable implements rpc.Parcelable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageSequence: rpc.MessageSequence): boolean {
    messageSequence.writeInt(this.num);
    messageSequence.writeString(this.str);
    return true;
  }
  unmarshalling(messageSequence: rpc.MessageSequence): boolean {
    this.num = messageSequence.readInt();
    this.str = messageSequence.readString();
    hilog.info(0x0000, 'testTag', 'readInt is ' + this.num + ' readString is ' + this.str);
    return true;
  }
}
try {
  let parcelable = new MyParcelable(1, "aaa");
  let data = rpc.MessageSequence.create();
  data.writeParcelable(parcelable);
  let ret = new MyParcelable(0, "");
  data.readParcelable(ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### unmarshalling9+
unmarshalling(dataIn: MessageSequence): boolean
从MessageSequence中解封此可序列对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | [MessageSequence](#messagesequence9) | 是 | 已将可序列对象封送到其中的MessageSequence对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：反序列化成功，false：反序列化失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyParcelable implements rpc.Parcelable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageSequence: rpc.MessageSequence): boolean {
    messageSequence.writeInt(this.num);
    messageSequence.writeString(this.str);
    return true;
  }
  unmarshalling(messageSequence: rpc.MessageSequence): boolean {
    this.num = messageSequence.readInt();
    this.str = messageSequence.readString();
    hilog.info(0x0000, 'testTag', 'readInt is ' + this.num + ' readString is ' + this.str);
    return true;
  }
}
try {
  let parcelable = new MyParcelable(1, "aaa");
  let data = rpc.MessageSequence.create();
  data.writeParcelable(parcelable);
  let ret = new MyParcelable(0, "");
  data.readParcelable(ret);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### Sequenceable(deprecated)
在进程间通信（IPC）期间，将类的对象写入MessageParcel并从MessageParcel中恢复它们。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7/v3/eN9vEQ8NRrCD2KPXVtQTKg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2CEAA646D8051DE17B0822DEBEE54533C4CFC586C372FEB2561782041F9DF1B7)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [Parcelable](#parcelable9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
#### marshalling(deprecated)
marshalling(dataOut: MessageParcel): boolean
将此可序列对象封送到MessageParcel中。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/30/v3/Ggv_F1ITQUy5FjMX5lERyw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=94D0536C0EB78D229244C6A8510084CB2CDF460E6B2BFF04411B0703D52A6D3D)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [marshalling](#marshalling9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataOut | [MessageParcel](#messageparceldeprecated) | 是 | 可序列对象将被封送到的MessageParcel对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：封送成功，false：封送失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MySequenceable implements rpc.Sequenceable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageParcel: rpc.MessageParcel): boolean {
    messageParcel.writeInt(this.num);
    messageParcel.writeString(this.str);
    return true;
  }
  unmarshalling(messageParcel: rpc.MessageParcel): boolean {
    this.num = messageParcel.readInt();
    this.str = messageParcel.readString();
    return true;
  }
}
try {
  let sequenceable = new MySequenceable(1, "aaa");
  let data = rpc.MessageParcel.create();
  let result = data.writeSequenceable(sequenceable);
  hilog.info(0x0000, 'testTag', 'writeSequenceable is ' + result);
  let ret = new MySequenceable(0, "");
  let result2 = data.readSequenceable(ret);
  hilog.info(0x0000, 'testTag', 'readSequenceable is ' + result2);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### unmarshalling(deprecated)
unmarshalling(dataIn: MessageParcel): boolean
从MessageParcel中解封此可序列对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/df/v3/5R8BL8WAS825h1UTCXEMRg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=DB105BCCBD5AD55743AF766C13D36429963710445F4013968EDE82C94B8C45F1)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [unmarshalling](#unmarshalling9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| dataIn | [MessageParcel](#messageparceldeprecated) | 是 | 已将可序列对象封送到其中的MessageParcel对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：反序列化成功，false：反序列化失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MySequenceable implements rpc.Sequenceable {
  num: number = 0;
  str: string = '';
  constructor(num: number, str: string) {
    this.num = num;
    this.str = str;
  }
  marshalling(messageParcel: rpc.MessageParcel): boolean {
    messageParcel.writeInt(this.num);
    messageParcel.writeString(this.str);
    return true;
  }
  unmarshalling(messageParcel: rpc.MessageParcel): boolean {
    this.num = messageParcel.readInt();
    this.str = messageParcel.readString();
    return true;
  }
}
try {
  let sequenceable = new MySequenceable(1, "aaa");
  let data = rpc.MessageParcel.create();
  let result = data.writeSequenceable(sequenceable);
  hilog.info(0x0000, 'testTag', 'writeSequenceable is ' + result);
  let ret = new MySequenceable(0, "");
  let result2 = data.readSequenceable(ret);
  hilog.info(0x0000, 'testTag', 'readSequenceable is ' + result2);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### IRemoteBroker
远端对象的代理持有者。用于获取代理对象。
**系统能力：** SystemCapability.Communication.IPC.Core
#### asObject
asObject(): IRemoteObject
需派生类实现，获取代理或远端对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteObject](#iremoteobject) | 如果调用者是RemoteObject对象，则直接返回本身；如果调用者是[RemoteProxy](#remoteproxy)对象，则返回它的持有者[IRemoteObject](#iremoteobject)。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
class TestAbility extends rpc.RemoteObject {
  asObject() {
    return this;
  }
}
let remoteObject = new TestAbility("testObject").asObject();
```
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e5/v3/3ffu3yFXRaGrJrMDoBZH0A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=66C93A46113A6C3D97F6E3B7C70391E475DB767766F700D3793EBBFCE8A317F4)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want  = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的asObject接口方法获取代理或远端对象
```
import { rpc } from '@kit.IPCKit';
class TestProxy {
  remote: rpc.IRemoteObject;
  constructor(remote: rpc.IRemoteObject) {
    this.remote = remote;
  }
  asObject() {
    return this.remote;
  }
}
if (proxy != undefined) {
  let iRemoteObject = new TestProxy(proxy).asObject();
}
```
#### DeathRecipient
用于订阅远端对象的死亡通知。当被订阅该通知的远端对象死亡时，本端可收到消息，调用 [onRemoteDied](#onremotedied) 接口。远端对象死亡可以为远端对象所在进程死亡，远端对象所在设备关机或重启，当远端对象与本端对象属于不同设备时，也可为远端对象离开组网时。
**系统能力：** SystemCapability.Communication.IPC.Core
#### onRemoteDied
onRemoteDied(): void
在成功添加死亡通知订阅后，当远端对象死亡时，将自动调用本方法。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
```
#### RequestResult9+
发送请求的响应结果。
**系统能力：** 以下各项对应的系统能力均为SystemCapability.Communication.IPC.Core。
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| errCode | number | 否 | 否 | 错误码。 |
| code | number | 否 | 否 | 消息代码。 |
| data | [MessageSequence](#messagesequence9) | 否 | 否 | 发送给对端进程的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 否 | 否 | 对端进程返回的MessageSequence对象。 |
#### SendRequestResult(deprecated)
发送请求的响应结果。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/bd/v3/DDXjzR_hR5CXsBsh7-7xPg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=6F8877A1A7327A1D567C9A4B19279E6446D08DEEDF5E8812AB9D617C54A60EBE)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [RequestResult](#requestresult9) 替代。
**系统能力：** 以下各项对应的系统能力均为SystemCapability.Communication.IPC.Core。
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| errCode | number | 否 | 否 | 错误码。 |
| code | number | 否 | 否 | 消息代码。 |
| data | [MessageParcel](#messageparceldeprecated) | 否 | 否 | 发送给对端进程的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 否 | 否 | 对端进程返回的MessageParcel对象。 |
#### IRemoteObject
该接口可用于查询或获取接口描述符、添加或删除死亡通知、转储对象状态到特定文件、发送消息。
**系统能力：** SystemCapability.Communication.IPC.Core
#### getLocalInterface9+
getLocalInterface(descriptor: string): IRemoteBroker
查询接口描述符的字符串。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| descriptor | string | 是 | 接口描述符的字符串。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteBroker](#iremotebroker) | 返回绑定到指定接口描述符的IRemoteBroker对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The string length is greater than or equal to 40960 bytes;4.The number of bytes copied to the buffer is different from the length of the obtained string. |
#### queryLocalInterface(deprecated)
queryLocalInterface(descriptor: string): IRemoteBroker
查询接口描述符的字符串。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6/v3/Dn5dhtXBTaiZWTUiphVaBg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=80F9410044A2988FBF33E758AFE668493042F753F83C0E2291542FDC3F39F88C)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getLocalInterface](#getlocalinterface9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| descriptor | string | 是 | 接口描述符的字符串。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteBroker](#iremotebroker) | 返回绑定到指定接口描述符的IRemoteBroker对象。 |
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): boolean
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容。如果为选项设置了同步模式，则期约将在sendRequest返回时兑现，回复内容在reply报文里。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b6/v3/DbBg8QSXTd69ehIZ0APLPQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A26D44A1CB8AE7780F74FC9E9AF85FB19AC566A46AA4237ED3D90FD1A7AE8FA7)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：发送成功，false：发送失败。 |
#### sendMessageRequest9+
sendMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption): Promise<RequestResult>
以同步或异步方式向对端进程发送MessageSequence消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendMessageRequest返回时兑现，回复内容在reply报文里。使用Promise异步回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageSequence](#messagesequence9) | 是 | 保存待发送数据的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 接收应答数据的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[RequestResult](#requestresult9)> | Promise对象，Promise对象，返回一个期约，兑现值是requestResult实例。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain the passed object instance. |
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): Promise<SendRequestResult>
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendRequest返回时兑现，回复内容在reply报文里。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/be/v3/8OGtjA0rTV2EAa7dHU6aPw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A773FDE1796746886A21E11910E2B6FDAF6C1241C68DCA08403EE81217B78BB9)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[SendRequestResult](#sendrequestresultdeprecated)> | Promise对象，返回一个期约，兑现值是sendRequestResult实例。 |
#### sendMessageRequest9+
sendMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption, callback: AsyncCallback<RequestResult>): void
以同步或异步方式向对端进程发送MessageSequence消息。如果为选项设置了异步模式，则立即收到回调，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则将在sendRequest返回时收到回调，回复内容在reply报文里。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageSequence](#messagesequence9) | 是 | 保存待发送数据的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 接收应答数据的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
| callback | AsyncCallback<[RequestResult](#requestresult9)> | 是 | 回调函数。当消息发送成功时，可从RequestResult中读取服务端返回的数据。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain the passed object instance. |
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption, callback: AsyncCallback<SendRequestResult>): void
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则立即收到回调，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则将在sendRequest返回时收到回调，回复内容在reply报文里。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/90/v3/eNttJQL4Q16vR4y4IKHKaw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A742E4DF10FAC00705A4D9CB60A595FDF9274C5568FCCB8A3235D1BB5C6D4DEC)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
| callback | AsyncCallback<[SendRequestResult](#sendrequestresultdeprecated)> | 是 | 接收发送结果的回调。 |
#### registerDeathRecipient9+
registerDeathRecipient(recipient: DeathRecipient, flags: number): void
注册用于接收远程对象死亡通知的回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注册的回调。 |
| flags | number | 是 | 死亡通知标志。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The callback used to receive remote object death notifications is empty. |
| 1900005 | Operation allowed only for the proxy object. |
| 1900008 | The proxy or remote object is invalid. |
#### addDeathRecipient(deprecated)
addDeathRecipient(recipient: DeathRecipient, flags: number): boolean
注册用于接收远程对象死亡通知的回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/56/v3/JZpJ_6z5T1yfTLPZQZRzTQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=D63A60145B6B7509DA357524AB3C5A87D1F0A620A8622645BA41E07C5AEED74B)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [registerDeathRecipient](#registerdeathrecipient9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注册的回调。 |
| flags | number | 是 | 死亡通知标志。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：回调注册成功，false：回调注册失败。 |
#### unregisterDeathRecipient9+
unregisterDeathRecipient(recipient: DeathRecipient, flags: number): void
注销用于接收远程对象死亡通知的回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注销的回调。 |
| flags | number | 是 | 死亡通知标志。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The callback used to receive remote object death notifications is empty. |
| 1900005 | Operation allowed only for the proxy object. |
| 1900008 | The proxy or remote object is invalid. |
#### removeDeathRecipient(deprecated)
removeDeathRecipient(recipient: DeathRecipient, flags: number): boolean
注销用于接收远程对象死亡通知的回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/95/v3/a8904rMORquqZmaYPg9oMA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=16746223439989C9FD975DE3B361220B2594F0C115B8EE2A8FC607BCDA571FF3)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [unregisterDeathRecipient](#unregisterdeathrecipient9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注销的回调。 |
| flags | number | 是 | 死亡通知标志。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：回调注销成功，false：回调注销失败。 |
#### getDescriptor9+
getDescriptor(): string
获取对象的接口描述符，接口描述符为字符串。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回接口描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900008 | The proxy or remote object is invalid. |
#### getInterfaceDescriptor(deprecated)
getInterfaceDescriptor(): string
获取对象的接口描述符，接口描述符为字符串。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/97/v3/OTOyczXFSOezeOrmPqy5gw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=081BA70B53829F54807AD6AE57C2C83EE2EC30949A0C89AB9C0148FE485F8A18)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getDescriptor](#getdescriptor9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回接口描述符。 |
#### isObjectDead
isObjectDead(): boolean
检查当前对象是否死亡。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：对象死亡，false：对象未死亡。 |
#### RemoteProxy
实现IRemoteObject代理对象。
**系统能力：** SystemCapability.Communication.IPC.Core
#### 属性
**系统能力：** 以下各项对应的系统能力均为SystemCapability.Communication.IPC.Core。
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| PING_TRANSACTION | number | 是 | 否 | 内部指令码，用于测试IPC服务是否正常。 |
| DUMP_TRANSACTION | number | 是 | 否 | 内部指令码，获取IPC服务相关的状态信息。 |
| INTERFACE_TRANSACTION | number | 是 | 否 | 内部指令码，获取对端接口描述符。 |
| MIN_TRANSACTION_ID | number | 是 | 否 | 最小有效指令码。 |
| MAX_TRANSACTION_ID | number | 是 | 否 | 最大有效指令码。 |
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): boolean
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendRequest返回时兑现，回复内容在reply报文里。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/56/v3/iIVsp-GuR42v0d_W0vT5lA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=5D492921FB4B41089081C68DA6DD54E1AE0C17E88BF7CA6E4711133A32FE9145)
从API version 7 开始支持，API version 8 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-2) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：发送成功，false：发送失败。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c8/v3/jZirQfajRYCi3-kS83qZSQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=1559D47E0DB4F8D0B0C10562CF68BA56F4962761E34ED0B9770335333D68670B)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的sendRequest接口方法发送消息
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let data = rpc.MessageParcel.create();
  let reply = rpc.MessageParcel.create();
  data.writeInt(1);
  data.writeString("hello");
  if (proxy != undefined) {
    let ret: boolean = proxy.sendRequest(1, data, reply, option);
    if (ret) {
      hilog.info(0x0000, 'testTag', 'sendRequest got result');
      let msg = reply.readString();
      hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
    } else {
      hilog.error(0x0000, 'testTag', 'sendRequest failed');
    }
    hilog.info(0x0000, 'testTag', 'sendRequest ends, reclaim parcel');
    data.reclaim();
    reply.reclaim();
  }
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error: ' + error);
}
```
#### sendMessageRequest9+
sendMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption): Promise<RequestResult>
以同步或异步方式向对端进程发送MessageSequence消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendMessageRequest返回时兑现，回复内容在reply报文里。使用Promise异步回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageSequence](#messagesequence9) | 是 | 保存待发送数据的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 接收应答数据的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[RequestResult](#requestresult9)> | Promise对象，返回一个期约，兑现值是requestResult实例。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain the passed object instance. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/49/v3/nlrTh0kSQVG0OsB1Ybu7zg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=FE303ABBFE37EFA16A699DFD450222070939501FD4BE434824C5643500695745)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的sendMessageRequest接口方法发送消息
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let data = rpc.MessageSequence.create();
  let reply = rpc.MessageSequence.create();
  data.writeInt(1);
  data.writeString("hello");
  if (proxy != undefined) {
    proxy.sendMessageRequest(1, data, reply, option)
    .then((result: rpc.RequestResult) => {
      if (result.errCode === 0) {
        hilog.info(0x0000, 'testTag', 'sendMessageRequest got result');
        let num = result.reply.readInt();
        let msg = result.reply.readString();
        hilog.info(0x0000, 'testTag', 'reply num: ' + num);
        hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
      } else {
        hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, errCode: ' + result.errCode);
      }
    }).catch((e: Error) => {
      hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, error: ' + JSON.stringify(e));
    }).finally (() => {
      hilog.info(0x0000, 'testTag', 'sendMessageRequest ends, reclaim parcel');
      data.reclaim();
      reply.reclaim();
    });
  }
} catch (error) {
  hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, error: ' + error);
}
```
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): Promise<SendRequestResult>
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendRequest返回时兑现，回复内容在reply报文里。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9c/v3/xNDcXVqPT_OTCI1eoFUexQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=581EB2F0706378758865BA60100920775D6881B9B645C60F77FD376501E45239)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-2) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[SendRequestResult](#sendrequestresultdeprecated)> | Promise对象，返回一个期约，兑现值是sendRequestResult实例。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7e/v3/lYStp-5YRSy8o55q3f2Grw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=055BE079214DC3333A13D2E25B154B0C06BDB77E04E098FF33A43143223F3B5F)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的sendRequest接口方法发送消息
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let data = rpc.MessageParcel.create();
  let reply = rpc.MessageParcel.create();
  data.writeInt(1);
  data.writeString("hello");
  if (proxy != undefined) {
    let a = proxy.sendRequest(1, data, reply, option) as Object;
    let b = a as Promise<rpc.SendRequestResult>;
    b.then((result: rpc.SendRequestResult) => {
      if (result.errCode === 0) {
        hilog.info(0x0000, 'testTag', 'sendRequest got result');
        let num = result.reply.readInt();
        let msg = result.reply.readString();
        hilog.info(0x0000, 'testTag', 'reply num: ' + num);
        hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
      } else {
        hilog.error(0x0000, 'testTag', 'sendRequest failed, errCode: ' + result.errCode);
      }
    }).catch((e: Error) => {
      hilog.error(0x0000, 'testTag', 'sendRequest failed, error: ' + JSON.stringify(e));
    }).finally (() => {
      hilog.info(0x0000, 'testTag', 'sendRequest ends, reclaim parcel');
      data.reclaim();
      reply.reclaim();
    });
  }
} catch (error) {
  hilog.error(0x0000, 'testTag', 'sendRequest failed, error: ' + error);
}
```
#### sendMessageRequest9+
sendMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption, callback: AsyncCallback<RequestResult>): void
以同步或异步方式向对端进程发送MessageSequence消息。如果为选项设置了异步模式，则立即收到回调，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则将在sendMessageRequest返回后的某个时机执行回调，回复内容在RequestResult的reply报文里。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageSequence](#messagesequence9) | 是 | 保存待发送数据的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 接收应答数据的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
| callback | AsyncCallback<[RequestResult](#requestresult9)> | 是 | 回调函数。当消息发送成功时，可从RequestResult中读取服务端返回的数据。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain the passed object instance. |
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption, callback: AsyncCallback<SendRequestResult>): void
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则立即收到回调，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则将在sendRequest返回时收到回调，回复内容在reply报文里。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/38/v3/1LHjRi2gQKKrJZ8gntKxEA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2EBA8FC0E3A130C2C84A777DE9F7BF8243070EEF4ED1FDA8DF7CFE7AE0CAD8C0)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-3) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
| callback | AsyncCallback<[SendRequestResult](#sendrequestresultdeprecated)> | 是 | 接收发送结果的回调。 |
#### getLocalInterface9+
getLocalInterface(interface: string): IRemoteBroker
查询并获取当前接口描述符对应的本地接口对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| interface | string | 是 | 需要查询的接口描述符。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteBroker](#iremotebroker) | 默认返回Null，标识该接口是一个代理侧接口。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | check param failed |
| 1900006 | Operation allowed only for the remote object. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f2/v3/zpfXQgNtTAWF45fjr85PEQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=FA4829DAB4329F23944C0E1CC935FDD459E7569945C67EC99545742325C52AFD)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的getLocalInterface接口方法查询接口对象
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
if (proxy != undefined) {
  try {
    let broker: rpc.IRemoteBroker = proxy.getLocalInterface("testObject");
    hilog.info(0x0000, 'testTag', 'getLocalInterface is ' + broker);
  } catch (error) {
    let e: BusinessError = error as BusinessError;
    hilog.error(0x0000, 'testTag', 'rpc get local interface fail, errorCode ' + e.code);
    hilog.error(0x0000, 'testTag', 'rpc get local interface fail, errorMessage ' + e.message);
  }
}
```
#### queryLocalInterface(deprecated)
queryLocalInterface(interface: string): IRemoteBroker
查询并获取当前接口描述符对应的本地接口对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ea/v3/_JwHkYHxSCSd8IQpCrGwWw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=78FD8DE464933C9467474A2E965CC408B6E9047C053EA537148E33DBB0CCD209)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getLocalInterface](#getlocalinterface9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| interface | string | 是 | 需要查询的接口描述符。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteBroker](#iremotebroker) | 默认返回Null，标识该接口是一个代理侧接口。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3d/v3/R99OPASjQBybAnJHKT4twA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=83F66B372B72AC173568940E76FB9C45B5B7E3A7E4A8C212A15DDFA65CEA8C45)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的queryLocalInterface接口获取接口对象
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
if (proxy != undefined) {
  let broker: rpc.IRemoteBroker = proxy.queryLocalInterface("testObject");
  hilog.info(0x0000, 'testTag', 'queryLocalInterface is ' + broker);
}
```
#### registerDeathRecipient9+
registerDeathRecipient(recipient: DeathRecipient, flags: number): void
注册用于接收远程对象死亡通知的回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注册的回调。 |
| flags | number | 是 | 死亡通知标志。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The callback used to receive remote object death notifications is empty. |
| 1900008 | The proxy or remote object is invalid. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e9/v3/uj7T7QJBRBWZOQhv93LiVA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=E372A4CA2D1D062AA9C389FB4743EA0FAB0F406CA349E3B7E1AC3179C705030D)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的registerDeathRecipient接口注册死亡回调
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
if (proxy != undefined) {
  try {
    let deathRecipient = new MyDeathRecipient();
    proxy.registerDeathRecipient(deathRecipient, 0);
  } catch (error) {
    let e: BusinessError = error as BusinessError;
    hilog.error(0x0000, 'testTag', 'proxy register deathRecipient fail, errorCode ' + e.code);
    hilog.error(0x0000, 'testTag', 'proxy register deathRecipient fail, errorMessage ' + e.message);
  }
}
```
#### addDeathRecipient(deprecated)
addDeathRecipient(recipient: DeathRecipient, flags: number): boolean
注册用于接收远程对象死亡通知的回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/53/v3/4QxFIt-oS56RXpulua6zyw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=CF5765E5FD117E9A74D4D994F619165ABD0D306E6699CFB24B8841280F34EFF9)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [registerDeathRecipient](#registerdeathrecipient9-1) 类替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 收件人表示要注册的回调。 |
| flags | number | 是 | 死亡通知标志。保留参数。设置为0。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：回调注册成功，false：回调注册失败。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/40/v3/If4q0B4FRbyhR348sixo0A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=24D76A2D5EE8D6BA57930E0DE39140CED2943B2091500B8711E5249167423255)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的addDeathRecipient接口方法新增死亡回调
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
if (proxy != undefined) {
  let deathRecipient = new MyDeathRecipient();
  proxy.addDeathRecipient(deathRecipient, 0);
}
```
#### unregisterDeathRecipient9+
unregisterDeathRecipient(recipient: DeathRecipient, flags: number): void
注销用于接收远程对象死亡通知的回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注销的回调。 |
| flags | number | 是 | 死亡通知标志。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The callback used to receive remote object death notifications is empty. |
| 1900008 | The proxy or remote object is invalid. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4a/v3/rBch2e0cSrK9WIy_FBnFaw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=88FCFBA8CFC657B142FF94BA99DE7793D2A9BB4F1DD4AB1046B8A706ABF4D692)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的unregisterDeathRecipient接口方法注销死亡回调
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
if (proxy != undefined) {
  try {
    let deathRecipient = new MyDeathRecipient();
    proxy.registerDeathRecipient(deathRecipient, 0);
    proxy.unregisterDeathRecipient(deathRecipient, 0);
  } catch (error) {
    let e: BusinessError = error as BusinessError;
    hilog.error(0x0000, 'testTag', 'proxy unregister deathRecipient fail, errorCode ' + e.code);
    hilog.error(0x0000, 'testTag', 'proxy unregister deathRecipient fail, errorMessage ' + e.message);
  }
}
```
#### removeDeathRecipient(deprecated)
removeDeathRecipient(recipient: DeathRecipient, flags: number): boolean
注销用于接收远程对象死亡通知的回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/cf/v3/HLXoOGXDTqKS0F931SU5ng/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F9E07DB92FBB23EBB4389464F72CF0B5CE4DFE378D000F2E603F76DB38CEFBDC)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [unregisterDeathRecipient](#unregisterdeathrecipient9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| recipient | [DeathRecipient](#deathrecipient) | 是 | 要注销的死亡回调。 |
| flags | number | 是 | 死亡通知标志。保留参数。设置为0。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：回调注销成功，false：回调注销失败。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6f/v3/t_VlG_fqS-6XcfTxMhsB9w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=16FBC1D23AF3005BC3296F538E5CB8D52141726EC9223441E56E3AA412D423D3)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的removeDeathRecipient接口方法去注册死亡回调
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
if (proxy != undefined) {
  let deathRecipient = new MyDeathRecipient();
  proxy.addDeathRecipient(deathRecipient, 0);
  proxy.removeDeathRecipient(deathRecipient, 0);
}
```
#### getDescriptor9+
getDescriptor(): string
获取对象的接口描述符，接口描述符为字符串。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回接口描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900007 | communication failed. |
| 1900008 | The proxy or remote object is invalid. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/5a/v3/3xFtAsT_QXuCUphaB_lMTw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=34A09F0E0FB7CBAB3CE8F27C0537906B2B4D273473C5597B9E3B49D720D45E03)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的getDescriptor接口方法获取对象的接口描述符
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
if (proxy != undefined) {
  try {
    let descriptor: string = proxy.getDescriptor();
    hilog.info(0x0000, 'testTag', 'descriptor is ' + descriptor);
  } catch (error) {
    let e: BusinessError = error as BusinessError;
    hilog.error(0x0000, 'testTag', 'rpc get interface descriptor fail, errorCode ' + e.code);
    hilog.error(0x0000, 'testTag', 'rpc get interface descriptor fail, errorMessage ' + e.message);
  }
}
```
#### getInterfaceDescriptor(deprecated)
getInterfaceDescriptor(): string
查询当前代理对象接口的描述符。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8f/v3/Nch2gLRZRxO9eRsNln8Ekg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F68EFE4E04E1B707AFEE60985B2C51D38FC74ECB872DB86C83E67840C708C168)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getDescriptor](#getdescriptor9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 当前的接口描述符。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/57/v3/cXloeD9DSX692oaWfuvXhQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=81CC528036C787BBCD5B4C1CB5359648C3C739E8607E2A65AEFA09B41A682728)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的getInterfaceDescriptor接口方法查询当前代理对象接口的描述符
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
if (proxy != undefined) {
  let descriptor: string = proxy.getInterfaceDescriptor();
  hilog.info(0x0000, 'testTag', 'descriptor is ' + descriptor);
}
```
#### isObjectDead
isObjectDead(): boolean
指示对应的RemoteObject是否死亡。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：对应的对象已经死亡，false：对应的对象未死亡。 |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f3/v3/fDHqKG7tROqSBimUkGgIpw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=F75AAB67803A636BA14A16954CBE9BF84D885EE224607B23C52AC878D9C07B19)
在本文档的示例中，通过this.getUIContext().getHostContext()来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
// FA模型需要从@kit.AbilityKit导入featureAbility
// import { featureAbility } from '@kit.AbilityKit';
import { rpc } from '@kit.IPCKit';
import { Want, common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
let proxy: rpc.IRemoteObject | undefined;
let connect: common.ConnectOptions = {
  onConnect: (elementName, remoteProxy) => {
    hilog.info(0x0000, 'testTag', 'js onConnect called');
    proxy = remoteProxy;
  },
  onDisconnect: (elementName) => {
    hilog.info(0x0000, 'testTag', 'onDisconnect');
  },
  onFailed: () => {
    hilog.info(0x0000, 'testTag', 'onFailed');
  }
};
let want: Want = {
  // 获取服务端包名和ability名称
  bundleName: "com.ohos.server",
  abilityName: "com.ohos.server.EntryAbility",
};
// FA模型使用此方法连接服务
// FA.connectAbility(want,connect);
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let context: common.UIAbilityContext = this.getUIContext().getHostContext(); // UIAbilityContext
// 建立连接后返回的Id需要保存下来，在解绑服务时需要作为参数传入
let connectionId = context.connectServiceExtensionAbility(want, connect);
```
上述onConnect回调函数中的proxy对象需要等ability异步连接成功后才会被赋值，然后才可调用proxy对象的isObjectDead接口方法判断当前对象是否已经死亡
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
if (proxy != undefined) {
  let isDead: boolean = proxy.isObjectDead();
  hilog.info(0x0000, 'testTag', 'isObjectDead is ' + isDead);
}
```
#### MessageOption
公共消息选项，使用指定的标志类型，构造指定的MessageOption对象。
**系统能力：** SystemCapability.Communication.IPC.Core
#### 属性
**系统能力：** 以下各项对应的系统能力均为SystemCapability.Communication.IPC.Core。
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| TF_SYNC | number | 是 | 否 | 同步调用标识。 |
| TF_ASYNC | number | 是 | 否 | 异步调用标识。 |
| TF_ACCEPT_FDS | number | 是 | 否 | 指示sendMessageRequest9+接口可以传递文件描述符。 |
| TF_WAIT_TIME | number | 是 | 否 | RPC等待时间(单位/秒)，IPC场景下无效。默认等待为8秒（不建议修改等待时间）。 |
#### constructor9+
constructor(async?: boolean)
MessageOption构造函数。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| async | boolean | 否 | true：表示异步调用标志，false：表示同步调用标志。默认同步调用。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
class TestRemoteObject extends rpc.MessageOption {
  constructor(async: boolean) {
    super(async);
  }
}
```
#### constructor
constructor(syncFlags?: number, waitTime?: number)
MessageOption构造函数。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| syncFlags | number | 否 | 同步调用或异步调用标志，同步调用标志：0；异步调用标志：1。默认同步调用。 |
| waitTime | number | 否 | 调用rpc最长等待时间。默认TF_WAIT_TIME。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
class TestRemoteObject extends rpc.MessageOption {
  constructor(syncFlags?: number,waitTime?: number) {
    super(syncFlags,waitTime);
  }
}
```
#### isAsync9+
isAsync(): boolean
获取 [sendMessageRequest](#sendmessagerequest9-2) 调用中确定同步或是异步的标志。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：异步调用成功，false：同步调用成功。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let result = option.isAsync();
} catch (error) {
  hilog.info(0x0000, 'testTag', 'error ' + error);
}
```
#### setAsync9+
setAsync(isAsync: boolean): void
设置 [sendMessageRequest](#sendmessagerequest9-2) 调用中确定同步或是异步的标志。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| isAsync | boolean | 是 | true：表示异步调用标志，false：表示同步调用标志。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  option.setAsync(true);
} catch (error) {
  hilog.info(0x0000, 'testTag', 'error ' + error);
}
```
#### getFlags
getFlags(): number
获取同步调用或异步调用标志。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 调用成功返回同步调用或异步调用标志。同步调用标志：0，异步调用标志：1。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  hilog.info(0x0000, 'testTag', 'create object successfully');
  let flag = option.getFlags();
  hilog.info(0x0000, 'testTag', 'run getFlags success, flag is ' + flag);
  option.setFlags(rpc.MessageOption.TF_ASYNC);
  hilog.info(0x0000, 'testTag', 'run setFlags success');
  let flag2 = option.getFlags();
  hilog.info(0x0000, 'testTag', 'run getFlags success, flag2 is ' + flag2);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### setFlags
setFlags(flags: number): void
设置同步调用或异步调用标志。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| flags | number | 是 | 同步调用或异步调用标志。同步调用标志：0；异步调用标志：1 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  option.setFlags(rpc.MessageOption.TF_ASYNC);
  hilog.info(0x0000, 'testTag', 'run setFlags success');
  let flag = option.getFlags();
  hilog.info(0x0000, 'testTag', 'run getFlags success, flag is ' + flag);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getWaitTime
getWaitTime(): number
获取rpc调用的最长等待时间。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | rpc最长等待时间。默认TF_WAIT_TIME。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  let time = option.getWaitTime();
  hilog.info(0x0000, 'testTag', 'run getWaitTime success, time is ' + time);
  option.setWaitTime(16);
  let time2 = option.getWaitTime();
  hilog.info(0x0000, 'testTag', 'run getWaitTime success, time is ' + time2);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### setWaitTime
setWaitTime(waitTime: number): void
设置rpc调用最长等待时间。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| waitTime | number | 是 | rpc调用最长等待时间，上限为3000秒。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let option = new rpc.MessageOption();
  option.setWaitTime(16);
  let time = option.getWaitTime();
  hilog.info(0x0000, 'testTag', 'run getWaitTime success, time is ' + time);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### IPCSkeleton
用于获取IPC上下文信息，包括获取UID和PID、获取本端和对端设备ID、检查接口调用是否在同一设备上。
**系统能力：** SystemCapability.Communication.IPC.Core
#### getContextObject
static getContextObject(): IRemoteObject
静态方法，获取系统能力的管理者。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteObject](#iremoteobject) | 返回系统能力管理者。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let samgr = rpc.IPCSkeleton.getContextObject();
  hilog.info(0x0000, 'testTag', 'RpcServer: getContextObject result: ' + samgr);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### getCallingPid
static getCallingPid(): number
静态方法，获取调用者的PID。此方法由 [RemoteObject](#remoteobject) 对象在IPC上下文环境（ [onRemoteMessageRequest](#onremotemessagerequest9) ）中调用，不在则返回本进程的PID。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回调用者的PID。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callerPid = rpc.IPCSkeleton.getCallingPid();
      hilog.info(0x0000, 'testTag', 'RpcServer: getCallingPid result: ' + callerPid);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### getCallingUid
static getCallingUid(): number
静态方法，获取调用者的UID。此方法由 [RemoteObject](#remoteobject) 对象在IPC上下文环境（ [onRemoteMessageRequest](#onremotemessagerequest9) ）中调用，不在则返回本进程的UID。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回调用者的UID。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callerUid = rpc.IPCSkeleton.getCallingUid();
      hilog.info(0x0000, 'testTag', 'RpcServer: getCallingUid result: ' + callerUid);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### getCallingTokenId8+
static getCallingTokenId(): number
静态方法，获取调用者的TokenId，用于被调用方对调用方的身份校验。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回调用者的TokenId。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callerTokenId = rpc.IPCSkeleton.getCallingTokenId();
      hilog.info(0x0000, 'testTag', 'RpcServer: getCallingTokenId result: ' + callerTokenId);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### getCallingDeviceID
static getCallingDeviceID(): string
静态方法，获取调用者进程所在的设备ID。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回调用者进程所在的设备ID。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callerDeviceID = rpc.IPCSkeleton.getCallingDeviceID();
      hilog.info(0x0000, 'testTag', 'RpcServer: callerDeviceID is ' + callerDeviceID);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### getLocalDeviceID
static getLocalDeviceID(): string
静态方法，获取本端设备ID。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回本地设备的ID。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let localDeviceID = rpc.IPCSkeleton.getLocalDeviceID();
      hilog.info(0x0000, 'testTag', 'RpcServer: localDeviceID is ' + localDeviceID);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### isLocalCalling
static isLocalCalling(): boolean
静态方法，检查当前通信对端是否是本设备的进程。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：调用在同一台设备，false：调用未在同一台设备。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let isLocalCalling = rpc.IPCSkeleton.isLocalCalling();
      hilog.info(0x0000, 'testTag', 'RpcServer: isLocalCalling is ' + isLocalCalling);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### flushCmdBuffer9+
static flushCmdBuffer(object: IRemoteObject): void
静态方法，将所有挂起的命令从指定的RemoteProxy刷新到相应的RemoteObject。建议在任何时间执行敏感操作之前调用此方法。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| object | [IRemoteObject](#iremoteobject) | 是 | 指定的RemoteProxy。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let remoteObject = new TestRemoteObject("aaa");
  rpc.IPCSkeleton.flushCmdBuffer(remoteObject);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'proxy flushCmdBuffer fail, errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'proxy flushCmdBuffer fail, errorMessage ' + e.message);
}
```
#### flushCommands(deprecated)
static flushCommands(object: IRemoteObject): number
静态方法，将所有挂起的命令从指定的RemoteProxy刷新到相应的RemoteObject。建议在任何时间执行敏感操作之前调用此方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ae/v3/XkqRZY7eSamtvLbqvvGELA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2C6A9FEBE9DEFA117280467FC791BF0F668510725D48821DE5D11AADBC3A0E83)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [flushCmdBuffer](#flushcmdbuffer9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| object | [IRemoteObject](#iremoteobject) | 是 | 指定的RemoteProxy。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 如果操作成功，返回0；如果输入对象为空或RemoteObject，或者操作失败，返回错误代码。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let remoteObject = new TestRemoteObject("aaa");
  let ret = rpc.IPCSkeleton.flushCommands(remoteObject);
  hilog.info(0x0000, 'testTag', 'RpcServer: flushCommands result: ' + ret);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'proxy flushCmdBuffer fail, errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'proxy flushCmdBuffer fail, errorMessage ' + e.message);
}
```
#### resetCallingIdentity
static resetCallingIdentity(): string
静态方法，将远程用户的UID和PID替换为本地用户的UID和PID。它可以用于身份验证等场景。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回包含远程用户的UID和PID的字符串。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callingIdentity = rpc.IPCSkeleton.resetCallingIdentity();
      hilog.info(0x0000, 'testTag', 'RpcServer: callingIdentity is ' + callingIdentity);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### restoreCallingIdentity9+
static restoreCallingIdentity(identity: string): void
静态方法，将UID和PID恢复为远程用户的UID和PID。它通常在使用resetCallingIdentity后调用，需要resetCallingIdentity返回的远程用户的UID和PID。该接口仅支持在IPC上下文（ [onRemoteMessageRequest](#onremotemessagerequest9) ）中使用，否则直接返回。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| identity | string | 是 | 标识表示包含远程用户UID和PID的字符串，其长度应小于40960字节。由resetCallingIdentity返回。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The string length is greater than or equal to 40960 bytes;4.The number of bytes copied to the buffer is different from the length of the obtained string. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callingIdentity = rpc.IPCSkeleton.resetCallingIdentity();
      hilog.info(0x0000, 'testTag', 'RpcServer: callingIdentity is ' + callingIdentity);
      rpc.IPCSkeleton.restoreCallingIdentity(callingIdentity);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### setCallingIdentity(deprecated)
static setCallingIdentity(identity: string): boolean
静态方法，将UID和PID恢复为远程用户的UID和PID。它通常在使用resetCallingIdentity后调用，需要resetCallingIdentity返回的远程用户的UID和PID。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/27/v3/1oxUdxN6Q8mOpn2QpU-Ncg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=CB31C94A90B10DDDA58D1A6CD9CBC8713243F565864DCE3338BB7358929DEC54)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [restoreCallingIdentity](#restorecallingidentity9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| identity | string | 是 | 标识表示包含远程用户UID和PID的字符串。由resetCallingIdentity返回。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：设置成功，false：设置失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class Stub extends rpc.RemoteObject {
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    try {
      let callingIdentity = rpc.IPCSkeleton.resetCallingIdentity();
      hilog.info(0x0000, 'testTag', 'RpcServer: callingIdentity is ' + callingIdentity);
      let ret = rpc.IPCSkeleton.setCallingIdentity(callingIdentity);
      hilog.info(0x0000, 'testTag', 'RpcServer: setCallingIdentity is ' + ret);
    } catch (error) {
      hilog.error(0x0000, 'testTag', 'error ' + error);
    }
    return true;
  }
}
```
#### RemoteObject
实现远程对象。服务提供者必须继承此类。
**系统能力：** SystemCapability.Communication.IPC.Core
#### constructor
constructor(descriptor: string)
RemoteObject构造函数。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| descriptor | string | 是 | 接口描述符，其长度应小于40960字节。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
}
```
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): boolean
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendRequest返回时兑现，回复内容在reply报文里。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9a/v3/j7OR6wwiQhyyt0_1GKcM3w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=0AD0DA98B01BAAD316B6ED48B54C7A67E42A70EB4AA122CAF9577B2E49D33287)
从API version 7 开始支持，API version 8 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-4) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：发送成功，false：发送失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class testRemoteObject extends rpc.RemoteObject {
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel,
    option: rpc.MessageOption): boolean {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  let option = new rpc.MessageOption();
  let data = rpc.MessageParcel.create();
  let reply = rpc.MessageParcel.create();
  data.writeInt(1);
  data.writeString("hello");
  let ret: boolean = testRemoteObject.sendRequest(1, data, reply, option);
  if (ret) {
    hilog.info(0x0000, 'testTag', 'sendRequest got result');
    let msg = reply.readString();
    hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
  } else {
    hilog.error(0x0000, 'testTag', 'sendRequest failed');
  }
  hilog.info(0x0000, 'testTag', 'sendRequest ends, reclaim parcel');
  data.reclaim();
  reply.reclaim();
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### sendMessageRequest9+
sendMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption): Promise<RequestResult>
以同步或异步方式向对端进程发送MessageSequence消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendMessageRequest返回时兑现，回复内容在reply报文里。使用Promise异步回调。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageSequence](#messagesequence9) | 是 | 保存待发送数据的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 接收应答数据的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[RequestResult](#requestresult9)> | Promise对象，返回一个期约，兑现值是RequestResult实例。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain the passed object instance. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  let option = new rpc.MessageOption();
  let data = rpc.MessageSequence.create();
  let reply = rpc.MessageSequence.create();
  data.writeInt(1);
  data.writeString("hello");
  testRemoteObject.sendMessageRequest(1, data, reply, option)
    .then((result: rpc.RequestResult) => {
      if (result.errCode === 0) {
        hilog.info(0x0000, 'testTag', 'sendMessageRequest got result');
        let num = result.reply.readInt();
        let msg = result.reply.readString();
        hilog.info(0x0000, 'testTag', 'reply num: ' + num);
        hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
      } else {
        hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, errCode: ' + result.errCode);
      }
    }).catch((e: Error) => {
      hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, error: ' + JSON.stringify(e));
    }).finally (() => {
      hilog.info(0x0000, 'testTag', 'sendMessageRequest ends, reclaim parcel');
      data.reclaim();
      reply.reclaim();
    });
} catch (error) {
  hilog.error(0x0000, 'testTag', 'sendMessageRequest failed, error: ' + error);
}
```
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): Promise<SendRequestResult>
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则期约立即兑现，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则期约将在sendRequest返回时兑现，回复内容在reply报文里。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/28/v3/MN8gC1W3SPCRXBLmvBL6vw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=8F6182F520779C71BA0852C06A204C871F89B44338ECCC99758F58C87C3057B6)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-4) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[SendRequestResult](#sendrequestresultdeprecated)> | Promise对象，返回一个期约，兑现值是sendRequestResult实例。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel, option: rpc.MessageOption): boolean {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  let option = new rpc.MessageOption();
  let data = rpc.MessageParcel.create();
  let reply = rpc.MessageParcel.create();
  data.writeInt(1);
  data.writeString("hello");
  let a = testRemoteObject.sendRequest(1, data, reply, option) as Object;
  let b = a as Promise<rpc.SendRequestResult>;
  b.then((result: rpc.SendRequestResult) => {
    if (result.errCode === 0) {
      hilog.info(0x0000, 'testTag', 'sendRequest got result');
      let num = result.reply.readInt();
      let msg = result.reply.readString();
      hilog.info(0x0000, 'testTag', 'reply num: ' + num);
      hilog.info(0x0000, 'testTag', 'reply msg: ' + msg);
    } else {
      hilog.error(0x0000, 'testTag', 'sendRequest failed, errCode: ' + result.errCode);
    }
  }).catch((e: Error) => {
    hilog.error(0x0000, 'testTag', 'sendRequest failed, error: ' + JSON.stringify(e));
  }).finally (() => {
    hilog.info(0x0000, 'testTag', 'sendRequest ends, reclaim parcel');
    data.reclaim();
    reply.reclaim();
  });
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error: ' + error);
}
```
#### sendMessageRequest9+
sendMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption, callback: AsyncCallback<RequestResult>): void
以同步或异步方式向对端进程发送MessageSequence消息。如果为选项设置了异步模式，则立即收到回调，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则将在sendMessageRequest返回时收到回调，回复内容在reply报文里。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageSequence](#messagesequence9) | 是 | 保存待发送数据的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 接收应答数据的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
| callback | AsyncCallback<[RequestResult](#requestresult9)> | 是 | 回调函数。当消息发送成功时，可从RequestResult中读取服务端返回的数据。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain the passed object instance. |
#### sendRequest(deprecated)
sendRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption, callback: AsyncCallback<SendRequestResult>): void
以同步或异步方式向对端进程发送MessageParcel消息。如果为选项设置了异步模式，则立即收到回调，reply报文里没有内容，具体回复需要在业务侧的回调中获取。如果为选项设置了同步模式，则将在sendRequest返回时收到回调，回复内容在reply报文里。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/79/v3/RJoZEK9qSHOXe26PMnk60w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=0DF1EA07C283E52F1AC7B54B80873438EA0D8E9273331EF35480C7D99B59701C)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [sendMessageRequest](#sendmessagerequest9-5) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 本次请求调用的消息码[1-16777215]，由通信双方确定。如果接口由IDL工具生成，则消息代码由IDL自动生成。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 保存待发送数据的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 接收应答数据的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 本次请求的同异步模式，默认同步调用。 |
| callback | AsyncCallback<[SendRequestResult](#sendrequestresultdeprecated)> | 是 | 接收发送结果的回调。 |
#### onRemoteMessageRequest9+
onRemoteMessageRequest(code: number, data: MessageSequence, reply: MessageSequence, options: MessageOption): boolean | Promise<boolean>
sendMessageRequest请求的响应处理函数，服务端在该函数里同步或异步地处理请求，回复结果。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/15/v3/Odel81wMS_mOjlVzQfu_0g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=0AFAAE78F4BF8E59EEA28ED929C5CB27DC0AD34D45D3D4E55FF0764627655DA4)
开发者应优先选择重载onRemoteMessageRequest方法，其中可以自由实现同步和异步的消息处理。
开发者同时重载onRemoteRequest和onRemoteMessageRequest方法时，仅onRemoteMessageRequest方法生效。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 对端发送的服务请求码。 |
| data | [MessageSequence](#messagesequence9) | 是 | 携带客户端调用参数的MessageSequence对象。 |
| reply | [MessageSequence](#messagesequence9) | 是 | 写入结果的MessageSequence对象。 |
| options | [MessageOption](#messageoption) | 是 | 指示操作是同步还是异步。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | Promise<boolean> | - 若在onRemoteMessageRequest中同步处理请求，则返回一个布尔值。返回true表示操作成功，返回false表示操作失败。- 若在onRemoteMessageRequest中异步处理请求，则返回一个Promise对象。返回true表示操作成功，返回false表示操作失败。 |
**重载onRemoteMessageRequest方法同步处理请求示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean {
    if (code === 1) {
      hilog.info(0x0000, 'testTag', 'RpcServer: sync onRemoteMessageRequest is called');
      return true;
    } else {
      hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
      return false;
    }
  }
}
```
**重载onRemoteMessageRequest方法异步处理请求示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  async onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): Promise<boolean> {
    if (code === 1) {
      hilog.info(0x0000, 'testTag', 'RpcServer: async onRemoteMessageRequest is called');
    } else {
      hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
      return false;
    }
    await new Promise((resolve: (data: rpc.RequestResult) => void) => {
      setTimeout(resolve, 100);
    })
    return true;
  }
}
```
**同时重载onRemoteMessageRequest和onRemoteRequest方法同步处理请求示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel, option: rpc.MessageOption): boolean {
     if (code === 1) {
        hilog.info(0x0000, 'testTag', 'RpcServer: sync onRemoteMessageRequest is called');
        return true;
     } else {
        hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
        return false;
     }
  }
    // 同时调用仅会执行onRemoteMessageRequest
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    if (code === 1) {
      hilog.info(0x0000, 'testTag', 'RpcServer: async onRemoteMessageRequest is called');
    } else {
      hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
      return false;
    }
    return true;
  }
}
```
#### onRemoteRequest(deprecated)
onRemoteRequest(code: number, data: MessageParcel, reply: MessageParcel, options: MessageOption): boolean
sendRequest请求的响应处理函数，服务端在该函数里处理请求，回复结果。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/91/v3/IQt5Zf06QC2SpKeZenkpRw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=66D99CFB6E1F19FE8537390ED8431AA20CEA0C43E8DBF1C7C3655FD414CD65DC)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [onRemoteMessageRequest](#onremotemessagerequest9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| code | number | 是 | 对端发送的服务请求码。 |
| data | [MessageParcel](#messageparceldeprecated) | 是 | 携带客户端调用参数的MessageParcel对象。 |
| reply | [MessageParcel](#messageparceldeprecated) | 是 | 写入结果的MessageParcel对象。 |
| options | [MessageOption](#messageoption) | 是 | 指示操作是同步还是异步。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：操作成功，false：操作失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteRequest(code: number, data: rpc.MessageParcel, reply: rpc.MessageParcel, option: rpc.MessageOption): boolean {
    if (code === 1) {
      hilog.info(0x0000, 'testTag', 'RpcServer: onRemoteRequest called');
      return true;
    } else {
      hilog.error(0x0000, 'testTag', 'RpcServer: unknown code: ' + code);
      return false;
    }
  }
}
```
#### getCallingUid
getCallingUid(): number
获取通信对端的进程Uid。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回通信对端的进程Uid。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  hilog.info(0x0000, 'testTag', 'RpcServer: getCallingUid: ' + testRemoteObject.getCallingUid());
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error: ' + error);
}
```
#### getCallingPid
getCallingPid(): number
获取通信对端的进程Pid。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回通信对端的进程Pid。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  hilog.info(0x0000, 'testTag', 'RpcServer: getCallingPid: ' + testRemoteObject.getCallingPid());
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error: ' + error);
}
```
#### getLocalInterface9+
getLocalInterface(descriptor: string): IRemoteBroker
查询接口描述符的字符串。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| descriptor | string | 是 | 接口描述符的字符串，其长度应小于40960字节。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteBroker](#iremotebroker) | 返回绑定到指定接口描述符的IRemoteBroker对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The string length is greater than or equal to 40960 bytes;4.The number of bytes copied to the buffer is different from the length of the obtained string. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  testRemoteObject.getLocalInterface("testObject");
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### queryLocalInterface(deprecated)
queryLocalInterface(descriptor: string): IRemoteBroker
查询并获取当前接口描述符对应的远端对象是否已经存在。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/82/v3/o_RG-oKAQP236Gb13l3x0w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=7A984503B9EACC95409A8FE890A36AC03DDAEDC7978E69542E3E8CD741816711)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getLocalInterface](#getlocalinterface9-2) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| descriptor | string | 是 | 需要查询的接口描述符。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [IRemoteBroker](#iremotebroker) | 如果接口描述符对应的远端对象存在，则返回该远端对象，否则返回Null。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  testRemoteObject.queryLocalInterface("testObject");
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error: ' + error);
}
```
#### getDescriptor9+
getDescriptor(): string
获取对象的接口描述符。接口描述符为字符串。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回接口描述符。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900008 | The proxy or remote object is invalid. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testObject = new TestRemoteObject("ipcTest");
  let descriptor = testObject.getDescriptor();
  hilog.info(0x0000, 'testTag', 'RpcServer: descriptor is ' + descriptor);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### getInterfaceDescriptor(deprecated)
getInterfaceDescriptor(): string
查询接口描述符。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3d/v3/gkq2vcjxTfSZvQAwBelrwA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=6C554BF78C07CC3C1843104484798D61916BC5318677564CB07806D95736812A)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [getDescriptor](#getdescriptor9-2) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| string | 返回接口描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
  }
  onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence,
    option: rpc.MessageOption): boolean | Promise<boolean> {
    // 根据业务实际逻辑，进行相应处理
    return true;
  }
}
try {
  let testRemoteObject = new TestRemoteObject("testObject");
  let descriptor = testRemoteObject.getInterfaceDescriptor();
  hilog.info(0x0000, 'testTag', 'RpcServer: descriptor is: ' + descriptor);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### modifyLocalInterface9+
modifyLocalInterface(localInterface: IRemoteBroker, descriptor: string): void
此接口用于把接口描述符和IRemoteBroker对象绑定。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| localInterface | [IRemoteBroker](#iremotebroker) | 是 | 将与描述符绑定的IRemoteBroker对象。 |
| descriptor | string | 是 | 用于与IRemoteBroker对象绑定的描述符，其长度应小于40960字节。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The string length is greater than or equal to 40960 bytes;4.The number of bytes copied to the buffer is different from the length of the obtained string. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
    try {
      this.modifyLocalInterface(this, descriptor);
    } catch (error) {
      let e: BusinessError = error as BusinessError;
      hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
      hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
    }
  }
  registerDeathRecipient(recipient: MyDeathRecipient, flags: number) {
    // 方法逻辑需开发者根据业务需要实现
  }
  unregisterDeathRecipient(recipient: MyDeathRecipient, flags: number) {
    // 方法逻辑需开发者根据业务需要实现
  }
}
let testRemoteObject = new TestRemoteObject("testObject");
```
#### attachLocalInterface(deprecated)
attachLocalInterface(localInterface: IRemoteBroker, descriptor: string): void
此接口用于把接口描述符和IRemoteBroker对象绑定。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/25/v3/OrRioeM9ToGGBC7hx0QC5g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=4D2B83D64C2D44AA69CE5CD8E9A70ADC962222B9DA50D0C86CF88C847B850D0D)
从API version 7 开始支持，API version 9 开始废弃，建议使用 [modifyLocalInterface](#modifylocalinterface9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| localInterface | [IRemoteBroker](#iremotebroker) | 是 | 将与描述符绑定的IRemoteBroker对象。 |
| descriptor | string | 是 | 用于与IRemoteBroker对象绑定的描述符。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
class MyDeathRecipient implements rpc.DeathRecipient {
  onRemoteDied() {
    hilog.info(0x0000, 'testTag', 'server died');
  }
}
class TestRemoteObject extends rpc.RemoteObject {
  constructor(descriptor: string) {
    super(descriptor);
    this.attachLocalInterface(this, descriptor);
  }
  addDeathRecipient(recipient: MyDeathRecipient, flags: number): boolean {
    // 方法逻辑需开发者根据业务需要实现
    return true;
  }
  removeDeathRecipient(recipient: MyDeathRecipient, flags: number): boolean {
    // 方法逻辑需开发者根据业务需要实现
    return true;
  }
}
let testRemoteObject = new TestRemoteObject("testObject");
```
#### Ashmem8+
提供与匿名共享内存对象相关的方法，包括创建、关闭、映射和取消映射Ashmem、从Ashmem读取数据和写入数据、获取Ashmem大小、设置Ashmem保护。
共享内存只适用与本设备内跨进程通信。
**系统能力：** SystemCapability.Communication.IPC.Core
#### 属性
**系统能力：** 以下各项对应的系统能力均为SystemCapability.Communication.IPC.Core。
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| PROT_EXEC | number | 是 | 否 | 映射内存保护类型，代表映射的内存可执行。 |
| PROT_NONE | number | 是 | 否 | 映射内存保护类型，代表映射的内存不可访问。 |
| PROT_READ | number | 是 | 否 | 映射内存保护类型，代表映射的内存可读。 |
| PROT_WRITE | number | 是 | 否 | 映射内存保护类型，代表映射的内存可写。 |
#### create9+
static create(name: string, size: number): Ashmem
静态方法，根据指定的名称和大小创建Ashmem对象。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| name | string | 是 | Ashmem名称，用于查询Ashmem信息，其长度不能为0。 |
| size | number | 是 | Ashmem的大小，其大小应大于0，以字节为单位。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [Ashmem](#ashmem8) | 返回创建的Ashmem对象；如果创建失败，返回null。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The Ashmem name passed is empty;4.The Ashmem size passed is less than or equal to 0. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  hilog.info(0x0000, 'testTag', 'create ashmem: ' + ashmem);
  let size = ashmem.getAshmemSize();
  hilog.info(0x0000, 'testTag',  'size is ' + size);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### createAshmem(deprecated)
static createAshmem(name: string, size: number): Ashmem
静态方法，根据指定的名称和大小创建Ashmem对象。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/5f/v3/e7uur-e_R8OzgGfIptgZ4A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A601C86E5C052253A518A33F54F5EDAF5A2A5F624901D1F5ECA873F96188C2B1)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [create](#create9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| name | string | 是 | 名称，用于查询Ashmem信息。 |
| size | number | 是 | Ashmem的大小，以字节为单位。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [Ashmem](#ashmem8) | 返回创建的Ashmem对象；如果创建失败，返回null。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.createAshmem("ashmem", 1024*1024);
  hilog.info(0x0000, 'testTag', 'create ashmem: ' + ashmem);
  let size = ashmem.getAshmemSize();
  hilog.info(0x0000, 'testTag',  'size is ' + size);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### create9+
static create(ashmem: Ashmem): Ashmem
静态方法，通过复制现有Ashmem对象的文件描述符(fd)来创建Ashmem对象。两个Ashmem对象指向同一个共享内存区域。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| ashmem | [Ashmem](#ashmem8) | 是 | 已存在的Ashmem对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [Ashmem](#ashmem8) | 返回创建的Ashmem对象。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The passed parameter is not an Ashmem object;3.The ashmem instance for obtaining packaging is empty. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let ashmem2 = rpc.Ashmem.create(ashmem);
  let size = ashmem2.getAshmemSize();
  hilog.info(0x0000, 'testTag', 'size is ' + size);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### createAshmemFromExisting(deprecated)
static createAshmemFromExisting(ashmem: Ashmem): Ashmem
静态方法，通过复制现有Ashmem对象的文件描述符(fd)来创建Ashmem对象。两个Ashmem对象指向同一个共享内存区域。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e5/v3/N3tvaYMfSFimdMMQAYnpbQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=68CE0C8AE1A367208B4F5FAEB5A7AC9B1CA3E60646BAA3F8C1736FE6D17ABB92)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [create](#create9-1) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| ashmem | [Ashmem](#ashmem8) | 是 | 已存在的Ashmem对象。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [Ashmem](#ashmem8) | 返回创建的Ashmem对象。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let ashmem2 = rpc.Ashmem.createAshmemFromExisting(ashmem);
  let size = ashmem2.getAshmemSize();
  hilog.info(0x0000, 'testTag', 'size is ' + size);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### closeAshmem8+
closeAshmem(): void
关闭这个Ashmem。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1d/v3/OTdfXTAGQ4icG08ENjjpRQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=657DD4D3551C4DE80C46DD74AF1DD1C42F02A0183A0B350905FDD53B3A7739A1)
关闭Ashmem对象前需要先解除地址映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.closeAshmem();
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### unmapAshmem8+
unmapAshmem(): void
删除该Ashmem对象的地址映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.unmapAshmem();
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### getAshmemSize8+
getAshmemSize(): number
获取Ashmem对象的内存大小。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 返回Ashmem对象的内存大小。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let size = ashmem.getAshmemSize();
  hilog.info(0x0000, 'testTag', ' size is ' + size);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### mapTypedAshmem9+
mapTypedAshmem(mapType: number): void
在此进程的虚拟地址空间上创建共享文件映射，映射区域大小由此Ashmem对象指定。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| mapType | number | 是 | 指定映射的内存区域的保护等级。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The passed mapType exceeds the maximum protection level. |
| 1900001 | Failed to call mmap. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapTypedAshmem(rpc.Ashmem.PROT_READ | rpc.Ashmem.PROT_WRITE);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### mapAshmem(deprecated)
mapAshmem(mapType: number): boolean
在此进程的虚拟地址空间上创建共享文件映射，映射区域大小由此Ashmem对象指定。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1c/v3/gL1nZKCFTYKNTjnilHZyoA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=A1FE12FB85C41BB148AA53BD3DBA490CBB5A26E1166234F1E6A1AE4CC28F302A)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [mapTypedAshmem](#maptypedashmem9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| mapType | number | 是 | 指定映射的内存区域的保护等级。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：映射成功，false：映射失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let mapReadAndWrite = ashmem.mapAshmem(rpc.Ashmem.PROT_READ | rpc.Ashmem.PROT_WRITE);
  hilog.info(0x0000, 'testTag', 'map ashmem result is ' + mapReadAndWrite);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### mapReadWriteAshmem9+
mapReadWriteAshmem(): void
在此进程虚拟地址空间上创建可读写的共享文件映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900001 | Failed to call mmap. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapReadWriteAshmem();
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### mapReadAndWriteAshmem(deprecated)
mapReadAndWriteAshmem(): boolean
在此进程虚拟地址空间上创建可读写的共享文件映射。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f8/v3/P35imjuHQGqnzknS4BVwng/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=419B15EF7D5DCB56D261668046DC343A61635C8F12DD9C4F9739C3C23A7AA027)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [mapReadWriteAshmem](#mapreadwriteashmem9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：映射成功，false：映射失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let mapResult = ashmem.mapReadAndWriteAshmem();
  hilog.info(0x0000, 'testTag', 'map ashmem result is ' + mapResult);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### mapReadonlyAshmem9+
mapReadonlyAshmem(): void
在此进程虚拟地址空间上创建只读的共享文件映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 1900001 | Failed to call mmap. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapReadonlyAshmem();
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### mapReadOnlyAshmem(deprecated)
mapReadOnlyAshmem(): boolean
在此进程虚拟地址空间上创建只读的共享文件映射。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/80/v3/KfiSEIvCRveCrhndCwIrHg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=09A1587BEAEDE6D39DECB0837CF659946959B4A77A354FF1F157A152ACB02664)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [mapReadonlyAshmem](#mapreadonlyashmem9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：映射成功，false：映射失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let mapResult = ashmem.mapReadOnlyAshmem();
  hilog.info(0x0000, 'testTag', 'Ashmem mapReadOnlyAshmem result is ' + mapResult);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### setProtectionType9+
setProtectionType(protectionType: number): void
设置映射内存区域的保护等级。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| protectionType | number | 是 | 要设置的保护类型。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900002 | Failed to call ioctl. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.setProtectionType(rpc.Ashmem.PROT_READ);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'Rpc set protection type fail, errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'Rpc set protection type fail, errorMessage ' + e.message);
}
```
#### setProtection(deprecated)
setProtection(protectionType: number): boolean
设置映射内存区域的保护等级。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8d/v3/RmE3zlD9SlCOeZfB1hxeTw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=EE09BA34F1B6F34D06A76B30E40BB9820C4FCB739FB836D30EC22B783ACE4C25)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [setProtectionType](#setprotectiontype9) 替代。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| protectionType | number | 是 | 要设置的保护类型。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：设置成功，false：设置失败。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let result = ashmem.setProtection(rpc.Ashmem.PROT_READ);
  hilog.info(0x0000, 'testTag', 'Ashmem setProtection result is ' + result);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'error ' + error);
}
```
#### writeDataToAshmem11+
writeDataToAshmem(buf: ArrayBuffer, size: number, offset: number): void
将数据写入此Ashmem对象关联的共享文件。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/57/v3/CyjvedUUS7azMyP7uZhL4Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=580A20FE93243EFA70C8B2650748B565C715576B957BCF2963824736029D4ADC)
对Ashmem对象进行写操作时，需要先调用 [mapReadWriteAshmem](#mapreadwriteashmem9) 进行映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| buf | ArrayBuffer | 是 | 写入Ashmem对象的数据。 |
| size | number | 是 | 要写入的数据大小。 |
| offset | number | 是 | 要写入的数据在此Ashmem对象关联的内存区间的起始位置。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.Failed to obtain arrayBuffer information. |
| 1900003 | Failed to write data to the shared memory. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let buffer = new ArrayBuffer(1024);
  let int32View = new Int32Array(buffer);
  for (let i = 0; i < int32View.length; i++) {
    int32View[i] = i * 2 + 1;
  }
  let size = buffer.byteLength;
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapReadWriteAshmem();
  ashmem.writeDataToAshmem(buffer, size, 0);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### writeAshmem(deprecated)
writeAshmem(buf: number[], size: number, offset: number): void
将数据写入此Ashmem对象关联的共享文件。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7f/v3/LjkUwgfEQXi_7YvF5Cmm6A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=DBF3C6366DC6B337E0B5C277EDD917D247DB9FBC7D6622892B95B0D60547773F)
从API version 9 开始支持，API version 11 开始废弃，建议使用 [writeDataToAshmem](#writedatatoashmem11) 替代。
对Ashmem对象进行写操作时，需要先调用 [mapReadWriteAshmem](#mapreadwriteashmem9) 进行映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| buf | number[] | 是 | 写入Ashmem对象的数据。 |
| size | number | 是 | 要写入的数据大小。 |
| offset | number | 是 | 要写入的数据在此Ashmem对象关联的内存区间的起始位置。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match;3.The element does not exist in the array. |
| 1900003 | Failed to write data to the shared memory. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapReadWriteAshmem();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  ashmem.writeAshmem(ByteArrayVar, 5, 0);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'Rpc write to ashmem fail, errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'Rpc write to ashmem fail, errorMessage ' + e.message);
}
```
#### writeToAshmem(deprecated)
writeToAshmem(buf: number[], size: number, offset: number): boolean
将数据写入此Ashmem对象关联的共享文件。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ff/v3/1Q1N6VxHQveqWEgbZ4A2Zg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=563FA50DB18F1192BB9907AF603E41474CDCB48792FF115E9C4EB628056DC689)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [writeDataToAshmem](#writedatatoashmem11) 替代。
对Ashmem对象进行写操作时，需要先调用 [mapReadWriteAshmem](#mapreadwriteashmem9) 进行映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| buf | number[] | 是 | 写入Ashmem对象的数据。 |
| size | number | 是 | 要写入的数据大小。 |
| offset | number | 是 | 要写入的数据在此Ashmem对象关联的内存区间的起始位置。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | true：如果数据写入成功，false：在其他情况下，如数据写入越界或未获得写入权限。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let mapResult = ashmem.mapReadAndWriteAshmem();
  hilog.info(0x0000, 'testTag', 'RpcTest map ashmem result is ' + mapResult);
  let ByteArrayVar = [1, 2, 3, 4, 5];
  let writeResult = ashmem.writeToAshmem(ByteArrayVar, 5, 0);
  hilog.info(0x0000, 'testTag', 'write to Ashmem result is ' + writeResult);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```
#### readDataFromAshmem11+
readDataFromAshmem(size: number, offset: number): ArrayBuffer
从此Ashmem对象关联的共享文件中读取数据。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e0/v3/pqGBKEpDTgWwtumKBBX27A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=2FD5A2C14B0023BEBE4DE1B85C3A83DC833462D49850F7EC2C0643C0DF2F5CAF)
对Ashmem对象进行写操作时，需要先调用 [mapReadWriteAshmem](#mapreadwriteashmem9) 进行映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | 要读取的数据的大小。 |
| offset | number | 是 | 要读取的数据在此Ashmem对象关联的内存区间的起始位置。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| ArrayBuffer | 返回读取的数据。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900004 | Failed to read data from the shared memory. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let buffer = new ArrayBuffer(1024);
  let int32View = new Int32Array(buffer);
  for (let i = 0; i < int32View.length; i++) {
    int32View[i] = i * 2 + 1;
  }
  let size = buffer.byteLength;
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapReadWriteAshmem();
  ashmem.writeDataToAshmem(buffer, size, 0);
  let readResult = ashmem.readDataFromAshmem(size, 0);
  let readInt32View = new Int32Array(readResult);
  hilog.info(0x0000, 'testTag', 'read from Ashmem result is ' + readInt32View);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readAshmem(deprecated)
readAshmem(size: number, offset: number): number[]
从此Ashmem对象关联的共享文件中读取数据。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7d/v3/USS492EwTFCGs18WdUpBdA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=DC98C9C099132A64A26356CEA246042807912895652C8EEBFFDEC2DC62D86003)
从API version 9 开始支持，API version 11 开始废弃，建议使用 [readDataFromAshmem](#readdatafromashmem11) 替代。
对Ashmem对象进行写操作时，需要先调用 [mapReadWriteAshmem](#mapreadwriteashmem9) 进行映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | 要读取的数据的大小。 |
| offset | number | 是 | 要读取的数据在此Ashmem对象关联的内存区间的起始位置。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回读取的数据。 |
**错误码：**
以下错误码的详细介绍请参见 [ohos.rpc错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-rpc)
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes:1.The number of parameters is incorrect;2.The parameter type does not match. |
| 1900004 | Failed to read data from the shared memory. |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  ashmem.mapReadWriteAshmem();
  let ByteArrayVar = [1, 2, 3, 4, 5];
  ashmem.writeAshmem(ByteArrayVar, 5, 0);
  let readResult = ashmem.readAshmem(5, 0);
  hilog.info(0x0000, 'testTag', 'read from Ashmem result is ' + readResult);
} catch (error) {
  let e: BusinessError = error as BusinessError;
  hilog.error(0x0000, 'testTag', 'errorCode ' + e.code);
  hilog.error(0x0000, 'testTag', 'errorMessage ' + e.message);
}
```
#### readFromAshmem(deprecated)
readFromAshmem(size: number, offset: number): number[]
从此Ashmem对象关联的共享文件中读取数据。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f8/v3/lnBQgWLWQlavbn0ypA1h2Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093151Z&HW-CC-Expire=86400&HW-CC-Sign=6AB0332C0DF857E8E7E9DBED3ECF7516E461DABFE728A9DAF8177500BAC7F4E9)
从API version 8 开始支持，API version 9 开始废弃，建议使用 [readDataFromAshmem](#readdatafromashmem11) 替代。
对Ashmem对象进行写操作时，需要先调用 [mapReadWriteAshmem](#mapreadwriteashmem9) 进行映射。
**系统能力：** SystemCapability.Communication.IPC.Core
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| size | number | 是 | 要读取的数据的大小。 |
| offset | number | 是 | 要读取的数据在此Ashmem对象关联的内存区间的起始位置。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number[] | 返回读取的数据。 |
**示例：**
```
import { rpc } from '@kit.IPCKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
try {
  let ashmem = rpc.Ashmem.create("ashmem", 1024*1024);
  let mapResult = ashmem.mapReadAndWriteAshmem();
  hilog.info(0x0000, 'testTag', 'RpcTest map ashmem result is ' + mapResult);
  let ByteArrayVar = [1, 2, 3, 4, 5];
  let writeResult = ashmem.writeToAshmem(ByteArrayVar, 5, 0);
  hilog.info(0x0000, 'testTag', 'write to Ashmem result is ' + writeResult);
  let readResult = ashmem.readFromAshmem(5, 0);
  hilog.info(0x0000, 'testTag', 'read to Ashmem result is ' + readResult);
} catch (error) {
  hilog.error(0x0000, 'testTag', 'error is ' + error);
}
```