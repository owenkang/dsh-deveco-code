# @ohos.telephony.observer (observer)
---
# @ohos.telephony.observer (observer)
本模块提供订阅管理功能，可以订阅/取消订阅的事件包括：网络状态变化、信号状态变化、通话状态变化、蜂窝数据链路连接状态、蜂窝数据业务的上下行数据流状态、SIM状态变化。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/34/v3/pgKM6gGZQ0aQXMRXes7FaQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=5DA71C2B73F5113FE2E1C730177162E578D49069FD6557108F5543D9494AFDD9)
本模块首批接口从API version 6开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
#### 导入模块
```
import { observer } from '@kit.TelephonyKit';
```
#### NetworkState
type NetworkState = radio.NetworkState
网络注册状态。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [radio.NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio) | 网络注册状态。 |
#### SignalInformation
type SignalInformation = radio.SignalInformation
网络信号强度信息对象。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [radio.SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio) | 网络信号强度信息对象。 |
#### DataConnectState
type DataConnectState = data.DataConnectState
描述蜂窝数据链路连接状态。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [data.DataConnectState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data) | 描述蜂窝数据链路连接状态。 |
#### RatType
type RatType = radio.RadioTechnology
无线接入技术。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [radio.RadioTechnology](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio) | 无线接入技术。 |
#### DataFlowType
type DataFlowType = data.DataFlowType
描述蜂窝数据流类型。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [data.DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data) | 描述蜂窝数据流类型。 |
#### CallState
type CallState = call.CallState
通话状态码。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [call.CallState](js-apis-call.md) | 通话状态码（去电过程仅通知CALL_STATE_OFFHOOK状态）。 |
#### CardType
type CardType = sim.CardType
卡类型。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [sim.CardType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-sim) | 卡类型。 |
#### SimState
type SimState = sim.SimState
SIM卡状态。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [sim.SimState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-sim) | SIM卡状态。 |
#### TelCallState21+
type TelCallState = call.TelCallState
通话状态码。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 类型 | 说明 |
| --- | --- |
| [call.TelCallState](js-apis-call.md) | 通话状态码（去电过程通知去电号码状态TEL_CALL_STATE_OFFHOOK和去电接通状态TEL_CALL_STATE_CONNECTED）。 |
#### observer.on('networkStateChange')
on(type: 'networkStateChange', callback: Callback<NetworkState>): void
订阅网络状态变化事件，使用callback方式作为异步方法。
**需要权限** ：ohos.permission.GET_NETWORK_INFO
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 网络状态变化事件，参数固定为'networkStateChange'。 |
| callback | Callback<[NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)> | 是 | 以callback形式异步返回结果。参考radio的[NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
observer.on('networkStateChange', (data: observer.NetworkState) => {
    console.info("on networkStateChange, data:" + JSON.stringify(data));
});
```
#### observer.on('networkStateChange')
on(type: 'networkStateChange', options: ObserverOptions, callback: Callback<NetworkState>): void
订阅指定卡槽位的网络状态变化事件，使用callback方式作为异步方法。
**需要权限** ：ohos.permission.GET_NETWORK_INFO
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 网络状态变化事件，参数固定为'networkStateChange'。 |
| options | [ObserverOptions](#observeroptions11) | 是 | 电话相关事件订阅参数可选项。 |
| callback | Callback<[NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)> | 是 | 以callback形式异步返回结果，参考radio的[NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('networkStateChange', options, (data: observer.NetworkState) => {
    console.info("on networkStateChange, data:" + JSON.stringify(data));
});
```
#### observer.off('networkStateChange')
off(type: 'networkStateChange', callback?: Callback<NetworkState>): void
取消订阅网络状态变化事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/37/v3/3rvwTyXVTFS88UDRtp-uCQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=DF0429F4684864D90822E64759F79AC93BC31258140D650F26117EBEB0E80AF1)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 网络状态变化事件，参数固定为'networkStateChange'。 |
| callback | Callback<[NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)> | 否 | 以callback形式异步返回结果，参考radio的[NetworkState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let callback: (data: observer.NetworkState) => void = (data: observer.NetworkState) => {
    console.info("on networkStateChange, data:" + JSON.stringify(data));
}
observer.on('networkStateChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('networkStateChange', callback);
observer.off('networkStateChange');
```
#### observer.on('signalInfoChange')
on(type: 'signalInfoChange', callback: Callback<Array<SignalInformation>>): void
订阅信号状态变化事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 信号状态变化事件，参数固定为'signalInfoChange'。 |
| callback | Callback<Array<[SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)>> | 是 | 以callback形式异步返回结果，参考radio的[SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
import { radio } from '@kit.TelephonyKit';
observer.on('signalInfoChange', (data: Array<radio.SignalInformation>) => {
    console.info("on signalInfoChange, data:" + JSON.stringify(data));
});
```
#### observer.on('signalInfoChange')
on(type: 'signalInfoChange', options: ObserverOptions, callback: Callback<Array<SignalInformation>>): void
订阅指定卡槽位的信号状态变化事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 信号状态变化事件，参数固定为'signalInfoChange'。 |
| options | [ObserverOptions](#observeroptions11) | 是 | 电话相关事件订阅参数可选项。 |
| callback | Callback<Array<[SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)>> | 是 | 以callback形式异步返回结果，参考radio的[SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
import { radio } from '@kit.TelephonyKit';
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('signalInfoChange', options, (data: Array<radio.SignalInformation>) => {
    console.info("on signalInfoChange, data:" + JSON.stringify(data));
});
```
#### observer.off('signalInfoChange')
off(type: 'signalInfoChange', callback?: Callback<Array<SignalInformation>>): void
取消订阅信号状态变化事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9d/v3/T6HNYxnJTaGMr36aDz1MxA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=5DECE62DB4CE737143A9E2D6D95BEF39E70F610BDF5FF5152098A61CBF9A3F8A)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 信号状态变化事件，参数固定为'signalInfoChange'。 |
| callback | Callback<Array<[SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)>> | 否 | 以callback形式异步返回结果，参考radio的[SignalInformation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
import { radio } from '@kit.TelephonyKit';
let callback: (data: Array<radio.SignalInformation>) => void = (data: Array<radio.SignalInformation>) => {
    console.info("on signalInfoChange, data:" + JSON.stringify(data));
}
observer.on('signalInfoChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('signalInfoChange', callback);
observer.off('signalInfoChange');
```
#### observer.on('callStateChange')
on(type: 'callStateChange', callback: Callback<CallStateInfo>): void
订阅通话状态变化事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 通话状态变化事件，参数固定为'callStateChange'。 |
| callback | Callback<[CallStateInfo](#callstateinfo11)> | 是 | 以callback形式异步返回结果。应用可获取到CallStateInfo。其中，三方应用仅能获取state通话状态。number受系统权限管控，仅面向系统应用开放。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
observer.on('callStateChange', (data: observer.CallStateInfo) => {
    console.info("on callStateChange, data:" + JSON.stringify(data));
});
```
#### observer.on('callStateChange')
on(type: 'callStateChange', options: ObserverOptions, callback: Callback<CallStateInfo>): void
订阅通话状态变化事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 通话状态变化事件，参数固定为'callStateChange'。 |
| options | [ObserverOptions](#observeroptions11) | 是 | 电话相关事件订阅参数可选项。 |
| callback | Callback<[CallStateInfo](#callstateinfo11)> | 是 | 以callback形式异步返回结果。应用可获取到CallStateInfo。其中，三方应用仅能获取state通话状态。number受系统权限管控，仅面向系统应用开放。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('callStateChange', options, (data: observer.CallStateInfo) => {
    console.info("on callStateChange, data:" + JSON.stringify(data));
});
```
#### observer.off('callStateChange')
off(type: 'callStateChange', callback?: Callback<CallStateInfo>): void
取消订阅通话状态变化事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3e/v3/CQ7C7sPHRc6zrQ15Sq28Sg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=1C61A3E0C5084D87607253B233BD39D8A746F3CF580BC14AA08D136779858966)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 通话状态变化事件，参数固定为'callStateChange'。 |
| callback | Callback<[CallStateInfo](#callstateinfo11)> | 否 | 以callback形式异步返回结果，参考call的[CallState](js-apis-call.md)。number：电话号码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let callback: (data: observer.CallStateInfo) => void = (data: observer.CallStateInfo) => {
    console.info("on callStateChange, data:" + JSON.stringify(data));
}
observer.on('callStateChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('callStateChange', callback);
observer.off('callStateChange');
```
#### observer.on('callStateChangeEx')21+
on(type: 'callStateChangeEx', callback: Callback<TelCallState>, options?: ObserverOptions): void
订阅通话状态变化拓展事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 通话状态变化事件，参数固定为'callStateChangeEx'。 |
| callback | Callback<[TelCallState](js-apis-call.md)> | 是 | 以callback形式异步返回结果。应用可获取到TelCallState。 |
| options | [ObserverOptions](#observeroptions11) | 否 | 电话相关事件订阅参数可选项。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 8800001 | Invalid parameter value. |
| 8800002 | Service connection failed. |
| 8800003 | System internal error. |
| 8800999 | Unknown error. |
**示例：**
```
import { call } from '@kit.TelephonyKit';
let callback: (data: call.TelCallState) => void = (data: call.TelCallState) => {
    console.info("on callStateChangeEx, data:" + JSON.stringify(data));
}
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('callStateChangeEx', callback, options);
observer.on('callStateChangeEx', callback);
```
#### observer.off('callStateChangeEx')21+
off(type: 'callStateChangeEx', callback?: Callback<TelCallState>): void
取消订阅通话状态变化拓展事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/49/v3/FnglnqwGTiCLuVRLGiSY_g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=CF1D004CCBEE98ACFCBDACC8DFAEC1B674218A562DFE8221474D8260F02D2E0F)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 通话状态变化事件，参数固定为'callStateChange'。 |
| callback | Callback<[TelCallState](js-apis-call.md)> | 否 | 以callback形式异步返回结果，参考call的[TelCallState](js-apis-call.md)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 8800001 | Invalid parameter value. |
| 8800002 | Service connection failed. |
| 8800003 | System internal error. |
| 8800999 | Unknown error. |
**示例：**
```
import { call } from '@kit.TelephonyKit';
let callback: (data: call.TelCallState) => void = (data: call.TelCallState) => {
    console.info("on callStateChangeEx, data:" + JSON.stringify(data));
}
observer.on('callStateChangeEx', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('callStateChangeEx', callback);
observer.off('callStateChangeEx');
```
#### observer.on('cellularDataConnectionStateChange')7+
on(type: 'cellularDataConnectionStateChange', callback: Callback<DataConnectionStateInfo>): void
订阅蜂窝数据链路连接状态，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 蜂窝数据链路连接状态事件，参数固定为'cellularDataConnectionStateChange'。 |
| callback | Callback<[DataConnectionStateInfo](#dataconnectionstateinfo11)> | 是 | 以callback形式异步返回结果，参考data的[DataConnectState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)，radio的[RadioTechnology](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
observer.on('cellularDataConnectionStateChange', (data: observer.DataConnectionStateInfo) => {
    console.info("on cellularDataConnectionStateChange, data:" + JSON.stringify(data));
});
```
#### observer.on('cellularDataConnectionStateChange')7+
on(type: 'cellularDataConnectionStateChange', options: ObserverOptions, callback: Callback<DataConnectionStateInfo>): void
订阅指定卡槽位的蜂窝数据链路连接状态，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 蜂窝数据链路连接状态事件，参数固定为'cellularDataConnectionStateChange'。 |
| options | [ObserverOptions](#observeroptions11) | 是 | 电话相关事件订阅参数可选项。 |
| callback | Callback<[DataConnectionStateInfo](#dataconnectionstateinfo11)> | 是 | 以callback形式异步返回结果，参考data的[DataConnectState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)，radio的[RadioTechnology](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('cellularDataConnectionStateChange', options, (data: observer.DataConnectionStateInfo) => {
    console.info("on cellularDataConnectionStateChange, data:" + JSON.stringify(data));
});
```
#### observer.off('cellularDataConnectionStateChange')7+
off(type: 'cellularDataConnectionStateChange', callback?: Callback<DataConnectionStateInfo>): void
移除订阅蜂窝数据链路连接状态，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d1/v3/8QK9If0gQJSyUWRRmQup1g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=6A2A071F8444303F89CA25FCE7177FC5762C5D016F9F597B712406CB625FB2C0)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 蜂窝数据链路连接状态事件，参数固定为'cellularDataConnectionStateChange'。 |
| callback | Callback<[DataConnectionStateInfo](#dataconnectionstateinfo11)> | 否 | 以callback形式异步返回结果，参考data的[DataConnectState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)，radio的[RadioTechnology](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-radio)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let callback: (data: observer.DataConnectionStateInfo) => void = (data: observer.DataConnectionStateInfo) => {
    console.info("on cellularDataConnectionStateChange, data:" + JSON.stringify(data));
}
observer.on('cellularDataConnectionStateChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('cellularDataConnectionStateChange', callback);
observer.off('cellularDataConnectionStateChange');
```
#### observer.on('cellularDataFlowChange')7+
on(type: 'cellularDataFlowChange', callback: Callback<DataFlowType>): void
订阅蜂窝数据业务的上下行数据流状态，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 蜂窝数据业务的上下行数据流状态事件，参数固定为'cellularDataFlowChange'。 |
| callback | Callback<[DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)> | 是 | 以callback形式异步返回结果，参考data的[DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
import { data } from '@kit.TelephonyKit';
observer.on('cellularDataFlowChange', (data: data.DataFlowType) => {
    console.info("on cellularDataFlowChange, data:" + JSON.stringify(data));
});
```
#### observer.on('cellularDataFlowChange')7+
on(type: 'cellularDataFlowChange', options: ObserverOptions, callback: Callback<DataFlowType>): void
订阅指定卡槽位的蜂窝数据业务的上下行数据流状态，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 蜂窝数据业务的上下行数据流状态事件，参数固定为'cellularDataFlowChange'。 |
| options | [ObserverOptions](#observeroptions11) | 是 | 电话相关事件订阅参数可选项。 |
| callback | Callback<[DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)> | 是 | 以callback形式异步返回结果，参考data的[DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
import { data } from '@kit.TelephonyKit';
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('cellularDataFlowChange', options, (data: data.DataFlowType) => {
    console.info("on cellularDataFlowChange, data:" + JSON.stringify(data));
});
```
#### observer.off('cellularDataFlowChange')7+
off(type: 'cellularDataFlowChange', callback?: Callback<DataFlowType>): void
移除订阅蜂窝数据业务的上下行数据流状态，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/69/v3/SIbR2bbqSequpcZiBFuMaQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=BA0326EF452DA670C4E1818A68719FEFC979C7C3EB0A5ABDBF130401BE070793)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 蜂窝数据业务的上下行数据流状态事件，参数固定为'cellularDataFlowChange'。 |
| callback | Callback<[DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)> | 否 | 以callback形式异步返回结果，参考data的[DataFlowType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data)。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
import { data } from '@kit.TelephonyKit';
let callback: (data: data.DataFlowType) => void = (data: data.DataFlowType) => {
    console.info("on cellularDataFlowChange, data:" + JSON.stringify(data));
}
observer.on('cellularDataFlowChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('cellularDataFlowChange', callback);
observer.off('cellularDataFlowChange');
```
#### observer.on('simStateChange')7+
on(type: 'simStateChange', callback: Callback<SimStateData>): void
订阅sim状态更改事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/71/v3/B_KiwIDQRJ-EvgUgV_2swQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=4BD091A317B79041CB2B3F88A7258565978FFAB9366E38EE2E7AC41868610E8A)
此接口不包含sim卡的激活状态，具体请参见 [sim.isSimActive](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-sim) 接口。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | sim状态更改事件，参数固定为'simStateChange'。 |
| callback | Callback<[SimStateData](#simstatedata7)> | 是 | 以callback形式异步返回结果。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
observer.on('simStateChange', (data: observer.SimStateData) => {
    console.info("on simStateChange, data:" + JSON.stringify(data));
});
```
#### observer.on('simStateChange')7+
on(type: 'simStateChange', options: ObserverOptions, callback: Callback<SimStateData>): void
订阅指定卡槽位的sim状态更改事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | sim状态更改事件，参数固定为'simStateChange'。 |
| options | [ObserverOptions](#observeroptions11) | 是 | 电话相关事件订阅参数可选项。 |
| callback | Callback<[SimStateData](#simstatedata7)> | 是 | 以callback形式异步返回结果。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let options: observer.ObserverOptions = {
    slotId: 0
}
observer.on('simStateChange', options, (data: observer.SimStateData) => {
    console.info("on simStateChange, data:" + JSON.stringify(data));
});
```
#### observer.off('simStateChange')7+
off(type: 'simStateChange', callback?: Callback<SimStateData>): void
移除订阅sim状态更改事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/06/v3/W92v4QUoSFCEAbQI8tIwfw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=FCC426DA9F77160A2CC4C2AE301627E1C02F39B41F3EFF4301611B1FB2CE0674)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | sim状态更改事件，参数固定为'simStateChange'。 |
| callback | Callback<[SimStateData](#simstatedata7)> | 否 | 以callback形式异步返回结果。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let callback: (data: observer.SimStateData) => void = (data: observer.SimStateData) => {
    console.info("on simStateChange, data:" + JSON.stringify(data));
}
observer.on('simStateChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('simStateChange', callback);
observer.off('simStateChange');
```
#### observer.on('iccAccountInfoChange')10+
on(type: 'iccAccountInfoChange', callback: Callback<void>): void
订阅卡帐户变化事件，使用callback方式作为异步方法。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 卡帐户变化事件，参数固定为'iccAccountInfoChange'。 |
| callback | Callback<void> | 是 | 以callback形式异步返回结果。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
observer.on('iccAccountInfoChange', () => {
    console.info("on iccAccountInfoChange success");
});
```
#### observer.off('iccAccountInfoChange')10+
off(type: 'iccAccountInfoChange', callback?: Callback<void>): void
移除订阅卡帐户变化事件，使用callback方式作为异步方法。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e9/v3/oPIh77O0SrGN2Z09KfO4Fw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093104Z&HW-CC-Expire=86400&HW-CC-Sign=62FAF4B2A091139814470503BE46803FD82B060A333599732FA614B419180276)
可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
**系统能力** ：SystemCapability.Telephony.StateRegistry
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| type | string | 是 | 卡帐户变化事件，参数固定为'iccAccountInfoChange'。 |
| callback | Callback<void> | 否 | 以callback形式异步返回结果。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [电话子系统错误码](errorcode-telephony.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified. 2. Incorrect parameter types. |
| 8300001 | Invalid parameter value. |
| 8300002 | Service connection failed. |
| 8300003 | System internal error. |
| 8300999 | Unknown error. |
**示例：**
```
let callback: () => void = () => {
    console.info("on iccAccountInfoChange success");
}
observer.on('iccAccountInfoChange', callback);
// 可以指定传入on中的callback取消一个订阅，也可以不指定callback清空所有订阅。
observer.off('iccAccountInfoChange', callback);
observer.off('iccAccountInfoChange');
```
#### LockReason8+
SIM卡锁类型。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 名称 | 值 | 说明 |
| --- | --- | --- |
| SIM_NONE | 0 | 无锁。 |
| SIM_PIN | 1 | PIN锁。 |
| SIM_PUK | 2 | PUK锁。 |
| SIM_PN_PIN | 3 | 网络PIN锁。 |
| SIM_PN_PUK | 4 | 网络PUK锁。 |
| SIM_PU_PIN | 5 | 子网PIN锁。 |
| SIM_PU_PUK | 6 | 子网PUK锁。 |
| SIM_PP_PIN | 7 | 服务提供商PIN锁。 |
| SIM_PP_PUK | 8 | 服务提供商PUK锁。 |
| SIM_PC_PIN | 9 | 组织PIN锁。 |
| SIM_PC_PUK | 10 | 组织PUK锁。 |
| SIM_SIM_PIN | 11 | SIM PIN锁。 |
| SIM_SIM_PUK | 12 | SIM PUK锁。 |
#### SimStateData7+
SIM卡类型和状态。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| type | [CardType](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-sim) | 否 | 否 | SIM卡类型。 |
| state | [SimState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-sim) | 否 | 否 | SIM卡状态。 |
| reason8+ | [LockReason](#lockreason8) | 否 | 否 | SIM卡锁类型。 |
#### CallStateInfo11+
通话状态相关信息。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| state | [CallState](js-apis-call.md) | 否 | 否 | 通话类型。 |
| number | string | 否 | 否 | 电话号码。 |
#### DataConnectionStateInfo11+
数据连接状态相关信息。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| state | [DataConnectState](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-telephony-data) | 否 | 否 | 数据连接状态。 |
| network | [RatType](#rattype) | 否 | 否 | 网络类型。 |
#### ObserverOptions11+
电话相关事件订阅参数可选项。
**系统能力** ：SystemCapability.Telephony.StateRegistry
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| slotId | number | 否 | 否 | 卡槽ID。- 0：卡槽1。- 1：卡槽2。 |