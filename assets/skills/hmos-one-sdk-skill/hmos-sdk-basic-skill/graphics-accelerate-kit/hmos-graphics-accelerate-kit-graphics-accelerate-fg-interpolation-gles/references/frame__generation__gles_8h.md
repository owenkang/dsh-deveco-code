# frame_generation_gles.h
---
# frame_generation_gles.h
#### 概述
声明OpenGL ES图形API平台的超帧接口。
**库：** libframegeneration.so
**系统能力：** SystemCapability.GraphicsGame.RenderAccelerate
**起始版本：** 5.0.0(12)
**相关模块：**  [GraphicsAccelerate](_graphics_accelerate.md)
#### 汇总
#### 结构体
| 名称 | 描述 |
| --- | --- |
| struct[FG_DispatchDescription_GLES](_f_g___dispatch_description___g_l_e_s.md) | 此结构体描述下发帧生成命令[HMS_FG_Dispatch_GLES](_graphics_accelerate.md)需要的参数信息，每一帧都需要进行更新。该接口仅适配OpenGL ES图形API平台。 |
#### 类型定义
| 名称 | 描述 |
| --- | --- |
| typedef struct[FG_Context_GLES](_graphics_accelerate.md)[FG_Context_GLES](_graphics_accelerate.md) | 此结构体描述超帧上下文，该接口仅适配OpenGL ES图形API平台。 |
| typedef struct[FG_DispatchDescription_GLES](_f_g___dispatch_description___g_l_e_s.md)[FG_DispatchDescription_GLES](_graphics_accelerate.md) | 此结构体描述下发帧生成命令[HMS_FG_Dispatch_GLES](_graphics_accelerate.md)需要的参数信息，每一帧都需要进行更新。该接口仅适配OpenGL ES图形API平台。 |
| typedef enum[FG_ImageFormat_GLES](_graphics_accelerate.md)[FG_ImageFormat_GLES](_graphics_accelerate.md) | 此枚举描述真实渲染帧颜色缓冲区和预测帧缓冲区的图像格式。该接口仅适配OpenGL ES图形API平台。 |
#### 枚举
| 名称 | 描述 |
| --- | --- |
| [FG_ImageFormat_GLES](_graphics_accelerate.md){FG_FORMAT_R8G8B8A8_UNORM = 0,FG_FORMAT_R11G11B10_SFLOAT = 1,FG_FORMAT_R16G16B16A16_SFLOAT = 2} | 此枚举描述真实渲染帧颜色缓冲区和预测帧缓冲区的图像格式。该接口仅适配OpenGL ES图形API平台。 |
#### 函数
| 名称 | 描述 |
| --- | --- |
| [FG_Context_GLES](_graphics_accelerate.md)*[HMS_FG_CreateContext_GLES](_graphics_accelerate.md)(void) | 创建超帧上下文实例，调用成功则返回指向[FG_Context_GLES](_graphics_accelerate.md)对象的指针。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetAlgorithmMode_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, const[FG_AlgorithmModeInfo](_f_g___algorithm_mode_info.md)* predictionModeInfo) | 设置超帧预测算法模式和运动估计模式，必选。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetResolution_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, const[FG_ResolutionInfo](_f_g___resolution_info.md)* resolutionInfo) | 设置超帧输入输出图像分辨率，必选。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetCvvZSemantic_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context,[FG_CvvZSemantic](_graphics_accelerate.md)semantic) | 设置超帧齐次裁剪空间Z/W范围及深度测试函数，可选调用，未调用则默认模式设置为FG_CVV_Z_SEMANTIC_MINUS_ONE_TO_ONE_FORWARD_Z。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetImageFormat_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context,[FG_ImageFormat_GLES](_graphics_accelerate.md)format) | 设置真实渲染帧颜色缓冲区和预测帧缓冲区的图像格式，可选调用，未调用则模式默认设置为FG_FORMAT_R8G8B8A8_UNORM。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetDepthStencilYDirectionInverted_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, bool inverted) | 设置颜色缓冲区相对深度模板缓冲区基于y轴翻转的标志位，可选调用，未调用则默认无翻转。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_Activate_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context) | 激活超帧上下文实例。已激活的超帧实例可调用[HMS_FG_Dispatch_GLES](_graphics_accelerate.md)接口生成预测帧， 激活超帧上下文实例前需进行实例属性的配置。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_Deactivate_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context) | 去激活超帧上下文实例，可通过[HMS_FG_Activate_GLES](_graphics_accelerate.md)接口重新激活。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_IsActive_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, bool* isActive) | 查询超帧上下文实例是否处于激活状态。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_Dispatch_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, const[FG_DispatchDescription_GLES](_f_g___dispatch_description___g_l_e_s.md)* desc) | 配置帧预测所需的参数信息，生成预测帧，该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetExtendedCameraInfo_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, const[FG_PerFrameExtendedCameraInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_f_g___per_frame_extended_camera_info)* info) | 设置超帧相机扩展属性信息，当视图投影矩阵的平移分量非常大时，提供该信息以获得更加准确的超帧效果。可选调用，该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_DestroyContext_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)** context) | 销毁超帧上下文实例并释放内存资源。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetIntegrationMode_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, const[FG_IntegrationInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_f_g___intergration_info)* integrationInfo) | 设置超帧集成信息，该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetUiPredictionEnabled_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, bool isEnabled) | 选择是否启用UI预测功能，这个功能只能在系统显示模式下启用，在游戏显示模式下无效。该接口仅适配OpenGL ES图形API平台。 |
| [FG_ErrorCode](_graphics_accelerate.md)[HMS_FG_SetTargetFps_GLES](_graphics_accelerate.md)([FG_Context_GLES](_graphics_accelerate.md)* context, int targetFps) | 设置超帧后的目标帧率，这个设置仅在系统显示模式下生效，对游戏显示模式无影响。该接口在游戏初次上架之后生效且仅适配OpenGL ES图形API平台。 |