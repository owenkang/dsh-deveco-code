# 参考文档链接汇总

本文档汇总了关系型数据库(RDB)持久化相关的所有参考文档链接，方便开发者快速查阅。

## API开发指南

- **主文档**：[通过关系型数据库实现数据持久化](data-persistence-by-rdb-store.md)
  - 场景介绍、基本概念、运作机制
  - 接口说明、开发步骤、完整示例代码

## API参考文档

### 核心模块
- **关系型数据库模块**：[@ohos.data.relationalStore (关系型数据库)](arkts-apis-data-relationalstore.md)
  - 模块描述、导入方式、基本功能说明

### 核心接口
- **RdbStore接口**：[RdbStore](arkts-apis-data-relationalstore-rdbstore.md)
  - 提供管理关系数据库(RDB)方法的接口

- **Transaction接口**：[Transaction](arkts-apis-data-relationalstore-transaction.md)
  - 提供管理事务对象的接口

- **ResultSet接口**：[ResultSet](arkts-apis-data-relationalstore-resultset.md)
  - 提供用户调用关系型数据库查询接口之后返回的结果集合

- **RdbPredicates接口**：[RdbPredicates](arkts-apis-data-relationalstore-rdbpredicates.md)
  - 数据库中用来代表数据实体的性质、特征或者数据实体之间关系的词项

### 错误码参考
- **关系型数据库错误码**：[关系型数据库错误码](errorcode-data-rdb.md)
  - 详细错误码列表和含义

- **通用错误码**：[通用错误码](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal)
  - 通用错误码定义

## 相关开发指南

### 性能优化
- **批量数据写数据库场景**：[批量数据写数据库场景](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/batch-database-operations-guide)
  - 大数据量场景下的最佳实践
  - TaskPool使用建议

### 数据可靠性与安全性
- **数据库备份与恢复**：[数据库备份与恢复](data-backup-and-restore.md)
  - 手动备份和恢复流程
  - 异常重建处理

### 基础概念
- **ArkData术语**：[ArkData术语](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/data-terminology)
  - WAL模式、FULL模式等术语说明

### 并发处理
- **TaskPool API**：[TaskPool](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-taskpool)
  - 后台线程执行数据库查询

## 文档版本信息

- **API版本**：首批接口从API version 9开始支持
- **SDK版本**：HarmonyOS SDK 最新版本
- **文档更新时间**：2026年7月

## 使用建议

1. **初学者**：建议先阅读API开发指南主文档，了解基本概念和使用流程
2. **API查询**：需要查找具体接口参数时，参考API参考文档
3. **问题排查**：遇到错误时，查看错误码参考文档
4. **性能优化**：处理大数据量时，参考批量数据写数据库场景文档
5. **异常处理**：遇到数据库异常时，参考数据库备份与恢复文档