# Rcp_Response
---
# Rcp_Response
#### 概述
网络请求的响应。
**起始版本：** 5.0.0(12)
**相关模块：**  [RemoteCommunication](remote-communication-overview.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| const[Rcp_Request](_rcp___request.md)*[request](_rcp___response.md) | 表示生成响应的请求。 |
| char *[effectiveUrl](_rcp___response.md) | 上次使用的有效URL。 |
| [Rcp_StatusCode](remote-communication-overview.md)[statusCode](_rcp___response.md) | 响应状态码。 |
| [Rcp_Headers](remote-communication-overview.md)*[headers](_rcp___response.md) | 响应标头。 |
| [Rcp_Buffer](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___buffer)[body](_rcp___response.md) | 响应消息体。 |
| [Rcp_DebugInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___debug_info)*[debugInfo](_rcp___response.md) | 请求/响应处理调试信息。 |
| [Rcp_TimeInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___time_info)*[timeInfo](_rcp___response.md) | 响应时间信息。 |
| [Rcp_ResponseCookies](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_cookies)*[cookies](_rcp___response.md) | 响应Cookies。 |
| const[Rcp_ResponseCallbackObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_callback_object)*[responseCallback](_rcp___response.md) | 使用的响应回调。 |
| void(*[destroyResponse](_rcp___response.md))(struct[Rcp_Response](_rcp___response.md)*response) | 用于销毁响应的方法。 |
| void *[responsePrivate](_rcp___response.md) | 可扩展字段。 |
#### 结构体成员变量说明
#### body
```
Rcp_Buffer Rcp_Response::body
```
**描述**
响应消息体。
#### cookies
```
Rcp_ResponseCookies* Rcp_Response::cookies
```
**描述**
响应Cookies。
#### debugInfo
```
Rcp_DebugInfo* Rcp_Response::debugInfo
```
**描述**
请求/响应处理调试信息。
收集的事件取决于 [Rcp_TracingConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___tracing_configuration) 配置信息。
#### destroyResponse
```
void(* Rcp_Response::destroyResponse) (struct Rcp_Response *response)
```
**描述**
用于销毁响应的方法。
**起始版本：** 5.0.0(12)
**参数:**
| 名称 | 描述 |
| --- | --- |
| response | 指示要销毁的响应。它是一个指向[Rcp_Response](_rcp___response.md)的指针。 |
#### effectiveUrl
```
char* Rcp_Response::effectiveUrl
```
**描述**
上次使用的有效URL。
如果重定向，或设置了 [Rcp_SessionConfiguration.baseUrl](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_configuration) ，则有效URL可能不等于 [Rcp_Request.url](_rcp___request.md) 。
#### headers
```
Rcp_Headers* Rcp_Response::headers
```
**描述**
响应标头。
#### request
```
const Rcp_Request* Rcp_Response::request
```
**描述**
表示生成响应的请求。
#### responseCallback
```
const Rcp_ResponseCallbackObject* Rcp_Response::responseCallback
```
**描述**
使用的响应回调。
#### responsePrivate
```
void* Rcp_Response::responsePrivate
```
**描述**
可扩展字段。
#### statusCode
```
Rcp_StatusCode Rcp_Response::statusCode
```
**描述**
响应状态码。
#### timeInfo
```
Rcp_TimeInfo* Rcp_Response::timeInfo
```
**描述**
响应时间信息。
是否收集该信息取决于 [Rcp_TracingConfiguration.collectTimeInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___tracing_configuration) 文件中的配置信息。