# FG_ResolutionInfo
---
# FG_ResolutionInfo
#### 概述
此结构体描述超帧输入输出图像的分辨率。
**起始版本：** 5.0.0(12)
**相关模块：**  [GraphicsAccelerate](_graphics_accelerate.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| [FG_Dimension2D](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_f_g___dimension2_d)[inputColorResolution](_f_g___resolution_info.md) | 真实渲染帧颜色缓冲区分辨率。 |
| [FG_Dimension2D](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_f_g___dimension2_d)[inputDepthStencilResolution](_f_g___resolution_info.md) | 真实渲染帧深度模板缓冲区分辨率。当设置成0时, 系统中会默认使用[inputColorResolution](_f_g___resolution_info.md)作为真实帧深度模板缓冲区分辨率。 |
| [FG_Dimension2D](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_f_g___dimension2_d)[outputColorResolution](_f_g___resolution_info.md) | 预测帧缓冲区分辨率。当设置成0时, 系统中会默认使用[inputColorResolution](_f_g___resolution_info.md)作为预测帧缓冲区分辨率。 |
#### 结构体成员变量说明
#### inputColorResolution
```
FG_Dimension2D FG_ResolutionInfo::inputColorResolution
```
**描述**
真实渲染帧颜色缓冲区分辨率。
#### inputDepthStencilResolution
```
FG_Dimension2D FG_ResolutionInfo::inputDepthStencilResolution
```
**描述**
真实渲染帧深度模板缓冲区分辨率。当设置成0时, 系统中会默认使用 [inputColorResolution](_f_g___resolution_info.md) 作为真实帧深度模板缓冲区分辨率。
#### outputColorResolution
```
FG_Dimension2D FG_ResolutionInfo::outputColorResolution
```
**描述**
预测帧缓冲区分辨率。当设置成0时, 系统中会默认使用 [inputColorResolution](_f_g___resolution_info.md) 作为预测帧缓冲区分辨率。