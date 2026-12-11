# Neural Network Runtime对接AI推理框架开发指导

本文档为Neural Network Runtime对接AI推理框架开发指导的原始文档。

## 原始文档路径

原始文档位于：
- HarmonyOS Guides路径：`AI/Neural Network Runtime Kit（Neural Network运行时服务）/Neural Network Runtime对接AI推理框架开发指导/neural-network-runtime-guidelines.md`

## 在线文档链接

- [Neural Network Runtime对接AI推理框架开发指导](neural-network-runtime-guidelines.md)

## 相关API参考文档

以下为开发过程中使用的API参考文档链接：

### 核心API头文件
- [neural_network_runtime.h](capi-neural-network-runtime-h.md) - Neural Network Runtime模块接口定义，用于模型构建
- [neural_network_core.h](capi-neural-network-core-h.md) - Neural Network Core模块接口定义，用于模型编译和推理

### 模块文档
- [NeuralNetworkRuntime模块](capi-neuralnetworkruntime.md) - Neural Network Runtime模块概述

### 类型定义
- [neural_network_runtime_type.h](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neural-network-runtime-type-h) - Neural Network Runtime类型定义

### 结构体文档
- [OH_NNModel](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neuralnetworkruntime-oh-nnmodel) - 模型句柄结构体
- [OH_NNCompilation](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neuralnetworkruntime-oh-nncompilation) - 编译器句柄结构体
- [OH_NNExecutor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neuralnetworkruntime-oh-nnexecutor) - 执行器句柄结构体
- [NN_TensorDesc](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neuralnetworkruntime-nn-tensordesc) - 张量描述结构体
- [NN_Tensor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neuralnetworkruntime-nn-tensor) - 张量结构体
- [NN_QuantParam](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-neuralnetworkruntime-nn-quantparam) - 量化参数结构体

## 文档说明

本文档为Neural Network Runtime开发指导的参考文档，用于快速查询相关的API文档链接。完整的开发指导请参考主技能文档 SKILL.md。