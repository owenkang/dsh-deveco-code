# 音频会话管理开发指南

## 概述

对于涉及多个音频流并发的场景，系统已预设了默认的音频焦点策略，该策略将对所有音频流（包括播放和录制）实施统一的焦点管理。

当系统提供的默认焦点策略不能满足应用需求时，应用可利用音频会话管理提供的接口，管理应用内音频流的焦点，自定义音频流的焦点策略，调整音频流释放焦点的时机，以满足特定需求。

## 两种使用模式

### 1. 使用音频会话修改焦点策略

系统默认焦点策略不能满足应用当前需求时，应用可通过指定音频会话策略后激活AudioSession来完成焦点策略修改。

**典型场景**：应用播放短视频时，会打断后台音乐，应用希望自身的音频流停止后，后台的音乐可以自动恢复（该场景需要应用在音频流启动前激活音频会话，音频流停止后停用音频会话）。

### 2. 使用音频会话申请焦点策略

当应用在某个业务流程中需要启动多个音频流，且要保证整个流程的完整性时，应用可使用音频会话申请焦点策略来适配适合自己业务场景的焦点策略。

**典型场景**：应用连续播放多个音频时，在多个音频衔接的间隙，不希望后台被影响的其他音频自动恢复，希望整个播放过程保持音频焦点的连贯性（该场景需要应用在整个播放过程开始前激活音频会话，整个播放过程结束后停用音频会话）。

## 音频会话策略

应用在激活AudioSession时，需先指定音频会话策略（AudioSessionStrategy）。可通过设置音频并发模式（AudioConcurrencyMode）来指定不同的音频会话策略。

系统预设的音频并发模式：

| 模式 | 说明 | 典型场景 |
|------|------|---------|
| CONCURRENCY_DEFAULT | 默认使用系统策略 | - |
| CONCURRENCY_MIX_WITH_OTHERS | 和其他音频流并发 | 应用播放音乐时希望和后起的音乐或视频并发 |
| CONCURRENCY_DUCK_OTHERS | 和其他音频流并发，并降低其他音频流的音量 | 应用播放游戏音效时希望压低后台音乐音量 |
| CONCURRENCY_PAUSE_OTHERS | 暂停其他音频流，待释放焦点后通知其他音频流恢复 | 应用播放短视频时希望停止后后台音乐自动恢复 |

## 音频会话场景

使用AudioSession申请焦点策略时，系统提供了三种音频会话场景：

| 场景 | 值 | 说明 |
|------|-----|------|
| AUDIO_SESSION_SCENE_MEDIA | 0 | 媒体音频会话场景 |
| AUDIO_SESSION_SCENE_GAME | 1 | 游戏音频会话场景 |
| AUDIO_SESSION_SCENE_VOICE_COMMUNICATION | 2 | VoIP语音通话音频会话场景 |

## AudioSession停用事件

应用在使用AudioSession的过程中，推荐应用监听音频会话停用事件（AudioSessionDeactivatedEvent）。当AudioSession被停用（非主动停用）时，应用会收到此事件通知。

音频会话停用原因：

| 原因 | 说明 |
|------|------|
| DEACTIVATED_LOWER_PRIORITY | 应用焦点被抢占 |
| DEACTIVATED_TIMEOUT | 音频会话等待超时 |

## 重要注意事项

1. 音频并发策略优先级为：STOP > PAUSE > DUCK > PLAYBOTH。当指定的音频会话策略优先级高于默认并发策略时，指定的音频会话策略不会生效。

2. 应用在开始音频播放或录制之前需要确保音频会话已经处于激活状态，否则音频会话的自定义焦点策略不会生效。

3. AudioSession申请的焦点是应用级别的，如果应用内部包含不同的模块，各个模块间要做好协调处理。

4. 通过AudioSession申请焦点，仅对播放流有效，对录音流及部分播放音频流无效。

5. 在AudioSession激活过程中，如果动态修改AudioSessionScene，需要重新调用activateAudioSession才能生效。

## 参考链接

- [音频焦点介绍](audio-playback-concurrency.md)
- [使用OHAudio开发音频会话功能(C/C++)](using-ohaudio-for-session.md)
- [AudioSessionManager API参考](arkts-apis-audio-audiosessionmanager.md)
