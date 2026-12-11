# xeg_vulkan_spatial_upscale.h
---
# xeg_vulkan_spatial_upscale.h
#### 概述
XEngine空域GPU超分特性Vulkan接口。使用此头文件的接口前需要通过 [HMS_XEG_EnumerateDeviceExtensionProperties](xengine-kit-xengine.md) 接口查询 [XEG_SPATIAL_UPSCALE_EXTENSION_NAME](xengine-kit-xengine.md) 扩展可用。
**引用文件** ：<xengine/xeg_vulkan_spatial_upscale.h>
**库：** libxengine.so
**系统能力：** SystemCapability.Graphic.XEngine
**起始版本：** 5.0.0(12)
**相关模块：**  [XEngine](xengine-kit-xengine.md)
#### 汇总
#### 结构体
| 名称 | 描述 |
| --- | --- |
| struct[XEG_SpatialUpscaleCreateInfo](xengine-kit-xeg-spatialupscalecreateinfo.md) | 此结构体描述创建[XEG_SpatialUpscale](xengine-kit-xengine.md)对象的信息，当结构体中的信息变化时，需要创建新的[XEG_SpatialUpscale](xengine-kit-xengine.md)对象。 |
| struct[XEG_SpatialUpscaleDescription](xengine-kit-xeg-spatialupscaledescription.md) | 此结构体描述下发空域GPU超分渲染命令时需要的图像信息。 |
#### 类型定义
| 名称 | 描述 |
| --- | --- |
| VK_DEFINE_HANDLE([XEG_SpatialUpscale](xengine-kit-xengine.md)) | [XEG_SpatialUpscale](xengine-kit-xengine.md)的句柄。 |
| typedef struct[XEG_SpatialUpscaleCreateInfo](xengine-kit-xeg-spatialupscalecreateinfo.md)XEG_SpatialUpscaleCreateInfo | 此结构体描述创建[XEG_SpatialUpscale](xengine-kit-xengine.md)对象的信息，当结构体中的信息变化时，需要创建新的[XEG_SpatialUpscale](xengine-kit-xengine.md)对象。 |
| typedef struct[XEG_SpatialUpscaleDescription](xengine-kit-xeg-spatialupscaledescription.md)XEG_SpatialUpscaleDescription | 此结构体描述下发空域GPU超分渲染命令时需要的图像信息。 |
| typedef VkResult(VKAPI_PTR *[PFN_HMS_XEG_CreateSpatialUpscale](xengine-kit-xengine.md)) (VkDevice device, const[XEG_SpatialUpscaleCreateInfo](xengine-kit-xeg-spatialupscalecreateinfo.md)*pXegSpatialUpscaleCreateInfo,[XEG_SpatialUpscale](xengine-kit-xengine.md)*pXegSpatialUpscale) | 创建[XEG_SpatialUpscale](xengine-kit-xengine.md)对象的函数指针定义。 |
| typedef void(VKAPI_PTR *[PFN_HMS_XEG_CmdRenderSpatialUpscale](xengine-kit-xengine.md)) (VkCommandBuffer commandBuffer,[XEG_SpatialUpscale](xengine-kit-xengine.md)xegSpatialUpscale,[XEG_SpatialUpscaleDescription](xengine-kit-xeg-spatialupscaledescription.md)*pXegSpatialUpscaleDescription) | 执行空域GPU超分渲染命令的函数指针定义。 |
| typedef void(VKAPI_PTR *[PFN_HMS_XEG_DestroySpatialUpscale](xengine-kit-xengine.md)) ([XEG_SpatialUpscale](xengine-kit-xengine.md)xegSpatialUpscale) | 销毁[XEG_SpatialUpscale](xengine-kit-xengine.md)对象的函数指针定义。 |
#### 函数
| 名称 | 描述 |
| --- | --- |
| VKAPI_ATTR VkResult VKAPI_CALL[HMS_XEG_CreateSpatialUpscale](xengine-kit-xengine.md)(VkDevice device, const[XEG_SpatialUpscaleCreateInfo](xengine-kit-xeg-spatialupscalecreateinfo.md)*pXegSpatialUpscaleCreateInfo,[XEG_SpatialUpscale](xengine-kit-xengine.md)*pXegSpatialUpscale) | 创建[XEG_SpatialUpscale](xengine-kit-xengine.md)对象。 |
| VKAPI_ATTR void VKAPI_CALL[HMS_XEG_CmdRenderSpatialUpscale](xengine-kit-xengine.md)(VkCommandBuffer commandBuffer,[XEG_SpatialUpscale](xengine-kit-xengine.md)xegSpatialUpscale,[XEG_SpatialUpscaleDescription](xengine-kit-xeg-spatialupscaledescription.md)*pXegSpatialUpscaleDescription) | 执行空域GPU超分渲染命令。 |
| VKAPI_ATTR void VKAPI_CALL[HMS_XEG_DestroySpatialUpscale](xengine-kit-xengine.md)([XEG_SpatialUpscale](xengine-kit-xengine.md)xegSpatialUpscale) | 销毁[XEG_SpatialUpscale](xengine-kit-xengine.md)对象。 |