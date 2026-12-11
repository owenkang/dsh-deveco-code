# 原子技能链接汇总

本文档汇总了应用数据持久化相关的所有原子技能及其详细信息。

## 用户首选项技能

### hmos-arkdata-preferences

**技能名称**: hmos-arkdata-preferences

**技能描述**: 通过用户首选项实现应用轻量级键值数据持久化,支持配置信息存储,Key长度≤1024字节,Value≤16MB,适用于个性化设置、应用配置存储场景

**功能描述**:
用户首选项为应用提供Key-Value键值型的数据处理能力,支持应用持久化轻量级数据,并对其修改和查询。数据以文本形式保存在设备中,应用使用时会将文本中的数据全量加载到内存中,访问速度快、效率高,但不适合需要存储大量数据的场景。

**适用场景**:
- 保存应用的配置信息
- 用户个性化设置(字体大小、夜间模式等)
- 轻量级键值型数据存储(<50MB)

**核心API**:
- `getPreferencesSync(context, options)` - 获取Preferences实例
- `putSync(key, value)` - 写入数据
- `getSync(key, defValue)` - 读取数据
- `deleteSync(key)` - 删除数据
- `flush()` - 数据持久化(XML模式)
- `on('change', callback)` - 订阅数据变更

**存储模式**:
- XML模式(默认):通用性强,跨平台支持,需调用flush持久化
- GSKV模式(API 18+):支持多进程并发读写,实时持久化

**限制条件**:
- Key键为string类型,长度≤1024字节
- Value(string)长度≤16MB,需UTF-8编码
- 建议总数据量≤50MB
- 不支持数据加密存储(需应用层加密)
- XML模式不支持多进程并发

**技能链接**: 待生成(需单独创建原子技能)

**参考文档**: 
- [用户首选项开发指南](data-persistence-by-preferences.md)
- [用户首选项API参考](js-apis-data-preferences.md)

---

## 键值型数据库技能

### hmos-arkdata-kvstore

**技能名称**: hmos-arkdata-kvstore

**技能描述**: 通过键值型数据库实现数据持久化,支持分布式数据同步,Key≤1KB,Value<4MB,适用于简单键值数据存储、跨设备数据兼容场景

**功能描述**:
键值型数据库存储键值对形式的数据,其数据以"键值"对的形式进行组织、索引和存储,其中"键"作为唯一标识符。适合数据关系和业务关系较少的业务数据存储,同时因其在分布式场景中降低了解决数据库版本兼容问题的复杂度和数据同步过程中冲突解决的复杂度而被广泛使用。

**适用场景**:
- 数据关系和业务关系较少的业务数据存储
- 跨设备跨版本兼容场景
- 分布式数据同步

**核心API**:
- `createKVManager(config)` - 创建KVManager实例
- `getKVStore(storeId, options)` - 创建并获取键值数据库
- `put(key, value)` - 添加键值对
- `get(key)` - 获取指定键的值
- `delete(key)` - 删除指定键值数据
- `closeKVStore(appId, storeId)` - 关闭数据库
- `deleteKVStore(appId, storeId)` - 删除数据库
- `on('dataChange', callback)` - 订阅数据变化

**数据库类型**:
- 单版本数据库(SINGLE_VERSION):Key≤1KB,Value<4MB
- 设备协同数据库(DEVICE_COLLABORATION):Key≤896Byte,Value<4MB

**限制条件**:
- 每条记录Key长度有限制(见上述类型)
- Value长度<4MB
- 每个应用最多同时打开16个键值型数据库
- 事件回调方法中不允许进行阻塞操作

**技能链接**: 待生成(需单独创建原子技能)

**参考文档**:
- [键值型数据库开发指南](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/data-persistence-by-kv-store)
- [分布式键值数据库API参考](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-distributedkvstore)

---

## 关系型数据库技能

### hmos-arkdata-relationalstore

**技能名称**: hmos-arkdata-relationalstore

**技能描述**: 通过关系型数据库实现数据持久化,基于SQLite支持复杂关系数据存储,支持事务/索引/全文检索/向量检索,单条数据≤2M,适用于复杂关系数据处理场景

**功能描述**:
关系型数据库基于SQLite组件,适用于存储包含复杂关系数据的场景,比如一个班级的学生信息,需要包括姓名、学号、各科成绩等,又或者公司的雇员信息,需要包括姓名、工号、职位等,由于数据之间有较强的对应关系,复杂程度比键值型数据更高,此时需要使用关系型数据库来持久化保存数据。

**适用场景**:
- 存储包含复杂关系数据的场景
- 学生信息、雇员信息等强对应关系数据
- 需要SQL查询的复杂业务
- 需要事务、索引、视图等高级数据库特性
- 全文检索(中文/英文)
- 向量检索(推荐场景、相似图像检索、自然语言处理)

**核心API**:
- `getRdbStore(context, config)` - 获取RdbStore实例
- `createTransaction(options)` - 创建事务对象
- `execute(sql, args)` - 执行SQL语句
- `querySql(sql, bindArgs)` - 根据SQL查询数据
- `insert(table, values)` - 插入数据
- `update(values, predicates)` - 更新数据
- `delete(predicates)` - 删除数据
- `query(predicates, columns)` - 根据条件查询数据
- `deleteRdbStore(context, name)` - 删除数据库

**高级特性**:
- 事务支持(DEFERRED、IMMEDIATE、EXCLUSIVE三种类型)
- 索引、视图、触发器、外键支持
- 全文检索(FTS),支持ICU分词器(中文/英文)
- 向量数据库能力,支持向量数据相似度计算
- 数据库备份与恢复

**限制条件**:
- 单条数据建议≤2M(超出可能读取失败)
- 单次查询建议≤5000条(大数据量需在TaskPool中查询)
- 同一时间只能支持一个写操作
- 读连接会动态扩充,写连接不会动态扩充
- 应用卸载后数据库文件自动清除

**性能优化建议**:
- 单次查询数据量不超过5000条
- 在TaskPool中查询大数据量
- 拼接SQL语句尽量简洁
- 合理分批次查询

**技能链接**: 待生成(需单独创建原子技能)

**参考文档**:
- [关系型数据库开发指南](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/data-persistence-by-rdb-store)
- [关系型数据库API参考](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-data-relationalstore)

---

## 技能依赖关系

```
hmos-arkdata-persistence-router (路由技能)
├── hmos-arkdata-preferences (原子技能 - 用户首选项)
├── hmos-arkdata-kvstore (原子技能 - 键值型数据库)
└── hmos-arkdata-relationalstore (原子技能 - 关系型数据库)
```

## 技能创建状态

| 技能名称 | 技能类型 | 创建状态 | 创建优先级 |
|---------|---------|---------|-----------|
| hmos-arkdata-persistence-router | 路由技能 | 已创建 | 高 |
| hmos-arkdata-preferences | 原子技能 | 待创建 | 中 |
| hmos-arkdata-kvstore | 原子技能 | 待创建 | 中 |
| hmos-arkdata-relationalstore | 原子技能 | 待创建 | 中 |

**说明**: 
- 路由技能已创建完成,可作为数据持久化场景的统一入口
- 三个原子技能需单独创建,包含详细的开发步骤、API调用、代码示例等
- 建议优先创建使用频率高的用户首选项技能