# ArkTS API错误码
---
# ArkTS API错误码
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/91/v3/gYuVrdnPTCCKVGovBHHbLg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20261021T031210Z&HW-CC-Expire=86400&HW-CC-Sign=0348BBAED2BFD3DC4AF943E4D684F65F6A4B6AC68B804C99EAF1484ADF550092)
以下仅介绍本模块特有错误码，通用错误码请参考 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
#### 1022400010 参数错误
**错误信息**
Invalid parameter.
**错误描述**
输入参数错误。
**可能原因**
输入参数的取值超出支持的范围，或规格。
**处理步骤**
检查输入参数是否符合要求，确保无误后再次尝试。
#### 1022400011 隐私协议未授权
**错误信息**
Privacy agreement not accepted.
**错误描述**
隐私协议未授权。
**可能原因**
未同意小艺隐私协议。
**处理步骤**
重新点击Agent按钮，打开小艺页面时同意隐私协议。
#### 1022400012 未登录华为账户
**错误信息**
HUAWEI ID not signed in.
**错误描述**
未登录华为账号。
**可能原因**
未登录华为账号。
**处理步骤**
重新登录设备上的华为账号。
#### 1022400013 网络错误
**错误信息**
Internet error.
**错误描述**
网络错误。
**可能原因**
设备未连接至网络或处于弱网环境。
**处理步骤**
连接网络后，重新尝试。
#### 1022400014 内部错误
**错误信息**
Internal error.
**错误描述**
内部错误。
**可能原因**
内部连接失败，当前小艺版本不支持。
**处理步骤**
建议到应用市场下载最新版的小艺app。
#### 1022420001 内存分配失败
**错误信息**
Memory allocation failed.
**错误描述**
创建对象时内存分配失败。
**可能原因**
设备内存不足。
**处理步骤**
检查设备的内存占用，重启Agent所在的App。