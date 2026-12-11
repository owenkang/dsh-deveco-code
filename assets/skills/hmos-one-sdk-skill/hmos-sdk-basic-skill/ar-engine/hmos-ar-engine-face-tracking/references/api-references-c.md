# 参考文档链接

## API开发指南

- [人脸跟踪（C/C++）开发指南](arengine-c-face.md)
  - 来源：harmonyos-guides/图形/AR Engine（AR引擎服务）/人脸识别与跟踪/人脸跟踪（C_C++）/arengine-c-face.md

- [引入AR Engine](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arengine-c-arworld)
  - 来源：harmonyos-guides/图形/AR Engine（AR引擎服务）/命中检测/物体摆放（C_C++）/arengine-c-arworld.md

- [硬件要求](arengine-preparations.md)
  - 来源：harmonyos-guides/图形/AR Engine（AR引擎服务）/开发准备/arengine-preparations.md

## API参考文档

- [AR Engine API参考](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arengine-capi-arengine)
  - 来源：harmonyos-references/图形/AR Engine（AR引擎服务）/C API/模块/arengine-capi-arengine.md
  - 包含所有AR Engine C API接口定义

## 相关API接口

以下是本技能使用的主要API接口：

### AR会话管理
- `HMS_AREngine_ARSession_Create_Human_Perception` - 创建AR会话（人体感知模式）
- `HMS_AREngine_ARSession_Configure` - 配置AR会话
- `HMS_AREngine_ARSession_Update` - 更新AR会话帧数据
- `HMS_AREngine_ARSession_Destroy` - 释放AR会话

### AR配置
- `HMS_AREngine_ARConfig_Create` - 创建AR配置对象
- `HMS_AREngine_ARConfig_SetARType` - 设置AR类型（人脸跟踪）
- `HMS_AREngine_ARConfig_SetCameraLensFacing` - 设置相机镜头朝向
- `HMS_AREngine_ARConfig_SetMultiFaceMode` - 设置多人脸检测模式

### 人脸跟踪
- `HMS_AREngine_ARSession_GetAllTrackables` - 获取所有可跟踪对象（人脸）
- `HMS_AREngine_ARTrackableList_GetSize` - 获取可跟踪对象数量
- `HMS_AREngine_ARTrackableList_AcquireItem` - 获取可跟踪对象项

### 人脸位姿
- `HMS_AREngine_ARPose_Create` - 创建位姿对象
- `HMS_AREngine_ARFace_GetCenterPose` - 获取人脸中心点位姿
- `HMS_AREngine_ARFace_AcquireViewMatrix` - 获取人脸视图矩阵
- `HMS_AREngine_ARPose_Destroy` - 释放位姿对象

### 人脸几何信息
- `HMS_AREngine_ARFace_AcquireGeometry` - 获取人脸几何信息
- `HMS_AREngine_ARFaceGeometry_GetTriangleCount` - 获取三角形数量
- `HMS_AREngine_ARFaceGeometry_GetVerticesSize` - 获取顶点数量
- `HMS_AREngine_ARFaceGeometry_AcquireVertices` - 获取顶点数据
- `HMS_AREngine_ARFaceGeometry_AcquireIndices` - 获取三角形索引
- `HMS_AREngine_ARFaceGeometry_AcquireTexCoord` - 获取纹理坐标
- `HMS_AREngine_ARFaceGeometry_AcquireTriangleLabels` - 获取三角形语义标签
- `HMS_AREngine_ARFaceGeometry_Release` - 释放几何对象

### 人脸微表情
- `HMS_AREngine_ARFace_AcquireBlendShapes` - 获取人脸微表情信息
- `HMS_AREngine_ARFaceBlendShapes_GetCount` - 获取微表情数量
- `HMS_AREngine_ARFaceBlendShapes_AcquireTypes` - 获取微表情类型标签
- `HMS_AREngine_ARFaceBlendShapes_AcquireData` - 获取微表情数据
- `HMS_AREngine_ARFaceBlendShapes_Release` - 释放微表情对象

## 数据类型定义

### 枚举类型
- `AREngine_ARType` - AR能力类型（ARENGINE_TYPE_FACE）
- `AREngine_ARTrackableType` - 可跟踪对象类型（ARENGINE_TRACKABLE_FACE）
- `AREngine_ARTrackingState` - 跟踪状态
- `AREngine_ARStatus` - 错误码

### 结构体
- `AREngine_ARSession` - AR会话对象
- `AREngine_ARConfig` - AR配置对象
- `AREngine_ARFrame` - AR帧对象
- `AREngine_ARFace` - 人脸对象
- `AREngine_ARPose` - 位姿对象
- `AREngine_ARFaceGeometry` - 人脸几何对象
- `AREngine_ARFaceBlendShapes` - 人脸微表情对象

## 设备要求

- API版本：最低HarmonyOS 5.0.0(12)，人脸跟踪特性从6.1.0(23)开始
- 设备特性：必须支持ARENGINE_FEATURE_TYPE_FACE
- 支持设备：部分Phone、部分Tablet、TV设备

## 权限要求

- `ohos.permission.CAMERA` - 相机权限（必需）