# API Reference - 健康记录管理

## 概述

管理健康记录数据,支持保存、查询、删除健康记录,包括睡眠记录等,需要数据源和用户权限,适用于运动健康应用场景。健康记录包含基本信息(起止时间、数据类型、字段值等)和明细数据,每条健康记录需要关联数据源。

## 核心API (ArkTS)

### healthService.insertHealthRecord(record: HealthRecord): Promise\<number\>

保存健康记录,返回记录ID。

| 参数 | 类型 | 说明 |
|------|------|------|
| record | HealthRecord | 健康记录对象,包含起止时间、数据类型、字段值、明细数据 |

### healthService.getHealthRecords(request: GetHealthRecordsRequest): Promise\<HealthRecord[]\>

查询健康记录列表。

### healthService.deleteHealthRecord(recordId: number): Promise\<void\>

删除指定ID的健康记录。

### healthService.getHealthDataTypes(): Promise\<HealthDataType[]\>

获取支持的健康记录数据类型列表。

## 支持的健康记录类型

- 夜间睡眠记录 (sleepRecord)
- 零星小睡记录 (sleepNapRecord)

## 前置条件

- 需要创建数据源 (HealthDataCollector)
- 需要用户授权健康数据访问权限
