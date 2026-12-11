# 端侧问答模型API参考

## localChatModel 模块

**导入方式**：
```typescript
import { localChatModel } from '@kit.DataAugmentationKit';
```

**起始版本**：6.0.0(20)

**系统能力**：SystemCapability.DataAugmentation.LocalChatModel

**模型约束**：仅可在Stage模型下使用

**设备约束**：仅支持PC/2in1设备

## 接口

### init

init(): Promise<boolean>

初始化端侧问答模型，负责拉起模型管理应用。使用promise异步回调。

### chat

chat(info: QuestionInfo, config: Config, callback: AsyncCallback<Answer>): Promise<void>

对端侧问答模型进行问答，使用Promise异步回调。调用chat方法前需要先调用init方法初始化端侧问答模型。

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| info | QuestionInfo | 是 | 问题信息 |
| config | Config | 是 | 问答配置 |
| callback | AsyncCallback<Answer> | 是 | 回调函数 |

## Config

| 名称 | 类型 | 说明 |
|------|------|------|
| isStream | boolean | 是否支持流式问答 |

## QuestionInfo

| 名称 | 类型 | 说明 |
|------|------|------|
| questionId | number | 问题ID，取值范围[0,65535] |
| content | string | 问题内容，建议不超过4500字节 |

## Answer

| 名称 | 类型 | 说明 |
|------|------|------|
| questionId | number | 问题ID |
| content | string | 回答内容 |
| isFinished | boolean | 是否回答完成 |

## 错误码

| 错误码 | 说明 |
|--------|------|
| 1021900001 | 调用端侧问答模型超时 |
| 1021900002 | 端侧问答模型加载失败 |
| 1021900003 | 端侧问答模型请求失败 |
| 1021900004 | 端侧问答模型繁忙 |
