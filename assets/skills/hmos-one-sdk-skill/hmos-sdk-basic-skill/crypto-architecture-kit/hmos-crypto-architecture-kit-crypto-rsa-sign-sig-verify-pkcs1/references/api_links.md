# 参考文档链接汇总

本文档汇总了使用RSA密钥对（PKCS1模式）签名验签相关的所有参考文档链接。

## 算法规格文档

### 签名验签算法规格
- 原始文档：crypto-sign-sig-verify-overview.md
- 华为官方链接：crypto-sign-sig-verify-overview.md
- 说明：详细介绍签名验签的算法规格，包括RSA、ECC、DSA等算法的支持情况

### 非对称密钥生成和转换规格
- 原始文档：crypto-asym-key-generation-conversion-spec.md
- 华为官方链接：crypto-asym-key-generation-conversion-spec.md
- 说明：介绍非对称密钥的生成和转换规格，包括密钥长度、格式等要求

### 随机生成非对称密钥对
- 原始文档：crypto-generate-asym-key-pair-randomly.md
- 华为官方链接：crypto-generate-asym-key-pair-randomly.md
- 说明：详细说明如何随机生成非对称密钥对的开发指导

## 开发指导文档

### 分段签名验签
- 原始文档：crypto-rsa-sign-sig-verify-pkcs1-by-segment.md
- 华为官方链接：crypto-rsa-sign-sig-verify-pkcs1-by-segment.md
- 说明：针对大数据量场景的分段签名验签开发指导

## API参考文档

### Crypto Framework API
- 原始文档：js-apis-cryptoframework.md
- 华为官方链接：js-apis-cryptoframework.md
- 说明：Crypto Architecture Kit的完整API参考文档，包括所有接口定义、参数说明和示例代码

## 核心API说明

### 密钥生成相关API
- `cryptoFramework.createAsyKeyGenerator(algName: string): AsyKeyGenerator`
  - 创建非对称密钥生成器
  - 参数：算法字符串（如'RSA1024'）
  - 返回：AsyKeyGenerator实例

- `AsyKeyGenerator.generateKeyPair(): Promise<KeyPair>`
  - 异步生成密钥对
  - 返回：包含公钥和私钥的KeyPair对象

- `AsyKeyGenerator.generateKeyPairSync(): KeyPair`
  - 同步生成密钥对（API 12+）
  - 返回：包含公钥和私钥的KeyPair对象

### 签名相关API
- `cryptoFramework.createSign(algName: string): Sign`
  - 创建签名实例
  - 参数：算法字符串（如'RSA1024|PKCS1|SHA256'）
  - 返回：Sign实例

- `Sign.init(priKey: PriKey): Promise<void>`
  - 异步初始化签名实例
  - 参数：私钥对象

- `Sign.initSync(priKey: PriKey): void`
  - 同步初始化签名实例（API 12+）
  - 参数：私钥对象

- `Sign.update(data: DataBlob): Promise<void>`
  - 异步追加待签名数据
  - 参数：数据Blob

- `Sign.updateSync(data: DataBlob): void`
  - 同步追加待签名数据（API 12+）
  - 参数：数据Blob

- `Sign.sign(data: DataBlob | null): Promise<DataBlob>`
  - 异步生成签名
  - 参数：数据Blob或null
  - 返回：签名数据Blob

- `Sign.signSync(data: DataBlob | null): DataBlob`
  - 同步生成签名（API 12+）
  - 参数：数据Blob或null
  - 返回：签名数据Blob

### 验签相关API
- `cryptoFramework.createVerify(algName: string): Verify`
  - 创建验签实例
  - 参数：算法字符串（如'RSA1024|PKCS1|SHA256'）
  - 返回：Verify实例

- `Verify.init(pubKey: PubKey): Promise<void>`
  - 异步初始化验签实例
  - 参数：公钥对象

- `Verify.initSync(pubKey: PubKey): void`
  - 同步初始化验签实例（API 12+）
  - 参数：公钥对象

- `Verify.update(data: DataBlob): Promise<void>`
  - 异步追加待验签数据
  - 参数：数据Blob

- `Verify.updateSync(data: DataBlob): void`
  - 同步追加待验签数据（API 12+）
  - 参数：数据Blob

- `Verify.verify(data: DataBlob | null, signatureData: DataBlob): Promise<boolean>`
  - 异步验证签名
  - 参数：数据Blob或null，签名数据Blob
  - 返回：验证结果boolean

- `Verify.verifySync(data: DataBlob | null, signatureData: DataBlob): boolean`
  - 同步验证签名（API 12+）
  - 参数：数据Blob或null，签名数据Blob
  - 返回：验证结果boolean

## 数据类型说明

### DataBlob
```typescript
interface DataBlob {
  data: Uint8Array;
}
```

### KeyPair
```typescript
interface KeyPair {
  priKey: PriKey;
  pubKey: PubKey;
}
```

### Key（父类）
```typescript
interface Key {
  format: string;
  algName: string;
  getEncoded(): DataBlob;
}
```

## 错误码说明

| 错误码 | 说明 | 详细文档 |
|-------|------|---------|
| 401 | 非法入参 | [错误码详细说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-crypto-framework) |
| 801 | 操作不支持 | [错误码详细说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-crypto-framework) |
| 17620001 | 内存操作失败 | [错误码详细说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-crypto-framework) |
| 17620002 | 参数转换失败 | [错误码详细说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-crypto-framework) |
| 17630001 | 算法操作错误 | [错误码详细说明](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-crypto-framework) |

## 使用建议

1. **算法字符串匹配**：确保Sign和Verify实例使用相同的算法字符串
2. **密钥匹配**：签名和验签必须使用同一个密钥对的公私钥
3. **数据一致性**：验签时的数据必须与签名时的数据完全一致
4. **分段处理**：大数据量建议使用update方法分段处理
5. **错误处理**：所有API调用都应包含try-catch错误处理

## 版本兼容性

- API version 9+：支持异步签名验签方法
- API version 12+：新增同步签名验签方法
- API version 10+：sign/verify方法支持null参数