# AREngine_ARSemanticDenseCubeData
---
# AREngine_ARSemanticDenseCubeData
#### 概述
高精几何重建对象的立方体数据。
作为 [HMS_AREngine_ARSemanticDense_AcquireCubeData](arengine-capi-arengine.md) 接口输入。
**起始版本：** 6.0.0(20)
**相关模块：**  [AR Engine](arengine-capi-arengine.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| int32_t[id](#a8fd160424c15bc17d2860f26b1f67d3f) | 当前立方体的ID。 |
| int32_t[vertexSize](#a60bbc989bbfdd3ea9f45d9eafe7e8e35) | 当前立方体的顶点大小。 |
| float*[vertexData](#section3737714246) | 当前立方体的顶点数据。对应立方体的8个顶点。索引从立方体后表面开始，按逆时针方向排列。 |
| float[confidence](#section139458299242) | 当前立方体的置信度。 |
| AREngine_ARSemanticPlaneLabel[label](#section86565446916) | 当前立方体的语义标签。参见[AREngine_ARSemanticPlaneLabel](arengine-capi-arengine.md)。 |
#### 结构体成员变量说明
#### id
```cpp
int32_t AREngine_ARSemanticDenseCubeData::id
```
**描述**
当前立方体的ID。
#### vertexSize
```cpp
int32_t AREngine_ARSemanticDenseCubeData::vertexSize
```
**描述**
当前立方体的顶点大小。
#### vertexData
```cpp
float* AREngine_ARSemanticDenseCubeData::vertexData
```
**描述**
当前立方体的顶点数据。
#### confidence
```cpp
float AREngine_ARSemanticDenseCubeData::confidence
```
**描述**
当前立方体的置信度。
#### label
```cpp
AREngine_ARSemanticPlaneLabel AREngine_ARSemanticDenseCubeData::label
```
**描述**
当前立方体的语义标签。