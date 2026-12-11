# ImageSource API 参考（精简版）
---
# ImageSource API 参考（精简版）

本文档为人脸检测场景中涉及的 ImageSource 相关 API 的精简参考。完整文档请参见原始 Image Kit API 参考。

ImageSource 类，用于获取图片相关信息。

在调用 ImageSource 的方法前，需要先通过 image.createImageSource 构建一个 ImageSource 实例。

ImageSource 的所有方法均不支持并发调用。

由于图片占用内存较大，所以当 ImageSource 实例使用完成后，应主动调用 release 方法及时释放内存。释放时应确保该实例的所有异步方法均执行完成，且后续不再使用该实例。

- 本模块首批接口从 API version 6 开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。

#### 导入模块
```typescript
import { image } from '@kit.ImageKit';
```

#### image.createImageSource
createImageSource(uri: string): ImageSource
通过传入图片 URI 创建 ImageSource 实例。
**系统能力：** SystemCapability.Multimedia.Image.ImageSource
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| uri | string | 是 | 图片路径。 |

#### image.createImageSource
createImageSource(fd: number): ImageSource
通过传入文件描述符创建 ImageSource 实例。从 API version 7 开始支持。
**系统能力：** SystemCapability.Multimedia.Image.ImageSource
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| fd | number | 是 | 文件描述符。 |
**示例：**
```typescript
import { fileIo } from '@kit.CoreFileKit';
async function CreateImageSourceFromFd() {
  let file = await fileIo.open('path/to/image.jpg', fileIo.OpenMode.READ_ONLY);
  const imageSource: image.ImageSource = image.createImageSource(file.fd);
  // 使用完毕后关闭文件
  await fileIo.close(file);
}
```

#### 属性
**系统能力：** SystemCapability.Multimedia.Image.ImageSource
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| supportedFormats | Array\<string\> | 是 | 否 | 支持的图片格式。包括：PNG、JPEG、BMP、GIF、WebP、DNG、HEIC、WBMP、HEIFS、TIFF。部分格式的解码能力依赖于具体的设备硬件。 |

#### createPixelMap
createPixelMap(options?: DecodingOptions): Promise\<PixelMap\>
通过图片解码参数创建 PixelMap 对象。使用 Promise 异步回调。从 API version 7 开始支持。

- 该方法为非线程安全的方法，不支持在同一个 ImageSource 实例上并发调用。
- 由于图片占用内存较大，所以当 PixelMap 对象使用完成后，应主动调用 release 方法，及时释放内存。
- 释放时应确保该对象的所有异步方法均执行完成，且后续不再使用该对象。

**卡片能力：** 从 API version 12 开始，该接口支持在 ArkTS 卡片中使用。
**元服务API：** 从 API version 11 开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Multimedia.Image.ImageSource
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- | --- |
| options | DecodingOptions | 否 | 解码参数。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise\<PixelMap\> | Promise 对象，返回 PixelMap。 |
**示例：**
```typescript
import { BusinessError } from '@kit.BasicServicesKit';
async function CreatePixelMap(imageSourceObj: image.ImageSource) {
  imageSourceObj.createPixelMap().then((pixelMap: image.PixelMap) => {
    console.info('Succeeded in creating pixelMap object through image decoding parameters.');
  }).catch((error: BusinessError) => {
    console.error(`Failed to create pixelMap object. code: ${error.code}, message: ${error.message}`);
  });
}
```

#### release
release(callback: AsyncCallback\<void\>): void
释放 ImageSource 实例。使用 callback 异步回调。
**系统能力：** SystemCapability.Multimedia.Image.ImageSource
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback\<void\> | 是 | 回调函数。 |

#### release
release(): Promise\<void\>
释放 ImageSource 实例。使用 Promise 异步回调。
**系统能力：** SystemCapability.Multimedia.Image.ImageSource
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise\<void\> | Promise 对象，无返回结果。 |
**示例：**
```typescript
import { BusinessError } from '@kit.BasicServicesKit';
async function ReleaseImageSource(imageSourceObj: image.ImageSource) {
  imageSourceObj.release().then(() => {
    console.info('Succeeded in releasing image source.');
  }).catch((error: BusinessError) => {
    console.error(`Failed to release image source. code: ${error.code}, message: ${error.message}`);
  });
}
```
