# 来电场景
---
# 来电场景
> **说明**：
> 本文档为去电场景技能的关联参考，去电场景中静音与解除静音、挂断通话的开发方式与来电场景相同。
#### 场景介绍
应用接收到来自网络的音/视频通话，称为来电场景。
#### 约束与限制
来电场景支持Phone、Tablet设备，并从6.0.0(20)版本开始支持Wearable设备，6.1.1(24)版本开始支持PC/2in1设备。
#### 接口说明
来电场景的接口，由 [voipCall](./voipcall-api-reference.md) 提供。更多接口信息详见 [接口文档](./voipcall-api-reference.md) 。
| 接口名 | 描述 |
| --- | --- |
| on(type: 'voipCallUiEvent', callback: Callback<VoipCallUiEventInfo>): void | 订阅voipCallUiEvent事件。 |
| off(type: 'voipCallUiEvent', callback?: Callback<VoipCallUiEventInfo>): void | 取消订阅voipCallUiEvent事件。 |
| reportIncomingCall(voipCallAttribute: VoipCallAttribute): Promise<ErrorReason> | 上报来电。 |
| reportCallAudioEventChange(callId: string, callAudioEvent: CallAudioEvent): Promise<void> | 上报音频事件。 |
| reportCallStateChange(callId: string, callState: VoipCallState): Promise<void> | 上报通话状态改变。 |
| reportCallStateChange(callId: string, callState: VoipCallState, callType: VoipCallType): Promise<void> | 上报通话状态改变，并指定通话类型。 |
#### 开发步骤（去电场景复用部分）
##### 静音与解除静音
在通话过程中，用户可以根据需要，可以静音或解除静音。
以静音为例，用户在横幅上点击静音，Call Service Kit会给应用回调 [VOIP_CALL_EVENT_MUTED](./voipcall-api-reference.md) 事件。
应用在完成静音后，应向Call Service Kit上报 [AUDIO_EVENT_MUTED](./voipcall-api-reference.md) 音频状态。
示例代码如下：
```typescript
voipCall.on('voipCallUiEvent', callback => {
  if (callback?.voipCallUiEvent == voipCall.VoipCallUiEvent.VOIP_CALL_EVENT_MUTED) {
    // 向Call Service Kit上报静音
    voipCall.reportCallAudioEventChange(callback.callId, voipCall.CallAudioEvent.AUDIO_EVENT_MUTED);
  } else if (callback?.voipCallUiEvent == voipCall.VoipCallUiEvent.VOIP_CALL_EVENT_UNMUTED) {
    // 向Call Service Kit上报解除静音
    voipCall.reportCallAudioEventChange(callback.callId, voipCall.CallAudioEvent.AUDIO_EVENT_UNMUTED);
  }
});
```
##### 用户点击挂断
用户在横幅点击挂断，Call Service Kit会给应用回调 [VOIP_CALL_EVENT_HANGUP](./voipcall-api-reference.md) 事件。
应用收到该事件后，应在应用内完成挂断，然后，向Call Service Kit上报 [VOIP_CALL_STATE_DISCONNECTED](./voipcall-api-reference.md) 状态，系统会取消横幅通知。
示例代码如下：
```typescript
voipCall.on('voipCallUiEvent', callback => {
  if (callback?.voipCallUiEvent == voipCall.VoipCallUiEvent.VOIP_CALL_EVENT_HANGUP) {
    // ...应用内完成挂断
    // 向Call Service Kit上报通话状态
    voipCall.reportCallStateChange(callback.callId, voipCall.VoipCallState.VOIP_CALL_STATE_DISCONNECTED);
  }
});
```
