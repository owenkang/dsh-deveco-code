# API参考文档

本文档提供DocumentScanner相关API的参考链接。

## 核心API

### DocumentScanner

文档扫描控件，集成此控件可以实现文档扫描。

**参考链接**：[DocumentScanner API参考](vision-document-scanner.md)

**起始版本**：5.0.0(12)

**系统能力**：SystemCapability.AI.Component.DocScan

**参数**：
- `scannerConfig`: DocumentScannerConfig - 文档扫描能力配置
- `onResult`: DocumentScannerResultCallback - 文档扫描结果回调

### DocumentScannerConfig

文档扫描配置项。

**参考链接**：[DocumentScannerConfig API参考](vision-document-scanner.md)

**起始版本**：5.0.0(12)

**配置参数**：

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| maxShotCount | number | 否 | 最大支持张数，默认1，最大50 |
| supportType | DocType[] | 是 | 支持识别的文件类型，默认[DocType.DOC] |
| isGallerySupported | boolean | 否 | 是否支持从图库选图，默认true |
| defaultFilterId | FilterId | 否 | 初始滤镜效果，默认增强 |
| editTabs | EditTab[] | 否 | Tab栏功能按钮，默认全部显示 |
| defaultShootingMode | ShootingMode | 否 | 初始拍摄模式，默认手动 |
| isShareable | boolean | 否 | 是否支持分享，默认true |
| saveOptions | SaveOption[] | 否 | 保存选项，默认[JPG, EXCEL] |
| originalUris | string[] | 否 | 初始图片URI列表，默认空 |

### DocumentScannerResultCallback

文档扫描结果回调类型。

```typescript
type DocumentScannerResultCallback = (code: number, saveType: SaveOption, uris: string[]) => void
```

**参数**：
- `code`: number - 返回结果码
  - -1: 无结果返回
  - 200: 识别成功
  - 1008601001: uris无效
- `saveType`: SaveOption - 结果保存格式
- `uris`: string[] - 文档URI列表

### DocType

支持识别的文件类型枚举。

| 名称 | 值 | 说明 |
|------|-----|------|
| DOC | 0 | 文档类型 |
| SHEET | 1 | 表格类型 |

### FilterId

滤镜效果枚举。

| 名称 | 值 | 说明 |
|------|-----|------|
| ORIGINAL | 0 | 原图滤镜 |
| MONOCHROME | 1 | 黑白滤镜 |
| STRENGTHEN | 2 | 增强滤镜 |

### ShootingMode

拍摄模式枚举。

| 名称 | 值 | 说明 |
|------|-----|------|
| AUTO | 0 | 自动拍摄模式 |
| MANUAL | 1 | 手动拍摄模式 |

### EditTab

Tab栏按钮枚举。

| 名称 | 值 | 说明 |
|------|-----|------|
| ROTATE_TAB | 0 | 旋转按钮 |
| DELETE_TAB | 1 | 删除按钮 |
| RESHOOT_TAB | 2 | 重拍按钮 |

### SaveOption

保存选项枚举。

| 名称 | 值 | 说明 |
|------|-----|------|
| JPG | 0 | JPEG格式 |
| PDF | 1 | PDF格式 |
| EXCEL | 2 | EXCEL格式 |

### 设备能力查询

文档扫描整体能力通过全局函数 `canIUse` 查询，`@kit.VisionKit` 不提供单独的能力查询类。

**方法**：
- `canIUse('SystemCapability.AI.Component.DocScan'): boolean` - 查询当前设备是否支持文档扫描能力

> **说明**：SDK 不提供运行时查询"表格检测子能力"的接口。如需支持表格，直接将 `supportType` 配置为 `[DocType.DOC, DocType.SHEET]`，由 `DocumentScanner` 控件根据设备能力自行处理。

## 导入模块

```typescript
import {
  DocType,
  DocumentScanner,
  DocumentScannerConfig,
  SaveOption,
  FilterId,
  ShootingMode,
  EditTab
} from '@kit.VisionKit';
```