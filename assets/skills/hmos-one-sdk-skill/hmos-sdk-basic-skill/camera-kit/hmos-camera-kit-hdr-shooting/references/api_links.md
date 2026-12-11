# HDR Vivid相机拍照 - API文档链接汇总

本文档汇总了HDR Vivid相机拍照功能相关的所有API参考文档链接。

## 核心API接口

### 1. 色彩空间管理接口

**setColorSpace**
- 文档链接：arkts-apis-camera-colormanagement.md
- 功能：设置色彩空间，HDR拍照使用DISPLAY_P3，SDR使用SRGB
- API版本：12+
- 调用时机：必须在addOutput之后、commitConfig之前

**getActiveColorSpace**
- 文档链接：arkts-apis-camera-colormanagement.md
- 功能：获取当前设置的色彩空间
- API版本：12+

**getSupportedColorSpaces**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-colormanagementquery
- 功能：查询设备支持的色彩空间列表
- API版本：12+

### 2. 相机会话接口

**PhotoSession**
- 文档链接：arkts-apis-camera-photosession.md
- 功能：普通拍照模式会话类，继承自Session和ColorManagement
- API版本：11+
- 支持操作：闪光灯、曝光、白平衡、对焦、变焦、色彩空间

**Session基础接口**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-session
- 功能：会话管理基础接口
- 核心方法：
  - beginConfig() - 开始配置会话
  - commitConfig() - 提交会话配置
  - addInput() - 添加输入流
  - addOutput() - 添加输出流
  - start() - 启动会话
  - stop() - 停止会话
  - release() - 释放会话

### 3. 拍照输出接口

**PhotoOutput**
- 文档链接：arkts-apis-camera-photooutput.md
- 功能：拍照输出流管理
- 核心方法：
  - capture() - 触发拍照
  - on('photoAvailable') - 监听拍照结果

**PhotoCaptureSetting**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-i
- 功能：拍照设置参数
- 参数：quality(质量)、rotation(旋转角度)、location(位置)、mirror(镜像)

### 4. 相机管理接口

**CameraManager**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-cameramanager
- 功能：相机管理器
- 核心方法：
  - getCameraManager() - 获取相机管理器
  - getSupportedCameras() - 获取支持的相机列表
  - createCameraInput() - 创建相机输入流
  - createPreviewOutput() - 创建预览输出流
  - createPhotoOutput() - 创建拍照输出流
  - createSession() - 创建会话
  - getSupportedSceneModes() - 获取支持的场景模式
  - getSupportedOutputCapability() - 获取输出流能力

**CameraInput**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-camerainput
- 功能：相机输入流
- 核心方法：
  - open() - 打开相机
  - close() - 关闭相机
  - on('error') - 监听错误事件

### 5. 预览输出接口

**PreviewOutput**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-camera-previewoutput
- 功能：预览输出流
- 核心方法：
  - on('error') - 监听预览错误

### 6. 照片和图像接口

**Photo**
- 文档链接：arkts-apis-camera-photo.md
- 功能：拍照结果对象
- 属性：main(主图像)

**Image组件接口**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-image
- 功能：图像处理
- 核心方法：
  - getComponent() - 获取图像组件
  - release() - 释放图像资源

### 7. 色彩空间管理器

**colorSpaceManager**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-colorspacemanager
- 功能：色彩空间管理
- 色彩空间常量：
  - SRGB - SDR色彩空间
  - DISPLAY_P3 - HDR色彩空间
  - BT2020_HLG - HDR Vivid录像色彩空间

### 8. 文件和媒体库接口

**fileIo**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-fileio
- 功能：文件读写
- 核心方法：
  - openSync() - 打开文件
  - write() - 写入文件
  - closeSync() - 关闭文件

**photoAccessHelper**
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-photoAccessHelper
- 功能：相册访问助手
- 核心方法：
  - getPhotoAccessHelper() - 获取相册访问助手
  - createAsset() - 创建相册资源

### 9. 错误码

**Camera错误码**
- 文档链接：errorcode-camera.md
- 常见错误码：
  - 7400101 - 参数缺失或参数类型错误
  - 7400102 - 色彩空间与格式不匹配
  - 7400103 - 会话未配置
  - 7400104 - 会话未运行
  - 7400201 - 相机服务严重错误

## 开发指南文档

### HDR Vivid开发指南
- 文档链接：camera-hdr-shooting.md
- 内容：HDR Vivid相机拍照完整开发步骤

### 相机开发指导
- 文档链接：camera-device-management.md
- 内容：相机开发概述和必选能力

### 设备输入
- 文档链接：camera-device-input.md
- 内容：相机设备输入流开发

### 会话管理
- 文档链接：camera-session-management.md
- 内容：相机会话管理开发

### 拍照功能
- 文档链接：camera-shooting.md
- 内容：相机拍照功能开发

### HDR Vivid特性开发
- 文档链接：https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/multimedia-hdr-vivid
- 内容：HDR Vivid特性整体开发指导

## 色彩空间与HDR对应关系

### 拍照模式
| HDR拍摄 | ColorSpace |
|---------|------------|
| SDR(Default) | SRGB |
| HDR | DISPLAY_P3 |

### 录像模式(参考)
| HDR拍摄 | CameraFormat | ColorSpace |
|---------|--------------|------------|
| SDR(Default) | CAMERA_FORMAT_YUV_420_SP | BT709_LIMIT |
| HDR_VIVID | CAMERA_FORMAT_YCRCB_P010 | BT2020_HLG_LIMIT、BT2020_HLG |
| HDR_VIVID | CAMERA_FORMAT_YCBCR_P010 | BT2020_HLG_LIMIT、BT2020_HLG |

## 权限要求

- ohos.permission.CAMERA - 相机访问权限
- ohos.permission.READ_IMAGEVIDEO - 读取相册权限
- ohos.permission.WRITE_IMAGEVIDEO - 写入相册权限

## API版本要求

- setColorSpace: API 12+
- getActiveColorSpace: API 12+
- getSupportedColorSpaces: API 12+
- PhotoSession: API 11+
- 元服务支持: API 19+

## 设备要求

- 必须有可用的相机设备
- 设备必须支持DISPLAY_P3色彩空间(用于HDR)
- 建议支持P3广色域显示