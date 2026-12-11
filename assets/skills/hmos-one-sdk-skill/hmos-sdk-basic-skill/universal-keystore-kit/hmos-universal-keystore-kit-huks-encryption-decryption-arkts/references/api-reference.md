# API Reference - HUKS 加解密 (ArkTS)

## 概述

使用HUKS API进行密钥加解密操作,支持AES/RSA/SM2等多种算法,最大密钥别名128字节,适用于数据加密、安全通信场景。采用三段式接口设计(initSession -> finishSession),确保密钥操作的安全性和完整性。

## 核心API

### huks.importKeyItem(keyAlias: string, options: HuksOptions): Promise\<void\>

导入密钥到HUKS中。

| 参数 | 类型 | 说明 |
|------|------|------|
| keyAlias | string | 密钥别名,最大128字节 |
| options | HuksOptions | 密钥参数配置 |

### huks.initSession(keyAlias: string, options: HuksOptions): Promise\<HuksSessionHandle\>

初始化密钥操作会话,返回操作handle。

### huks.finishSession(handle: number, options: HuksOptions): Promise\<HuksReturnResult\>

完成密钥操作,输出加密/解密结果。

### huks.deleteKeyItem(keyAlias: string, options: HuksOptions): Promise\<void\>

删除指定密钥。

## 支持的算法

- AES: AES128/AES256,支持CBC/GCM/CCM/ECB模式
- RSA: RSA2048/RSA3072/RSA4096
- SM2: 国密非对称加密
- DES: DES64
