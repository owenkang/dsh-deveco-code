# Rcp_Configuration
---
# Rcp_Configuration
#### 概述
请求配置。
**起始版本：** 5.0.0(12)
**相关模块：**  [RemoteCommunication](remote-communication-overview.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| [Rcp_TransferConfiguration](_rcp___transfer_configuration.md)[transferConfiguration](_rcp___configuration.md) | 传输配置。 |
| [Rcp_TracingConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___tracing_configuration)[tracingConfiguration](_rcp___configuration.md) | 请求追踪配置。 |
| [Rcp_ProxyConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___proxy_configuration)[proxyConfiguration](_rcp___configuration.md) | 代理配置。 |
| [Rcp_DnsConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_configuration)[dnsConfiguration](_rcp___configuration.md) | DNS配置。 |
| [Rcp_SecurityConfiguration](_rcp___security_configuration.md)[securityConfiguration](_rcp___configuration.md) | 安全配置。 |
| void *[configurationPrivate](_rcp___configuration.md) | 可扩展字段。 |
#### 结构体成员变量说明
#### configurationPrivate
```
void* Rcp_Configuration::configurationPrivate
```
**描述**
可扩展字段。
#### dnsConfiguration
```
Rcp_DnsConfiguration Rcp_Configuration::dnsConfiguration
```
**描述**
DNS配置。
#### proxyConfiguration
```
Rcp_ProxyConfiguration Rcp_Configuration::proxyConfiguration
```
**描述**
代理配置。
#### securityConfiguration
```
Rcp_SecurityConfiguration Rcp_Configuration::securityConfiguration
```
**描述**
安全配置。
#### tracingConfiguration
```
Rcp_TracingConfiguration Rcp_Configuration::tracingConfiguration
```
**描述**
请求追踪配置。
#### transferConfiguration
```
Rcp_TransferConfiguration Rcp_Configuration::transferConfiguration
```
**描述**
传输配置。