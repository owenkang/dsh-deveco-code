# API开发指南文档

本文件提供图片区域解码与下采样功能相关的开发指南文档链接。

## 主要开发指南

- [图片区域解码与下采样(ArkTS)](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/image-region-and-downsampling) - 本技能的主要开发指南文档，详细介绍区域解码、下采样解码和组合使用的开发步骤
- [使用ImageSource完成图片解码](image-decoding.md) - 创建ImageSource实例的基础开发指南

## 相关开发指南

- [图片解码概述](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/image-decoding-overview) - 图片解码功能概述和适用场景
- [图片编码](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/image-encoding) - 图片编码功能开发指南
- [PixelMap使用](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/pixelmap-usage) - PixelMap的使用方法和操作指南

## 开发指南要点

### 区域解码
- 通过设置`DecodingOptions.desiredRegion`参数指定需要解码的矩形区域
- 区域坐标和大小必须在原图范围内
- 区域大小必须为正整数
- 适用于图片局部放大查看场景

### 下采样解码
- 通过设置`DecodingOptions.desiredSize`参数指定期望输出尺寸
- 解码器自动选择最优采样率
- JPEG、PNG、HEIF格式解码效率更高
- 适用于大图预览场景

### 组合使用
- 同时设置`desiredRegion`和`desiredSize`参数
- 通过`cropAndScaleStrategy`参数指定裁剪与缩放的先后顺序
- 推荐使用`CROP_FIRST`策略（先裁剪再缩放）
- 适用于地图/全景图瓦片加载场景