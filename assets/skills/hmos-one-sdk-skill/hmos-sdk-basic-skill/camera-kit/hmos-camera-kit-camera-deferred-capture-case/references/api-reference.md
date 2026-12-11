# API Reference - Camera 分段式拍照

## 概述

实现分段式拍照功能,先快速返回低质量图片再异步处理高质量图片,支持闪光灯、对焦、变焦设置,适用于快速拍照、连拍场景。采用两阶段拍照策略:第一阶段快速返回低质量图片供用户预览,第二阶段异步处理高质量图片并自动替换。

## 核心API (ArkTS)

### camera.getCameraManager(context: Context): CameraManager

获取相机管理器实例。

### CameraManager.createPhotoOutput(profile: Profile): PhotoOutput

创建拍照输出实例,可配置JPEG格式和质量等级。

### PhotoOutput.setDeferredPhotoDelivery(enable: boolean): void

启用或禁用分段式拍照(延迟高质量图片交付)。

### PhotoOutput.on(type: 'photoAvailable', callback: AsyncCallback\<Photo\>): void

监听拍照完成回调,先返回低质量图,后返回高质量图。

### CameraSession.addOutput(output: PhotoOutput): void

将拍照输出添加到会话。

## 拍照流程

1. 创建CaptureSession并配置相机输入
2. 创建PhotoOutput并启用setDeferredPhotoDelivery
3. 启动会话并触发拍照
4. 一阶段:快速返回低质量图供预览
5. 二阶段:异步处理并替换高质量图,自动保存到媒体库
