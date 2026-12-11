# API Reference - ECDSA 签名验签 (ArkTS)

## 概述

使用ECDSA密钥对进行签名验签操作,支持ECC256/SHA256算法,提供异步和同步两种实现方式,适用于数据完整性验证、身份认证场景。

## 核心API (ArkTS)

### cryptoFramework.createAsyKeyGenerator(algName: string): AsyKeyGenerator

创建非对称密钥生成器。

| 参数 | 说明 |
|------|------|
| algName | 算法名称,如"ECC256" |

### AsyKeyGenerator.generateKeyPair(): Promise\<KeyPair\>

异步生成ECDSA密钥对。

### cryptoFramework.createSign(algName: string): Sign

创建签名对象,algName如"ECC256|SHA256"。

### Sign.init(priKey: PriKey): Promise\<void\>

使用私钥初始化签名。

### Sign.sign(data: DataBlob): Promise\<DataBlob\>

对数据进行签名,返回签名结果。

### cryptoFramework.createVerify(algName: string): Verify

创建验签对象。

### Verify.init(pubKey: PubKey): Promise\<void\>

使用公钥初始化验签。

### Verify.verify(data: DataBlob, signatureData: DataBlob): Promise\<boolean\>

验证签名,返回验签结果。

## 支持的算法

- ECC256 + SHA256
- 异步(Promise)和同步(Sync)两种实现方式
