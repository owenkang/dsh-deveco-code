# API参考文档

本文件提供图片区域解码与下采样功能相关的API参考文档链接。

## 主要API接口

### DecodingOptions
- [DecodingOptions接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-i) - 图像解码设置选项，包含`desiredRegion`、`desiredSize`、`cropAndScaleStrategy`等参数
- API version: 7+
- 系统能力: SystemCapability.Multimedia.Image.ImageSource

### Region
- [Region接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-i) - 表示区域信息，包含`size`、`x`、`y`属性
- API version: 8+
- 系统能力: SystemCapability.Multimedia.Image.Core

### Size
- [Size接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-i) - 表示图片尺寸，包含`width`、`height`属性
- API version: 6+
- 系统能力: SystemCapability.Multimedia.Image.Core

### CropAndScaleStrategy
- [CropAndScaleStrategy枚举](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-e) - 裁剪与缩放策略枚举
  - `SCALE_FIRST` (值1): 先缩放，再裁剪
  - `CROP_FIRST` (值2): 先裁剪，再缩放（推荐）
- API version: 18+
- 系统能力: SystemCapability.Multimedia.Image.ImageSource

### ImageSource
- [ImageSource接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-imagesource) - 图片源类，提供解码方法
  - `createPixelMap(decodingOptions: DecodingOptions): Promise<PixelMap>` - 创建PixelMap
  - `getImageInfo(index?: number): Promise<ImageInfo>` - 获取图片信息
  - `supportedFormats: Array<string>` - 支持的图片格式列表
- API version: 6+
- 系统能力: SystemCapability.Multimedia.Image.ImageSource

### PixelMap
- [PixelMap接口](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap) - 图像像素类，用于读取或写入图像数据
- API version: 7+
- 系统能力: SystemCapability.Multimedia.Image.Core

## 错误码参考

### Image错误码
- [Image错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-image) - 图片处理相关的错误码说明

### 通用错误码
- [通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) - 通用错误码说明

## 主要错误码说明

| 错误码 | 说明 |
|-------|------|
| 62980096 | 操作失败，可能原因：图片上传异常、解码过程异常、内存不足 |
| 62980103 | 图片数据不支持 |
| 62980110 | 图片源数据不正确 |
| 62980111 | 图片源数据不完整 |
| 62980112 | 图片格式不匹配 |
| 62980113 | 未知的图片格式 |
| 62980115 | 无效的图片参数 |
| 62980116 | 解码图片失败 |
| 62980118 | 创建图片插件失败 |
| 401 | 参数错误 |

## API使用要点

### DecodingOptions参数说明

| 参数名 | 类型 | 必填 | 说明 |
|-------|------|------|------|
| desiredRegion | Region | 否 | 解码图像中由Region指定的矩形区域 |
| desiredSize | Size | 否 | 期望输出大小，必须为正整数 |
| cropAndScaleStrategy | CropAndScaleStrategy | 否 | 裁剪与缩放操作的先后策略（API version 18+） |
| editable | boolean | 否 | 像素是否可被编辑，默认值为false |
| desiredPixelFormat | PixelMapFormat | 否 | 解码的像素格式，默认值为RGBA_8888 |

### Region参数说明

| 参数名 | 类型 | 必填 | 说明 |
|-------|------|------|------|
| size | Size | 是 | 区域大小 |
| x | number | 是 | 区域左上角横坐标（单位：像素） |
| y | number | 是 | 区域左上角纵坐标（单位：像素） |

### Size参数说明

| 参数名 | 类型 | 必填 | 说明 |
|-------|------|------|------|
| width | number | 是 | 输出图片的宽（单位：像素） |
| height | number | 是 | 输出图片的高（单位：像素） |
