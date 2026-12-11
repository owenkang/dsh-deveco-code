# ArkTS API错误码
---
# ArkTS API错误码
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b1/v3/kCIwR7-KRh--bpGPCWhFHQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093808Z&HW-CC-Expire=86400&HW-CC-Sign=ACF0519FDAC373F0A4443C459D6564FC85B7E0A9D21A470C2929EC1784243441)
以下仅介绍本模块特有错误码，通用错误码请参见 [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/API参考概述/errorcode-universal) 。
#### 1014000001 操作不允许
**错误信息**
Operation not permitted
**错误描述**
操作不允许。
**可能原因**
当前用户文件操作不被允许，URI或path访问未授权。
**处理步骤**
1、通过系统文件选择器（FilePicker）， [选择用户文件](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/应用框架/Core File Kit（文件基础服务）/用户文件/选择与保存用户文件/选择用户文件/select-user-file) 从而获取URI临时权限。
2、通过程序访问控制机制， [向用户申请授权](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/系统/安全/程序访问控制/应用权限管控/申请应用权限/向用户申请授权/request-user-authorization) 从而获取目录权限。
#### 1014000002 没有该文件或目录
**错误信息**
No such file or directory
**错误描述**
没有该文件或目录。
**可能原因**
文件或目录不存在。
**处理步骤**
确认文件路径是否存在。
#### 1014000003 存储空间不足
**错误信息**
No space left on device
**错误描述**
存储空间不足。
**可能原因**
存储空间不足。
**处理步骤**
清理设备存储空间。
#### 1014000004 系统内部错误
**错误信息**
System inner fail
**错误描述**
系统内部错误。
**可能原因**
系统异常，发生错误。
**处理步骤**
重启设备，或请通过 [在线提单](https://developer.huawei.com/consumer/cn/support/feedback/#/) 提交问题。