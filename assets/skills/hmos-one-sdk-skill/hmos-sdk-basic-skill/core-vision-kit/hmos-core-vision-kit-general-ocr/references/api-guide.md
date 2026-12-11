# 通用文字识别开发指南

## 功能概述

通用文字识别是通过拍照、扫描等光学输入方式，将各种票据、卡证、表格、报刊、书籍等印刷品文字转化为图像信息，再利用文字识别技术将图像信息转化为计算机等设备可以使用的字符信息的技术。

## 适用场景

- 文档翻拍识别
- 街景文字识别
- 票据卡证识别
- 表格识别
- 名片识别

## 功能特点

- 可以对文档翻拍、街景翻拍等图片进行文字检测和识别
- 可以集成于其他应用中，提供文字检测、识别的功能
- 可以根据识别结果提供翻译、搜索等相关服务
- 可以处理来自相机、图库等多种来源的图像数据
- 提供自动检测文本、识别图像中文本位置以及文本内容功能
- 支持特定角度范围内的文本倾斜、拍摄角度倾斜、复杂光照条件以及复杂文本背景等场景

## 支持语言

- 简体中文（zh-CN）
- 英文（en）
- 日文（ja）
- 韩文（ko）
- 繁体中文（zh-TW）

## 开发步骤

### 步骤1：导入模块

```typescript
import { textRecognition } from '@kit.CoreVisionKit';
import { image } from '@kit.ImageKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { fileIo } from '@kit.CoreFileKit';
import { photoAccessHelper } from '@kit.MediaLibraryKit';
```

### 步骤2：初始化和释放

在aboutToAppear中调用textRecognition.init()初始化文字识别服务（加载模型），在aboutToDisappear中调用textRecognition.release()释放资源。

```typescript
async aboutToAppear(): Promise<void> {
  const initResult = await textRecognition.init();
  hilog.info(0x0000, 'OCRDemo', `OCR service initialization result:${initResult}`);
}

async aboutToDisappear(): Promise<void> {
  await textRecognition.release();
  hilog.info(0x0000, 'OCRDemo', 'OCR service released successfully');
}
```

### 步骤3：准备图片数据

通过photoAccessHelper.PhotoViewPicker拉起图库选择图片，使用fileIo与image模块将URI转换为PixelMap，为后续识别接口准备输入数据。

```typescript
// 选择图片
Button('选择图片')
  .type(ButtonType.Capsule)
  .fontColor(Color.White)
  .alignSelf(ItemAlign.Center)
  .width('80%')
  .margin(10)
  .onClick(() => {
    void this.selectImage();
  })

// 选择图片与解码图片的方法实现
private async selectImage() {
  let uri = await this.openPhoto();
  if (uri === undefined) {
    hilog.error(0x0000, 'OCRDemo', 'Failed to get uri.');
    return;
  }
  this.loadImage(uri);
}

private async openPhoto(): Promise<string> {
  return new Promise<string>((resolve) => {
    let photoPicker: photoAccessHelper.PhotoViewPicker = new photoAccessHelper.PhotoViewPicker();
    photoPicker.select({
      MIMEType: photoAccessHelper.PhotoViewMIMETypes.IMAGE_TYPE,
      maxSelectNumber: 1
    }).then((res: photoAccessHelper.PhotoSelectResult) => {
      resolve(res.photoUris[0]);
    }).catch((err: BusinessError) => {
      hilog.error(0x0000, 'OCRDemo', `Failed to get photo image uri. code: ${err.code}, message: ${err.message}`);
      resolve('');
    });
  });
}

private loadImage(name: string) {
  setTimeout(async () => {
    let fileSource = await fileIo.open(name, fileIo.OpenMode.READ_ONLY);
    this.imageSource = image.createImageSource(fileSource.fd);
    this.chooseImage = await this.imageSource.createPixelMap();
    await fileIo.close(fileSource);
  }, 100);
}
```

### 步骤4：调用识别接口

构造VisionInfo并传入待检测图片的PixelMap，同时配置TextRecognitionConfiguration（用于配置是否支持朝向检测），调用textRecognition.recognizeText接口，获取图片中文字识别的结果并展示在界面上。

```typescript
// 开始识别
Button('开始识别')
  .type(ButtonType.Capsule)
  .fontColor(Color.White)
  .alignSelf(ItemAlign.Center)
  .width('80%')
  .margin(10)
  .onClick(() => {
    this.textRecognitionTest();
  })

// 文字识别的方法实现
private textRecognitionTest() {
  if (!this.chooseImage) {
    return;
  }
  
  // 调用文本识别接口
  let visionInfo: textRecognition.VisionInfo = {
    pixelMap: this.chooseImage
  };
  let textConfiguration: textRecognition.TextRecognitionConfiguration = {
    isDirectionDetectionSupported: false
  };
  
  textRecognition.recognizeText(visionInfo, textConfiguration)
    .then((data: textRecognition.TextRecognitionResult) => {
      // 识别成功，获取对应的结果
      let recognitionString = JSON.stringify(data);
      hilog.info(0x0000, 'OCRDemo', `Succeeded in recognizing text: ${recognitionString}`);
      // 将结果更新到Text中显示
      this.dataValues = data.value;
    })
    .catch((error: BusinessError) => {
      hilog.error(0x0000, 'OCRDemo', `Failed to recognize text. Code: ${error.code}, message: ${error.message}`);
      this.dataValues = `Error: ${error.message}`;
    });
}
```

## 注意事项

1. **初始化要求**：使用前必须调用init()初始化服务，使用后必须调用release()释放资源
2. **图片格式**：仅支持RGBA_8888颜色格式的PixelMap
3. **图片大小**：建议不超过10MB，宽度不超过4096像素
4. **性能优化**：如果能判断图片是正向的，建议关闭朝向检测以提升性能
5. **权限申请**：需要申请READ_MEDIA和WRITE_MEDIA权限

## 参考链接

- [textRecognition API参考](core-vision-text-recognition-api.md)
- [PixelMap API参考](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap)