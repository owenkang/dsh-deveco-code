# 知识加工API参考

## knowledgeProcessor 模块

**导入方式**：
```typescript
import { knowledgeProcessor } from '@kit.DataAugmentationKit';
```

**起始版本**：6.0.0(20)

## 接口

### getKnowledgeProcessor

getKnowledgeProcessor(context: common.BaseContext, config: KnowledgeProcessorConfig): Promise<KnowledgeProcessor>

获取知识加工对象，进行获取知识加工状态等操作。

### getStatus

getStatus(): Promise<ProcessorStatus>

获取知识加工状态。

### startProcess

startProcess(option: KnowledgeProcessConfig): Promise<void>

根据入参的配置，启动知识加工。

### stopProcess

stopProcess(): Promise<void>

停止当前知识加工。

### cleanKnowledgeData

cleanKnowledgeData(context: common.BaseContext, config: KnowledgeProcessorConfig): Promise<void>

清理知识库，根据入参中的知识加工配置获取对应知识库信息，将知识库进行清理。

## 枚举

### ProcessorStatus

| 值 | 说明 |
|----|------|
| DATA_REMAINING_TO_PROCESS = 0 | 数据待加工 |
| DATA_PROCESSED = 1 | 数据已加工完成 |

### KnowledgeProcessMode (6.1.0(23)+)

| 值 | 说明 |
|----|------|
| INVERTED_INDEX = 1 | 仅倒排索引加工 |
| INVERTED_INDEX_VECTORIZATION = 3 | 倒排+向量加工 |
