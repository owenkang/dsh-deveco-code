# API Reference - EffectKit 图像滤镜 (C/C++)

## 概述

使用滤镜为图像添加视觉效果,支持模糊、亮度调节、灰度和反色处理,基于C/C++ API,适用于离线图像处理场景。通过EffectKit为离线图像添加多种视觉效果,可组合多种效果应用于同一图像。

## 错误码类型（重要）

EffectKit 涉及两种不同的错误码类型,不可混用：

### Image_ErrorCode
- 定义于 `multimedia/image_framework/image/image_common.h`
- 用于 `OH_PixelmapNative_*` 和 `OH_PixelmapInitializationOptions_*` 系列接口
- 常用值：`IMAGE_SUCCESS=0`、`IMAGE_BAD_PARAMETER=401`、`IMAGE_UNSUPPORTED_OPERATION=7600201`、`IMAGE_UNKNOWN_ERROR=7600901`

### EffectErrorCode
- 定义于 `native_effect/effect_types.h`
- 用于 `OH_Filter_*` 系列接口
- 常用值：`EFFECT_SUCCESS=0`、`EFFECT_BAD_PARAMETER=401`、`EFFECT_UNSUPPORTED_OPERATION=7600201`、`EFFECT_UNKNOWN_ERROR=7600901`

注意：两者数值相同的常量含义一致,但属于不同枚举类型,C++ 中不能相互赋值。

## 像素图接口 (Image_ErrorCode)

### OH_PixelmapInitializationOptions_Create(options: OH_Pixelmap_InitializationOptions**): Image_ErrorCode
创建初始化选项对象。

### OH_PixelmapInitializationOptions_SetWidth(options: OH_Pixelmap_InitializationOptions*, width: uint32_t): Image_ErrorCode
设置像素图宽度。

### OH_PixelmapInitializationOptions_SetHeight(options: OH_Pixelmap_InitializationOptions*, height: uint32_t): Image_ErrorCode
设置像素图高度。

### OH_PixelmapInitializationOptions_SetPixelFormat(options: OH_Pixelmap_InitializationOptions*, pixelFormat: int32_t): Image_ErrorCode
设置像素格式,推荐使用 `PIXEL_FORMAT_RGBA_8888`(=3)。

### OH_PixelmapInitializationOptions_SetAlphaType(options: OH_Pixelmap_InitializationOptions*, alphaType: int32_t): Image_ErrorCode
设置 Alpha 类型,可用 `PIXELMAP_ALPHA_TYPE_UNKNOWN`(=0)。

### OH_PixelmapInitializationOptions_Release(options: OH_Pixelmap_InitializationOptions*): Image_ErrorCode
释放初始化选项对象。

### OH_PixelmapNative_CreatePixelmap(data: uint8_t*, dataLength: size_t, options: OH_Pixelmap_InitializationOptions*, pixelmap: OH_PixelmapNative**): Image_ErrorCode
基于像素数据缓冲区创建像素图对象。返回 `Image_ErrorCode`。

### OH_PixelmapNative_Release(pixelmap: OH_PixelmapNative*): Image_ErrorCode
释放像素图对象资源。

## 滤镜接口 (EffectErrorCode)

### OH_Filter_CreateEffect(pixelmap: OH_PixelmapNative*, filter: OH_Filter**): EffectErrorCode
基于像素图创建滤镜对象。

### OH_Filter_Blur(filter: OH_Filter*, radius: float): EffectErrorCode
添加模糊效果,支持设置模糊半径。

### OH_Filter_Brighten(filter: OH_Filter*, brightness: float): EffectErrorCode
添加亮度调节效果,亮度值范围0-1。

### OH_Filter_GrayScale(filter: OH_Filter*): EffectErrorCode
添加灰度转换效果。

### OH_Filter_Invert(filter: OH_Filter*): EffectErrorCode
添加反色处理效果。

### OH_Filter_GetEffectPixelMap(filter: OH_Filter*, pixelmap: OH_PixelmapNative**): EffectErrorCode
获取处理后的像素图。

### OH_Filter_Release(filter: OH_Filter*): EffectErrorCode
释放滤镜对象资源。

## 支持的滤镜效果

- 模糊(Blur): 可设置模糊半径,API 12+
- 亮度调节(Brighten): 亮度值0-1,API 12+
- 灰度(GrayScale): 灰度转换,API 12+
- 反色(Invert): 颜色反转,API 12+
- 模糊带TileMode(BlurWithTileMode): API 14+

## 头文件与链接库

| 头文件 | 链接库 |
|------|--------|
| multimedia/image_framework/image/pixelmap_native.h | libpixelmap.so |
| multimedia/image_framework/image/image_common.h | libpixelmap.so |
| native_effect/effect_filter.h | libnative_effect.so |
| native_effect/effect_types.h | libnative_effect.so |
| hilog/log.h | libhilog_ndk.z.so |
| napi/native_api.h | libace_napi.z.so (NAPI集成时) |
