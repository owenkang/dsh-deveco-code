# pdfService（PDF服务）
---
# pdfService（PDF服务）
本模块为应用提供统一的管理PDF页面的页眉页脚、水印和背景、文档的多种批注风格和书签便捷的PDF能力。
**注：** 涉及到尺寸和坐标的属性都是以点（Points）为单位，一英寸等于72点。
**系统能力：** SystemCapability.OfficeService.PDFService.Core
**起始版本：** 5.0.0(12)
#### 导入模块
```typescript
import { pdfService } from '@kit.PDFKit';
```
#### 注意事项
对PDF文件进行编辑操作后，需要调用 [saveDocument](#section660833016157) 接口将PDF文件保存，确保编辑操作生效。
#### PdfDocument
PDF文件类。
**系统能力：** SystemCapability.OfficeService.PDFService.Core
**起始版本：** 5.0.0(12)
#### constructor
constructor()
构造函数。
**系统能力：** SystemCapability.OfficeService.PDFService.Core
**起始版本：** 5.0.0(12)
```typescript
import { pdfService } from '@kit.PDFKit';
let pdfDocument = new pdfService.PdfDocument();
```
#### loadDocument
loadDocument(path: string, password?: string, onProgress?: (progress: number) => number): ParseResult
加载指定文件路径。由于loadDocument不支持重复调用，因此在二次调用之前，必须先通过releaseDocument释放当前已加载的文档，以确保资源正确释放并避免潜在的冲突或异常。
**系统能力：** SystemCapability.OfficeService.PDFService.Core
**起始版本：** 5.0.0(12)
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| path | string | 是 | 文档路径。 |
| password | string | 否 | 文档加密密码。默认值：空字符串 |
| onProgress | (progress: number) => number | 否 | 进度条回调函数，传此参数返回文档加载进度，不传不返回文档加载进度。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| [ParseResult](#section913412299528) | ParseResult枚举类型。 |
**示例：**
```typescript
import { pdfService } from '@kit.PDFKit';
// 将测试文件上传至应用沙箱路径
let tempFilePath = '/data/storage/el2/base/temp/test.pdf';
let pdfDocument: pdfService.PdfDocument = new pdfService.PdfDocument();
// 加载临时文件
let loadResult = pdfDocument.loadDocument(tempFilePath, '');
```
#### releaseDocument
releaseDocument(): void
释放PDF文档。
**系统能力：** SystemCapability.OfficeService.PDFService.Core
**起始版本：** 5.0.0(12)
**示例：**
```typescript
import { pdfService } from '@kit.PDFKit';
let pdfDocument = new pdfService.PdfDocument();
// 将测试文件上传至应用沙箱路径
let tempFilePath = '/data/storage/el2/base/temp/test.pdf';
// 加载临时文件
let loadResult = pdfDocument.loadDocument(tempFilePath, '');
if(pdfService.ParseResult.PARSE_SUCCESS === loadResult) {
  pdfDocument.releaseDocument();
}
```
#### saveDocument
saveDocument(path: string, onProgress?:  (progress: number) => number): boolean
保存文档。
由于文档不可同时读写，如果需要覆盖回原文档，请创建临时文档作为过渡。具体请参见下方示例代码。
**系统能力：** SystemCapability.OfficeService.PDFService.Core
**起始版本：** 5.0.0(12)
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| path | string | 是 | 文档的沙箱路径。 |
| onProgress | (progress: number) => number | 否 | 进度条回调函数，传此参数返回文档保存进度，不传不返回文档保存进度 。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| boolean | 是否保存文档成功，true表示成功，false表示失败。 |
**示例：**
```typescript
import { fileIo as fs } from '@kit.CoreFileKit';
import { pdfService } from '@kit.PDFKit';
import { Font } from '@kit.ArkUI';
// 将测试文件上传至应用沙箱路径
let context = this.getUIContext().getHostContext() as Context;
let dir = context.filesDir;
let tempDir = context.tempDir;
// 确保该路径下的源文档有读写的权限
let filePath = dir + `/input.pdf`;
let tempFilePath = tempDir + `/temp${Math.random()}.pdf`;
fs.copyFileSync(filePath, tempFilePath);
let pdfDocument: pdfService.PdfDocument = new pdfService.PdfDocument();
// 加载临时文件
let loadResult = pdfDocument.loadDocument(tempFilePath, '');
// 对文档加一些水印
if (pdfService.ParseResult.PARSE_SUCCESS === loadResult) {      
  let wminfo: pdfService.TextWatermarkInfo = new pdfService.TextWatermarkInfo();
  wminfo.watermarkType = pdfService.WatermarkType.WATERMARK_TEXT;
  wminfo.content = "This is Watermark";
  wminfo.textSize = 30;
  wminfo.textColor = 200;
  wminfo.fontInfo = new pdfService.FontInfo();
  let font: Font = new Font()
  wminfo.fontInfo.fontPath = font.getFontByName("HarmonyOS Sans").path;
  wminfo.opacity = 0.5;
  wminfo.isOnTop = true;
  wminfo.rotation = 45;
  wminfo.scale = 1.5;
  wminfo.verticalAlignment = pdfService.WatermarkAlignment.WATERMARK_ALIGNMENT_TOP;
  wminfo.horizontalAlignment = pdfService.WatermarkAlignment.WATERMARK_ALIGNMENT_LEFT;
  wminfo.horizontalSpace = 1.0;
  wminfo.verticalSpace = 1.0;
  pdfDocument.addWatermark(wminfo, 0, 1, true, true);
  // 保存文件将覆盖源文档
  let result = pdfDocument.saveDocument(filePath);
}
```