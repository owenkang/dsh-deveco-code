# OpenGL ES平台超帧内插模式开发指南

## 业务流程

基于OpenGL ES图形API平台，超帧内插模式的主要业务流程如下：

1. 用户进入超帧适用的游戏场景。
2. 游戏应用调用 HMS_FG_CreateContext_GLES 接口创建超帧上下文实例。如超帧上下文实例创建失败，则无需进入步骤5到步骤9的预测帧、真实帧交替渲染送显的循环流程，只需逐帧对场景进行渲染送显即可。
3. 游戏应用调用接口配置超帧实例属性。包括调用 HMS_FG_SetAlgorithmMode_GLES（必选）设置超帧算法模式并选择内插模式；调用 HMS_FG_SetResolution_GLES（必选）设置超帧输入输出图像分辨率；调用 HMS_FG_SetCvvZSemantic_GLES（可选）设置齐次裁剪空间Z/W范围及深度测试函数；调用 HMS_FG_SetImageFormat_GLES（可选）设置真实渲染帧颜色缓冲区图像格式；如果颜色缓冲区相对深度模板缓冲区基于y轴翻转180度，则调用 HMS_FG_SetDepthStencilYDirectionInverted_GLES（可选）设置翻转状态。
4. 游戏应用调用 HMS_FG_Activate_GLES 接口激活超帧上下文实例。
5. 游戏应用调用 HMS_FG_Dispatch_GLES 接口并传入历史真实渲染帧颜色信息、深度信息、相机矩阵信息，生成预测帧，并更新预测帧缓冲区。当相机视图投影矩阵的平移分量非常大时（如超过10W），预测帧效果下降，画面易出现闪烁。此时可在 HMS_FG_Dispatch_GLES 接口调用前调用 HMS_FG_SetExtendedCameraInfo_GLES 设置相机扩展信息，从而获取精度更高的预测帧效果。
6. 预测帧绘制UI并送显。
7. 绘制缓存中的上一帧真实渲染帧，并绘制UI。
8. 上一帧真实渲染帧送显。
9. 渲染游戏场景获取真实渲染帧，缓存真实渲染帧颜色信息、深度信息、相机矩阵等信息，用于后续超帧预测。由于内插模式真实帧需要等待前一帧预测帧绘制并送显后再送显，因此此处缓存一帧真实帧信息。跳转至序号5继续执行，直到退出游戏场景。
10. 用户退出超帧适用的游戏场景。
11. 游戏应用调用 HMS_FG_DestroyContext_GLES 接口销毁超帧上下文实例并释放内存资源。

## 开发步骤

本节阐述基于OpenGL ES图形API平台的超帧调用示例。详细代码请参考 [图形开发Sample（超帧GLES）](https://gitcode.com/harmonyos_samples/frame-generation-gles-samplecode-clientdemo-cpp) 。

### 1. 引用Graphics Accelerate Kit超帧头文件

```cpp
#include <graphics_game_sdk/frame_generation_gles.h>
```

### 2. 编写CMakeLists.txt

```cmake
find_library(
    framegeneration-lib
    libframegeneration.so
)
target_link_libraries(entry PUBLIC
    ${framegeneration-lib}
)
```

### 3. 创建超帧上下文实例

```cpp
FG_Context_GLES* context_ = HMS_FG_CreateContext_GLES();
if (context_ == nullptr) {
    return false;
}
```

### 4. 配置超帧实例属性

```cpp
FG_ErrorCode errorCode = FG_SUCCESS;

FG_AlgorithmModeInfo aInfo{};
aInfo.predictionMode = FG_PREDICTION_MODE_INTERPOLATION;
aInfo.meMode = FG_ME_MODE_BASIC;
errorCode = HMS_FG_SetAlgorithmMode_GLES(context_, &aInfo);

FG_Dimension2D inputColorResolution{};
inputColorResolution.width = 1280;
inputColorResolution.height = 720;

FG_Dimension2D inputDepthStencilResolution{};
inputDepthStencilResolution.width = 1280;
inputDepthStencilResolution.height = 720;

FG_Dimension2D outputColorResolution{};
outputColorResolution.width = 1280;
outputColorResolution.height = 720;

FG_ResolutionInfo rInfo{};
rInfo.inputColorResolution = inputColorResolution;
rInfo.inputDepthStencilResolution = inputDepthStencilResolution;
rInfo.outputColorResolution = outputColorResolution;
errorCode = HMS_FG_SetResolution_GLES(context_, &rInfo);

errorCode = HMS_FG_SetCvvZSemantic_GLES(context_, FG_CVV_Z_SEMANTIC_MINUS_ONE_TO_ONE_FORWARD_Z);
errorCode = HMS_FG_SetImageFormat_GLES(context_, FG_FORMAT_R8G8B8A8_UNORM);
errorCode = HMS_FG_SetDepthStencilYDirectionInverted_GLES(context_, true);
```

### 5. 激活超帧上下文实例

```cpp
errorCode = HMS_FG_Activate_GLES(context_);
if (errorCode != FG_SUCCESS) {
    return false;
}
```

### 6. 真实帧和预测帧交替渲染送显

```cpp
uint32_t frameNum = 0;
FG_DispatchDescription_GLES dispatchDescriptionData_{
    .inputColor = 0U,
    .inputDepthStencil = 0U,
    .viewProj{},
    .invViewProj{},
    .outputColor = 0U
};

uint32_t inputColor = 0;
uint32_t inputDepthStencil = 0;
uint32_t outputColor = 0;
FG_Mat4x4 preViewProj;
FG_Mat4x4 preInvViewProj;

while (true) {
    frameNum += 1;
    if ((frameNum & 1) != 0) {
        dispatchDescriptionData_.inputColor = inputColor;
        dispatchDescriptionData_.inputDepthStencil = inputDepthStencil;
        dispatchDescriptionData_.outputColor = outputColor;
        dispatchDescriptionData_.viewProj = preViewProj;
        dispatchDescriptionData_.invViewProj = preInvViewProj;
        
        errorCode = HMS_FG_Dispatch_GLES(context_, &dispatchDescriptionData_);
        switch (errorCode) {
            case FG_SUCCESS:
                // 绘制预测帧和UI，送显
                break;
            case FG_COLLECTING_PREVIOUS_FRAMES:
                // 传入真实帧数量未达到阈值，无预测帧生成
                break;
            default:
                return false;
        }
    } else {
        // 绘制缓存真实帧和UI，渲染当前帧，送显缓存真实帧
    }
}
```

### 7. 销毁超帧上下文实例

```cpp
errorCode = HMS_FG_DestroyContext_GLES(&context_);
if (errorCode != FG_SUCCESS) {
    return false;
}
```

## 相关API参考

- [HMS_FG_CreateContext_GLES](_graphics_accelerate.md)
- [HMS_FG_SetAlgorithmMode_GLES](_graphics_accelerate.md)
- [HMS_FG_SetResolution_GLES](_graphics_accelerate.md)
- [HMS_FG_Activate_GLES](_graphics_accelerate.md)
- [HMS_FG_Dispatch_GLES](_graphics_accelerate.md)
- [HMS_FG_DestroyContext_GLES](_graphics_accelerate.md)
- [FG_AlgorithmModeInfo结构体](_f_g___algorithm_mode_info.md)
- [FG_ResolutionInfo结构体](_f_g___resolution_info.md)
- [FG_DispatchDescription_GLES结构体](_f_g___dispatch_description___g_l_e_s.md)