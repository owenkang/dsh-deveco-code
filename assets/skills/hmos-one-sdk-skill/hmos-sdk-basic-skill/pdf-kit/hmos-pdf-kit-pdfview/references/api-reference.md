# PDF文档切换优化 - 参考文档

## API开发指南

原始文档：https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/pdf-pdfview-switch-optimize

## API参考文档

### pdfViewManager API

文档链接：pdf-arkts-pdfviewmanage.md

#### 相关接口

1. **loadDocument**
   - 功能：加载PDF文档
   - 参数：path（文件路径）、password（密码）、initPageIndex（初始页索引）、onProgress（进度回调）
   - 返回值：Promise<pdfService.ParseResult>
   - 说明：由于loadDocument不支持重复调用，二次调用前必须先调用releaseDocument

2. **setPageFit**
   - 功能：设置页面的适配模式
   - 参数：pageFit（pdfService.PageFit枚举）
   - 说明：支持FIT_NONE（实际大小）、FIT_PAGE（按页缩放）、FIT_WIDTH（按宽度）、FIT_HEIGHT（按高度）

3. **releaseDocument**
   - 功能：释放已加载的文件
   - 说明：在切换文档前必须调用此方法释放当前文档

### pdfService API

文档链接：pdf-arkts-pdfservice.md

#### 相关枚举

1. **ParseResult**
   - PARSE_SUCCESS (0)：成功解析
   - PARSE_ERROR_FILE (1)：文件错误
   - PARSE_ERROR_FORMAT (2)：格式错误
   - PARSE_ERROR_PASSWORD (3)：密码错误
   - PARSE_ERROR_HANDLER (4)：处理程序错误
   - PARSE_ERROR_CERT (5)：证书错误

2. **PageFit**
   - FIT_NONE (0)：实际大小
   - FIT_PAGE (1)：按页缩放
   - FIT_WIDTH (2)：按宽度
   - FIT_HEIGHT (3)：按高度

## 系统要求

- HarmonyOS版本：5.0.0(12)及以上
- API版本：API 12及以上
- 系统能力：SystemCapability.OfficeService.PDFService.Core

## 导入模块

```typescript
import { pdfService, pdfViewManager, PdfView } from '@kit.PDFKit';
import { fileIo } from '@kit.CoreFileKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
```