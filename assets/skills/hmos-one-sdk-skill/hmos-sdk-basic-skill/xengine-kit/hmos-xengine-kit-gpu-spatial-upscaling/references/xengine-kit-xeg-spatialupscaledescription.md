# XEG_SpatialUpscaleDescription
---
# XEG_SpatialUpscaleDescription
#### 概述
此结构体描述下发空域GPU超分渲染命令时需要的图像信息。
**起始版本：** 5.0.0(12)
**相关模块：** [XEngine](xengine-kit-xengine.md)
**所在头文件：** [xeg_vulkan_spatial_upscale.h](xengine-kit-xeg-vulkan-spatial-upscale-8h.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| VkImageView[inputImage](#inputimage) | 超分输入图像的VkImageView，需要是有效的VkImageView，否则会出现未定义行为，如渲染失败或程序崩溃。 |
| VkImageView[outputImage](#outputimage) | 超分输出图像的VkImageView，需要是有效的VkImageView，否则会出现未定义行为，如渲染失败或程序崩溃。 |
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/46/v3/4r6PYsnBSQy_n0xAC18aMg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093749Z&HW-CC-Expire=86400&HW-CC-Sign=E661CD7C98AAE255A21A7FB29E47F3CBDCAD86D632B3D309EBBB0CC6C2E53D81)
对创建VkImageView的VkImage对象有以下约束：
imageType = VK_IMAGE_TYPE_2D, extent.depth = 1, mipLevels = 1, arrayLayers = 1。
#### 结构体成员变量说明
#### inputImage
```cpp
VkImageView XEG_SpatialUpscaleDescription::inputImage
```
**描述**
超分输入图像的VkImageView，需要是有效的VkImageView，否则会出现未定义行为，如渲染失败或程序崩溃。
#### outputImage
```cpp
VkImageView XEG_SpatialUpscaleDescription::outputImage
```
**描述**
超分输出图像的VkImageView，需要是有效的VkImageView，否则会出现未定义行为，如渲染失败或程序崩溃。