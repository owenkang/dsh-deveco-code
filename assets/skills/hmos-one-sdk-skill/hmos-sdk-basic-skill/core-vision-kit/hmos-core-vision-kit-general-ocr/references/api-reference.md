# textRecognition API参考

## 导入模块

```typescript
import { textRecognition } from '@kit.CoreVisionKit';
```

## 接口说明

### TextRecognitionConfiguration

通用文本识别的配置项，用于配置是否支持朝向检测。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| isDirectionDetectionSupported | boolean | 否 | 是 | 表示是否支持文字朝向检测。true：支持朝向检测；false：不支持朝向检测。默认为true。如果能判断当前图片是正向的，建议设置为false以提升性能。 |

### VisionInfo

待识别的视觉信息，目前仅支持颜色数据格式为RGBA_8888的PixelMap类型的视觉信息。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| pixelMap | image.PixelMap | 是 | 否 | 待识别的图片。 |

### TextRecognitionResult

文本识别的结果信息，包括文本内容和坐标信息。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| value | string | 是 | 否 | 所识别的文本内容。 |
| blocks | Array\<TextBlock\> | 是 | 否 | 文本内容中的具体段落信息。 |

### TextBlock

描述图像中的文本块。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| value | string | 是 | 否 | 段落的文本内容。 |
| lines | Array\<TextLine\> | 是 | 否 | 该段落包含的文本行内容。 |

### TextLine

描述图像中的一行文本。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| value | string | 是 | 否 | 文本行的文本内容。 |
| cornerPoints | Array\<PixelPoint\> | 是 | 否 | 以顺时针返回的文本行外框位置点列表。 |
| words | Array\<TextWord\> | 是 | 否 | 该行包含的单词信息。 |

### TextWord

描述一个单词的信息，包括内容以及外框的坐标。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| value | string | 是 | 否 | 单词的文本内容。 |
| cornerPoints | Array\<PixelPoint\> | 是 | 否 | 以顺时针返回的单词外框位置点列表。 |

### PixelPoint

指示像素点的位置。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| x | number | 是 | 否 | 像素点横向x坐标。 |
| y | number | 是 | 否 | 像素点纵向y坐标。 |

## API方法

### textRecognition.init

init(): Promise\<boolean\>

初始化文字识别服务。使用Promise异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：5.0.0(12)

**返回值**：

| 类型 | 说明 |
| --- | --- |
| Promise\<boolean\> | Promise对象，返回初始化是否成功。true：初始化成功；false：初始化失败。 |

### textRecognition.release

release(): Promise\<void\>

释放文字识别服务。使用Promise异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：5.0.0(12)

**返回值**：

| 类型 | 说明 |
| --- | --- |
| Promise\<void\> | Promise对象，释放接口无返回值。 |

### textRecognition.recognizeText

#### 重载1：recognizeText(visionInfo: VisionInfo, callback: AsyncCallback\<TextRecognitionResult\>): void

识别视觉信息内包含的文本。使用Callback异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

**参数**：

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| visionInfo | VisionInfo | 是 | 待识别的视觉信息。 |
| callback | AsyncCallback\<TextRecognitionResult\> | 是 | 回调函数，返回文字识别的对象。 |

#### 重载2：recognizeText(visionInfo: VisionInfo, configuration?: TextRecognitionConfiguration): Promise\<TextRecognitionResult\>

识别视觉信息内包含的文本，可以通过自定义配置项进行更详细的设置。使用Promise异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

**参数**：

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| visionInfo | VisionInfo | 是 | 待识别的视觉信息。 |
| configuration | TextRecognitionConfiguration | 否 | 识别的配置项。 |

**返回值**：

| 类型 | 说明 |
| --- | --- |
| Promise\<TextRecognitionResult\> | Promise对象，返回文字识别的结果对象。 |

#### 重载3：recognizeText(visionInfo: VisionInfo, configuration: TextRecognitionConfiguration, callback: AsyncCallback\<TextRecognitionResult\>): void

通过自定义配置项对识别能力进行更详细的设置，识别视觉信息内包含的文本。使用Callback异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

**参数**：

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| visionInfo | VisionInfo | 是 | 待识别的视觉信息。 |
| configuration | TextRecognitionConfiguration | 是 | 识别的配置项。 |
| callback | AsyncCallback\<TextRecognitionResult\> | 是 | 识别结果的回调。 |

### textRecognition.getSupportedLanguages

#### 重载1：getSupportedLanguages(): Promise\<Array\<string\>\>

获取当前文本识别所支持的语言类型列表。使用Promise异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

**返回值**：

| 类型 | 说明 |
| --- | --- |
| Promise\<Array\<string\>\> | Promise对象，返回所支持的语言类型列表。 |

#### 重载2：getSupportedLanguages(callback: AsyncCallback\<Array\<string\>\>): void

获取当前文本识别所支持的语言类型列表。使用Callback异步回调。

**系统能力**：SystemCapability.AI.OCR.TextRecognition  
**起始版本**：4.0.0(10)

**参数**：

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback\<Array\<string\>\> | 是 | 所支持的语言类型列表。 |

## 支持的语言类型

| 语言（英） | 语言（中） |
| --- | --- |
| zh-CN | 简体中文 |
| en | 英文 |
| ja | 日文 |
| ko | 韩文 |
| zh-TW | 繁体中文 |

## 错误码

| 错误码ID | 错误信息 |
| --- | --- |
| 200 | Run timed out, please try again later. |
| 401 | The parameter check failed. |
| 1001400001 | Failed to run, please try again. |
| 1001400002 | The service is abnormal. |

## 参考链接

- [Core Vision Kit错误码](core-vision-error-code.md)
- [PixelMap API](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap)
- [AsyncCallback API](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-base)