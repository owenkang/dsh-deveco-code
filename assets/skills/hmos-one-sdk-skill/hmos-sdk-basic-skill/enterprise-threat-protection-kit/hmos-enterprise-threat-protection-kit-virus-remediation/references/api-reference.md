# Enterprise Threat Protection Kit - Virus Remediation API 参考说明

## 概述

本文档提供Enterprise Threat Protection Kit中病毒检测与处置相关API的参考说明。

**注意**: 完整的API参考文档请访问华为开发者官网：
https://developer.huawei.com/consumer/cn/doc/harmonyos-references/enterprisethreatprotection-virusremediation-interface

## 主要API列表

### virusRemediation模块

**导入方式**:
```typescript
import { virusRemediation } from '@kit.EnterpriseThreatProtectionKit';
```

### 核心接口

#### 1. queryIsolatedFiles

**接口定义**:
```typescript
queryIsolatedFiles(callback: QueryCallback, batchNum?: number): void
```

**功能**: 获取当前用户下已隔离文件的文件信息列表

**参数**:
- `callback`: QueryCallback - 查询回调对象，包含三个回调函数
  - `onQuery(files: IsolatedFileInfo[]): void` - 查询结果回调，每批文件触发一次
  - `onComplete(): void` - 查询完成回调
  - `onError(code: number, message: string): void` - 错误回调
- `batchNum`: number (可选) - 每批返回的文件数量，默认1000，范围1-1000

**返回值**: void (通过回调返回结果)

#### 2. restoreIsolatedFile

**接口定义**:
```typescript
restoreIsolatedFile(id: string): Promise<string>
```

**功能**: 恢复指定隔离ID的文件到原始路径

**参数**:
- `id`: string - 隔离文件的唯一标识符（通过queryIsolatedFiles获取）

**返回值**: Promise<string> - 返回恢复后的文件路径

#### 3. removeIsolatedFile

**接口定义**:
```typescript
removeIsolatedFile(id: string): Promise<void>
```

**功能**: 永久删除指定隔离ID的文件

**参数**:
- `id`: string - 隔离文件的唯一标识符

**返回值**: Promise<void>

#### 4. isolateThreatFile

**接口定义**:
```typescript
isolateThreatFile(filePath: string): Promise<string>
```

**功能**: 将威胁文件隔离到隔离区

**参数**:
- `filePath`: string - 威胁文件的完整路径

**返回值**: Promise<string> - 返回隔离文件的唯一标识符ID

#### 5. openFile

**接口定义**:
```typescript
openFile(filePath: string): Promise<number>
```

**功能**: 打开指定文件并返回文件描述符

**参数**:
- `filePath`: string - 目标文件的完整路径

**返回值**: Promise<number> - 返回文件描述符fd

#### 6. terminateProcess

**接口定义**:
```typescript
terminateProcess(pid: number): Promise<void>
```

**功能**: 终止指定进程ID的威胁进程

**参数**:
- `pid`: number - 进程ID

**返回值**: Promise<void>

#### 7. scanBundleFiles

**接口定义**:
```typescript
scanBundleFiles(targetType: ScanTargetType, callback: ScanCallback): void
```

**功能**: 启动应用目录文件扫描任务

**参数**:
- `targetType`: ScanTargetType - 扫描目标类型
- `callback`: ScanCallback - 扫描回调对象

**返回值**: void (通过回调返回结果)

## 数据结构

### IsolatedFileInfo

隔离文件信息结构：

```typescript
interface IsolatedFileInfo {
  id: string;                  // 隔离文件唯一标识符
  originalPath?: string;       // 原始文件路径（可选）
  isolatedPath?: string;       // 隔离存储路径（可选）
  isolatedTime?: number;       // 隔离时间戳（可选）
}
```

### QueryCallback

查询回调结构：

```typescript
interface QueryCallback {
  onQuery: (files: IsolatedFileInfo[]) => void;     // 查询结果回调
  onComplete: () => void;                            // 查询完成回调
  onError: (code: number, message: string) => void;  // 错误回调
}
```

### ScanCallback

扫描回调结构：

```typescript
interface ScanCallback {
  onScan: (results: ScanResult[]) => void;          // 扫描结果回调
  onComplete: () => void;                           // 扫描完成回调
  onError: (code: number, message: string) => void; // 错误回调
}
```

### ScanTargetType

扫描目标类型枚举：

```typescript
enum ScanTargetType {
  BUNDLE = 0,    // 应用包目录
  CUSTOM = 1     // 自定义目录
}
```

## 错误码

| 错误码 | 说明 | 建议处理 |
|-------|------|---------|
| 1023806001 | 数据库错误 | 稍后重试或联系技术支持 |
| 1023804001 | 权限不足 | 检查应用权限配置 |
| 1023804002 | 参数无效 | 验证参数范围和格式 |
| 1023804003 | 隔离ID不存在 | 确认隔离文件是否存在 |
| 1023802001 | 目标文件不存在 | 验证文件路径 |
| 1023802002 | 路径访问被拒绝 | 检查路径权限 |
| 1023802003 | 文件名冲突 | 重命名或删除冲突文件 |
| 1023803001 | 访问被拒绝 | 确认文件归属当前用户 |
| 1023803002 | 文件不存在 | 验证文件路径是否正确 |
| 1023803003 | 路径格式错误 | 使用正确的绝对路径格式 |
| 1023807001 | 进程未找到 | 重新检测进程状态或从威胁列表移除 |
| 1023807002 | 访问和处置被拒绝 | 检查应用权限配置 |
| 1023807003 | 不允许访问其他用户进程 | 仅处理当前用户的进程 |

## 使用限制

1. **batchNum范围**: queryIsolatedFiles的batchNum参数必须在1-1000之间
2. **文件隔离限制**: 仅支持当前用户下由本应用隔离的文件查询
3. **权限要求**: 应用需要具备企业威胁防护服务相关权限
4. **API版本**: 需要HarmonyOS API 12及以上版本（terminateProcess需API 26.0.0+）

## 参考链接

- [隔离查询开发指南](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/enterprisethreatprotection-virusremediation-query)
- [文件隔离恢复开发指南](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/enterprisethreatprotection-virusremediation-restore)
- [文件隔离删除开发指南](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/enterprisethreatprotection-virusremediation-remove)
- [完整API参考文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/enterprisethreatprotection-virusremediation-interface)
