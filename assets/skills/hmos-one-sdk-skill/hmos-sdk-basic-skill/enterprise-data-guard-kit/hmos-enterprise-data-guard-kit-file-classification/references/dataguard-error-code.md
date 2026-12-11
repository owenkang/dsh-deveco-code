# ArkTS API错误码说明

详细错误码文档请查看：[dataguard-error-code](dataguard-error-code.md)

## 主要错误码

### 201 - 权限拒绝
**错误信息**: Permission denied.
**错误描述**: 权限拒绝，缺少ohos.permission.FILE_GUARD_MANAGER权限。
**可能原因**: 应用未申请FILE_GUARD_MANAGER权限或应用不是MDM应用。
**处理步骤**: 在应用配置文件中申请FILE_GUARD_MANAGER权限，确认应用为MDM类型。

### 401 - 参数检查失败
**错误信息**: The parameter check failed.
**错误描述**: 参数检查失败，文件路径无效。
**可能原因**: 
- 文件路径不在默认路径范围内
- 路径格式不正确
- 必填参数未指定
**处理步骤**: 
- 检查文件路径格式
- 确认路径在默认路径范围内
- 确认路径是有效的绝对路径

### 1014400201 - 无效设备类型
**错误信息**: Invalid device type, current device is not enterprise device.
**错误描述**: 无效设备类型，当前设备不是企业设备。
**可能原因**: 当前设备不是企业设备。
**处理步骤**: 请确认设备类型是否是企业设备，参考MDM Kit开发指南。

### 1014400001 - 系统内部错误
**错误信息**: System service exception.
**错误描述**: 系统内部错误。
**可能原因**: 系统处于非安全状态，或者硬件故障。
**处理步骤**: 尝试重试操作或通过在线提单提交问题。

### 1001700103 - 文件不存在
**错误信息**: The path is not exist.
**错误描述**: 需打标签的文件不存在。
**可能原因**: 需打标签的文件不存在。
**处理步骤**: 请检查默认路径范围下对应的文件是否存在。