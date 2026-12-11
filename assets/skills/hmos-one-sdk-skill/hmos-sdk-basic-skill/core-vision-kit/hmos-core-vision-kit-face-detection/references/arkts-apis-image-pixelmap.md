# PixelMap API 参考（精简版）
---
# PixelMap API 参考（精简版）

本文档为人脸检测场景中涉及的 PixelMap 相关 API 的精简参考。完整文档请参见原始 Image Kit API 参考。

图像像素类，用于读取或写入图像数据以及获取图像信息，同时支持图像变换（缩放、平移、旋转、翻转、裁剪）、设置不透明度、提取Alpha通道、色彩空间设置等操作，适用于图像处理、图像编辑、图像显示等需要进行像素级数据操作的场景。

在调用 PixelMap 的方法前，需要先通过 ImageSource 进行图片解码创建 PixelMap 对象。

目前 PixelMap 序列化大小最大为 128MiB，超过会渲染失败。PixelMap 大小的计算方式为：宽 * 高 * 每像素占用字节数。

图像占用的内存往往较大，当 PixelMap 对象使用完成后，应主动调用 release 方法及时释放内存。释放时应确保该对象的所有异步方法均执行完成，且后续不再使用该对象。

- 本模块首批接口从 API version 6 开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
- 本 Interface 首批接口从 API version 7 开始支持。

#### 导入模块
```typescript
import { image } from '@kit.ImageKit';
```

#### 属性
**系统能力：** SystemCapability.Multimedia.Image.Core
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| isEditable | boolean | 是 | 否 | 图像像素是否可被编辑。true表示可被编辑，false表示不可被编辑。为false时，图像的渲染和传输性能更好。从 API version 11 开始支持。 |
| isStrideAlignment | boolean | 是 | 否 | 图像的行数据是否已进行内存对齐。从 API version 11 开始支持。 |

#### release
release(): Promise\<void\>
释放 PixelMap 对象的内存。使用 Promise 异步回调。
**系统能力：** SystemCapability.Multimedia.Image.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise\<void\> | Promise 对象，无返回结果。 |
**示例：**
```typescript
import { BusinessError } from '@kit.BasicServicesKit';
async function ReleasePixelMap(pixelMap: image.PixelMap) {
  pixelMap.release().then(() => {
    console.info('Succeeded in releasing pixelmap object.');
  }).catch((error: BusinessError) => {
    console.error(`Failed to release pixelmap object. code: ${error.code}, message: ${error.message}`);
  });
}
```

#### getPixelBytesNumber
getPixelBytesNumber(): number
获取当前图像所占据的内存字节数。
**系统能力：** SystemCapability.Multimedia.Image.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| number | 当前图像所占据的内存字节数。 |
**示例：**
```typescript
function GetPixelBytesNumber(pixelMap: image.PixelMap) {
  const pixelBytesNumber = pixelMap.getPixelBytesNumber();
  console.info(`Pixel bytes number: ${pixelBytesNumber}`);
}
```

#### getImageInfo
getImageInfo(): ImageInfo
获取当前图像的基本信息。
**系统能力：** SystemCapability.Multimedia.Image.Core
**返回值：**
| 类型 | 说明 |
| --- | --- |
| ImageInfo | 图像信息，包含图像尺寸、像素格式等。 |
**示例：**
```typescript
function GetImageInfo(pixelMap: image.PixelMap) {
  const imageInfo = pixelMap.getImageInfo();
  console.info(`Image size: ${imageInfo.size.width}x${imageInfo.size.height}`);
}
```
