# Rcp_Request
---
# Rcp_Request
#### 概述
网络请求。
**起始版本：** 5.0.0(12)
**相关模块：**  [RemoteCommunication](remote-communication-overview.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| char[id](_rcp___request.md)[[RCP_MAX_REQUEST_ID_LEN](remote-communication-overview.md)] | 每个请求的唯一ID。由系统生成。 |
| char *[url](_rcp___request.md) | 请求URL。 |
| const char *[method](_rcp___request.md) | 请求方法。默认值为GET。 |
| [Rcp_Headers](remote-communication-overview.md)*[headers](_rcp___request.md) | 请求标头。 |
| [Rcp_RequestContent](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_content)*[content](_rcp___request.md) | 请求体。 |
| [Rcp_Configuration](_rcp___configuration.md)*[configuration](_rcp___request.md) | 请求配置。请参见[Rcp_Configuration](_rcp___configuration.md)。 |
| [Rcp_TransferRange](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___transfer_range)*[transferRange](_rcp___request.md) | HTTP传输范围。该设置将转换为HTTP Range标头。 |
| [Rcp_RequestCookies](remote-communication-overview.md)*[cookies](_rcp___request.md) | 请求Cookie。该设置将转换为HTTP Cookie标头。 |
| void *[requestPrivate](_rcp___request.md) | 可扩展字段。 |
#### 结构体成员变量说明
#### configuration
```
Rcp_Configuration* Rcp_Request::configuration
```
**描述**
请求配置。请参见 [Rcp_Configuration](_rcp___configuration.md) 。
#### content
```
Rcp_RequestContent* Rcp_Request::content
```
**描述**
请求体。
#### cookies
```
Rcp_RequestCookies* Rcp_Request::cookies
```
**描述**
请求Cookie。该设置将转换为HTTP Cookie标头。
#### headers
```
Rcp_Headers* Rcp_Request::headers
```
**描述**
请求标头。
#### id
```
char Rcp_Request::id[RCP_MAX_REQUEST_ID_LEN]
```
**描述**
每个请求的唯一ID。由系统生成。
#### method
```
const char* Rcp_Request::method
```
**描述**
请求方法。默认值为GET。
#### requestPrivate
```
void* Rcp_Request::requestPrivate
```
**描述**
可扩展字段。
#### transferRange
```
Rcp_TransferRange* Rcp_Request::transferRange
```
**描述**
HTTP传输范围。该设置将转换为HTTP Range标头。
#### url
```
char* Rcp_Request::url
```
**描述**
请求URL。