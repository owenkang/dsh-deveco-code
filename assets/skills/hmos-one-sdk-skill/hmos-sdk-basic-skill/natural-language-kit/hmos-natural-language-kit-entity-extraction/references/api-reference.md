# 实体抽取API参考

## textProcessing 模块

**导入方式**：
```typescript
import { textProcessing, EntityType } from '@kit.NaturalLanguageKit';
```

**起始版本**：5.0.0(12)

**系统能力**：SystemCapability.AI.NaturalLanguage.TextProcessing

**支持设备**：Phone、PC/2in1、Tablet

## 接口

### getEntity

getEntity(text: string, config?: EntityConfig): Promise<Entity[]>

从文本中识别实体信息。使用Promise异步回调。

| 参数名 | 类型 | 必填 | 说明 |
|--------|------|------|------|
| text | string | 是 | 待识别的文本，长度不超过1000字符 |
| config | EntityConfig | 否 | 实体类别配置，不传默认全选 |

## EntityConfig

| 名称 | 类型 | 说明 |
|------|------|------|
| entityTypes | EntityType[] | 实体的类别，默认全选 |

## Entity

| 名称 | 类型 | 说明 |
|------|------|------|
| text | string | 实体的原始文本 |
| charOffset | number | 实体在原文中的字符偏移量 |
| type | EntityType | 实体类型 |
| jsonObject | string | 实体解析后的其他字段 |

## EntityType枚举

| 值 | 说明 |
|----|------|
| DATETIME | 日期时间 |
| EMAIL | 电子邮件 |
| EXPRESS_NO | 快递单号 |
| FLIGHT_NO | 航班号 |
| LOCATION | 地址 |
| NAME | 人名 |
| PHONE_NO | 手机号 |
| URL | 网址 |
| VERIFICATION_CODE | 验证码 |
| ID_NO | 身份证号 |
