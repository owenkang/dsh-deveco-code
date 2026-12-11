# ArkTS API错误码
---
# ArkTS API错误码
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4b/v3/xvl3MaE7SMWLWa0naPw3sQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260922T043105Z&HW-CC-Expire=86400&HW-CC-Sign=7D5DF7D22034A980F7D4D1945346D541677AA5AB399130C34984F33C7C56B153)
以下仅介绍本模块特有错误码，通用错误码请参考 [通用错误码说明文档](errorcode-universal.md) 。
#### 1029600001 设备运行内存不足
**错误信息**
Insufficient memory.
**错误描述**
设备运行内存不足。
**可能原因**
系统运行内存耗尽。
**处理步骤**
关闭其他应用后重试。
#### 1029600101 设备一致性校验服务异常
**错误信息**
Device detection service exception.
**错误描述**
设备一致性校验服务异常。
**可能原因**
1.
系统内部运行异常。
2.
内部程序运行异常。
3.
智能检测版本不支持。
**处理步骤**
1.
重启设备后重新尝试。
2.
升级系统或智能检测版本后重新尝试。
#### 1029600301 网络异常
**错误信息**
Network error.
**错误描述**
网络异常。
**可能原因**
网络未连接或网络异常。
**处理步骤**
确保设备网络连接正常，可尝试切换网络后重试。
#### 1029600302 智能检测隐私声明未同意
**错误信息**
Smart Diagnosis privacy statement not accepted.
**错误描述**
智能检测隐私声明未同意。
**可能原因**
智能检测隐私声明未同意。
**处理步骤**
用户打开“智能检测”（操作路径：“我的华为 -> 服务 -> 快捷服务 -> 智能检测”），查看并同意隐私声明。