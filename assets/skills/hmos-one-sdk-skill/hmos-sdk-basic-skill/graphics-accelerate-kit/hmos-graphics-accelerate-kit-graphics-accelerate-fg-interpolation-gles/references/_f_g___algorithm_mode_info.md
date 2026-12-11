# FG_AlgorithmModeInfo
---
# FG_AlgorithmModeInfo
#### 概述
此结构体描述超帧算法模式信息。
**起始版本：** 5.0.0(12)
**相关模块：**  [GraphicsAccelerate](_graphics_accelerate.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| [FG_PredictionMode](_graphics_accelerate.md)[predictionMode](_f_g___algorithm_mode_info.md) | 超帧预测算法模式，支持内插模式和外插模式。 |
| [FG_MeMode](_graphics_accelerate.md)[meMode](_f_g___algorithm_mode_info.md) | 超帧运动估计算法模式，支持基础模式和增强模式。 |
#### 结构体成员变量说明
#### meMode
```
FG_MeMode FG_AlgorithmModeInfo::meMode
```
**描述**
超帧运动估计算法模式，支持基础模式和增强模式。
#### predictionMode
```
FG_PredictionMode FG_AlgorithmModeInfo::predictionMode
```
**描述**
超帧预测算法模式，支持内插模式和外插模式。