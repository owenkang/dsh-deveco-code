# rcp.h
---
# rcp.h
#### 概述
声明用于访问远程通信的API。提供基本的函数，结构体和const定义。
**库：** librcp_c.so
**系统能力：** SystemCapability.Collaboration.RemoteCommunication
**起始版本：** 5.0.0(12)
**相关模块：**  [RemoteCommunication](remote-communication-overview.md)
#### 汇总
#### 结构体
| 名称 | 描述 |
| --- | --- |
| struct[Rcp_Buffer](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___buffer) | 文本存储结构。 |
| struct[Rcp_ContentOrPathOrCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___content_or_path_or_callback) | [Rcp_FormFieldFileValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_file_value)中使用的简单表单数据字段值。 |
| struct[Rcp_FormFieldFileValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_file_value) | 表单字段文件值。 |
| struct[Rcp_FormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_value) | 简单表单数据字段值，参见[Rcp_Form](remote-communication-overview.md)和[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)。 |
| struct[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value) | 多部分表单域值，在[Rcp_MultipartForm](remote-communication-overview.md)中使用。 |
| struct[Rcp_RequestContent](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_content) | 请求的内容。 |
| struct[Rcp_HeaderValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_value) | 请求或响应的标头映射的值类型。 |
| struct[Rcp_HeaderEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_entry) | 请求或响应的标头的所有键值对。 |
| struct[Rcp_Credential](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___credential) | 凭据。某些服务器或代理服务器需要。 |
| struct[Rcp_ServerAuthentication](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___server_authentication) | 服务器身份验证。 |
| struct[Rcp_Urls](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___urls) | url，用于确定主机是否正在使用代理。 |
| struct[Rcp_Exclusions](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___exclusions) | 代理配置中用于过滤不使用代理的urls。 |
| struct[Rcp_CertificateAuthority](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___certificate_authority) | 用于验证远程服务器标识的证书颁发机构（CA）。 |
| struct[Rcp_ClientCertificate](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___client_certificate) | 发送到远程服务器的客户端证书，远程服务器将使用它来验证客户端的标识。 |
| struct[Rcp_SecurityConfiguration](_rcp___security_configuration.md) | 请求的安全配置。 |
| struct[Rcp_WebProxy](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___web_proxy) | 自定义代理配置。 |
| struct[Rcp_IpAndPort](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___ip_and_port) | 该接口用在[Rcp_DnsServers](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_servers)中，表示一个DNS服务器的地址和端口。 |
| struct[Rcp_DnsServers](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_servers) | DNS服务器。[Rcp_DnsConfiguration.dnsRules](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_configuration)中的类型之一。 |
| struct[Rcp_IpAddress](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___ip_address) | 指定静态DNS规则使用的IP地址组。用于[Rcp_StaticDnsRuleItem](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___static_dns_rule_item)。 |
| struct[Rcp_StaticDnsRuleItem](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___static_dns_rule_item) | 描述单个静态DNS规则。 |
| struct[Rcp_StaticDnsRule](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___static_dns_rule) | 静态DNS规则。 |
| struct[Rcp_DnsRule](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_rule) | DNS规则配置。 |
| struct[Rcp_OnDataReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_data_receive_callback) | 接收到数据时回调。[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中的配置。 |
| struct[Rcp_OnProgressCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_progress_callback) | 收发时回调配置，在[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中配置。 |
| struct[Rcp_OnHeaderReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_header_receive_callback) | [Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中配置的接收到的header的回调配置。 |
| struct[Rcp_OnVoidCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_void_callback) | 在[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中配置的数据结束或已取消事件的回调配置。 |
| struct[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler) | 监听不同HTTP事件的回调函数。 |
| struct[Rcp_Timeout](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___timeout) | 请求的超时配置 |
| struct[Rcp_DnsOverHttps](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_over_https) | HTTPS上的DNS配置如果设置，则首选由DOH dns服务器解析的地址。 |
| struct[Rcp_TransferConfiguration](_rcp___transfer_configuration.md) | 传输配置。 |
| struct[Rcp_InfoToCollect](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___info_to_collect) | 指定要收集的请求处理事件。可以通过响应对象检查收集的事件。 |
| struct[Rcp_TracingConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___tracing_configuration) | 请求追踪配置。 |
| struct[Rcp_ProxyConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___proxy_configuration) | 代理配置。 |
| struct[Rcp_DnsConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_configuration) | DNS解析配置。 |
| struct[Rcp_Configuration](_rcp___configuration.md) | 请求配置。 |
| struct[Rcp_TransferRange](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___transfer_range) | HTTP传输范围。该设置将转换为HTTP Range标头。具有范围标头的HTTP请求要求服务器仅发送回HTTP响应的一部分。 |
| struct[Rcp_Request](_rcp___request.md) | 网络请求。 |
| struct[Rcp_RequestCookieEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_cookie_entry) | 描述请求的所有Cookie键值对。 |
| struct[Rcp_DebugInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___debug_info) | 描述存储在[Rcp_Response](_rcp___response.md)中的调试信息的结构。 |
| struct[Rcp_CookieAttributeEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___cookie_attribute_entry) | 响应Cookie属性条目。 |
| struct[Rcp_ResponseCookies](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_cookies) | 响应Cookie。 |
| struct[Rcp_TimeInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___time_info) | 响应计时信息。 |
| struct[Rcp_ResponseCallbackObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_callback_object) | 响应回调结构体。 |
| struct[Rcp_Response](_rcp___response.md) | 网络请求的响应。 |
| struct[Rcp_Interceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___interceptor) | 异步拦截器。 |
| struct[Rcp_SyncInterceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___sync_interceptor) | 同步拦截器 |
| struct[Rcp_InterceptorArray](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___interceptor_array) | 异步拦截器数组。 |
| struct[Rcp_SyncInterceptorArray](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___sync_interceptor_array) | 同步拦截器数组。 |
| struct[Rcp_SessionListener](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_listener) | 关闭或取消会话事件的回调函数。 |
| struct[Rcp_ConnectionConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___connection_configuration) | 连接配置。 |
| struct[Rcp_SessionConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_configuration) | 会话配置。 |
| struct[Rcp_OnBinaryReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_binary_receive_callback) | 接收到响应数据时的回调。支持二进制数据的接收。使用[HMS_Rcp_SetRequestOnBinaryDataRecvCallback](remote-communication-overview.md)给请求设置。 |
| struct[Rcp_OnStatusCodeReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_status_code_callback) | 接收到响应状态码时的回调。使用[HMS_Rcp_SetRequestOnStatusCodeReceiveCallback](remote-communication-overview.md)给请求设置。 |
#### 宏定义
| 名称 | 描述 |
| --- | --- |
| [RCP_MAX_REQUEST_ID_LEN](remote-communication-overview.md)32 | 请求ID的最大长度。 |
| [RCP_MAX_CONTENT_TYPE_LEN](remote-communication-overview.md)64 | 内容类型最大长度。 |
| [RCP_MAX_FILENAME_LEN](remote-communication-overview.md)128 | 文件名最大长度。 |
| [RCP_MAX_PATH_LEN](remote-communication-overview.md)128 | 路径的最大长度。 |
| [RCP_METHOD_GET](remote-communication-overview.md)"GET" | HTTP get方法。 |
| [RCP_METHOD_HEAD](remote-communication-overview.md)"HEAD" | HTTP head方法。 |
| [RCP_METHOD_OPTIONS](remote-communication-overview.md)"OPTIONS" | HTTP options方法。 |
| [RCP_METHOD_TRACE](remote-communication-overview.md)"TRACE" | HTTP trace方法。 |
| [RCP_METHOD_DELETE](remote-communication-overview.md)"DELETE" | HTTP delete方法。 |
| [RCP_METHOD_POST](remote-communication-overview.md)"POST" | HTTP post方法。 |
| [RCP_METHOD_PUT](remote-communication-overview.md)"PUT" | HTTP put方法。 |
| [RCP_METHOD_PATCH](remote-communication-overview.md)"PATCH" | HTTP patch方法。 |
| [RCP_IP_MAX_LEN](remote-communication-overview.md)40 | IP地址的最大长度。 |
| [RCP_HOST_MAX_LEN](remote-communication-overview.md)256 | 主机名的最大长度。 |
#### 类型定义
| 名称 | 描述 |
| --- | --- |
| typedef enum[Rcp_FormValueType](remote-communication-overview.md)[Rcp_FormValueType](remote-communication-overview.md) | 表单值类型。 |
| typedef int(*[Rcp_GetDataCallback](remote-communication-overview.md)) (char *out, uint32_t size) | 通过回调函数获取数据。当API需要将数据的下一部分发送到服务器时，将调用此回调。 |
| typedef enum[Rcp_ContentOrPathOrCallbackType](remote-communication-overview.md)[Rcp_ContentOrPathOrCallbackType](remote-communication-overview.md) | 回调的内容、路径或类型。用于区分[Rcp_ContentOrPathOrCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___content_or_path_or_callback)中使用的数据。 |
| typedef struct[Rcp_Buffer](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___buffer)[Rcp_Buffer](remote-communication-overview.md) | 文本存储结构。 |
| typedef struct[Rcp_ContentOrPathOrCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___content_or_path_or_callback)[Rcp_ContentOrPathOrCallback](remote-communication-overview.md) | [Rcp_FormFieldFileValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_file_value)中使用的简单表单数据字段值。 |
| typedef enum[Rcp_MultipartValueType](remote-communication-overview.md)[Rcp_MultipartValueType](remote-communication-overview.md) | 多部分值类型。用于区分[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)中使用的数据。 |
| typedef struct[Rcp_FormFieldFileValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_file_value)[Rcp_FormFieldFileValue](remote-communication-overview.md) | 表单字段文件值。 |
| typedef struct[Rcp_FormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_value)[Rcp_FormFieldValue](remote-communication-overview.md) | 简单表单数据字段值，参见[Rcp_Form](remote-communication-overview.md)和[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)。 |
| typedef struct[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)[Rcp_MultipartFormFieldValue](remote-communication-overview.md) | 多部分表单域值，在[Rcp_MultipartForm](remote-communication-overview.md)中使用。 |
| typedef enum[Rcp_ContentType](remote-communication-overview.md)[Rcp_ContentType](remote-communication-overview.md) | 内容类型。用于区分[Rcp_RequestContent](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_content)中使用的数据。 |
| typedef struct[Rcp_Form](remote-communication-overview.md)[Rcp_Form](remote-communication-overview.md) | 简单表单。 |
| typedef struct[Rcp_MultipartForm](remote-communication-overview.md)[Rcp_MultipartForm](remote-communication-overview.md) | 多部分表单。 |
| typedef struct[Rcp_RequestContent](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_content)[Rcp_RequestContent](remote-communication-overview.md) | 请求的内容。 |
| typedef struct[Rcp_Headers](remote-communication-overview.md)[Rcp_Headers](remote-communication-overview.md) | 请求或响应的标头。 |
| typedef struct[Rcp_HeaderValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_value)[Rcp_HeaderValue](remote-communication-overview.md) | 请求或响应的标头映射的值类型。 |
| typedef struct[Rcp_HeaderEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_entry)[Rcp_HeaderEntry](remote-communication-overview.md) | 请求或响应的标头的所有键值对。 |
| typedef enum[Rcp_AuthenticationType](remote-communication-overview.md)[Rcp_AuthenticationType](remote-communication-overview.md) | 枚举类型。服务器的身份验证类型。如果未设置，请与服务器协商。 |
| typedef struct[Rcp_Credential](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___credential)[Rcp_Credential](remote-communication-overview.md) | 凭据。某些服务器或代理服务器需要。 |
| typedef struct[Rcp_ServerAuthentication](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___server_authentication)[Rcp_ServerAuthentication](remote-communication-overview.md) | 服务器身份验证。 |
| typedef bool(*[Rcp_ExclusionFunction](remote-communication-overview.md)) (const char *url) | 判断host是否使用代理的函数指针。 |
| typedef struct[Rcp_Urls](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___urls)[Rcp_Urls](remote-communication-overview.md) | url，用于确定主机是否正在使用代理。 |
| typedef enum[Rcp_ExclusionsValueType](remote-communication-overview.md)[Rcp_ExclusionsValueType](remote-communication-overview.md) | 代理排除中使用的数据类型. 用于区分[Rcp_Exclusions](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___exclusions)中使用的数据。 |
| typedef struct[Rcp_Exclusions](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___exclusions)[Rcp_Exclusions](remote-communication-overview.md) | 代理配置中用于过滤不使用代理的URLs。 |
| typedef enum[Rcp_CertType](remote-communication-overview.md)[Rcp_CertType](remote-communication-overview.md) | 客户端证书类型。 |
| typedef struct[Rcp_CertificateAuthority](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___certificate_authority)[Rcp_CertificateAuthority](remote-communication-overview.md) | 用于验证远程服务器标识的证书颁发机构（CA）。 |
| typedef struct[Rcp_ClientCertificate](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___client_certificate)[Rcp_ClientCertificate](remote-communication-overview.md) | 发送到远程服务器的客户端证书，远程服务器将使用它来验证客户端的标识。 |
| typedef enum[Rcp_RemoteValidationType](remote-communication-overview.md)[Rcp_RemoteValidationType](remote-communication-overview.md) | 远程验证类型。 |
| typedef struct[Rcp_SecurityConfiguration](_rcp___security_configuration.md)[Rcp_SecurityConfiguration](remote-communication-overview.md) | 请求的安全配置。 |
| typedef enum[Rcp_ProxyTunnelMode](remote-communication-overview.md)[Rcp_ProxyTunnelMode](remote-communication-overview.md) | 用于控制何时创建代理隧道。 隧道或隧道传输意味着向代理发送HTTP CONNECT请求，要求它连接到特定端口号上的远程主机，然后流量只是通过代理。“auto”表示为HTTPS创建隧道。“always”表示始终创建隧道。 |
| typedef struct[Rcp_WebProxy](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___web_proxy)[Rcp_WebProxy](remote-communication-overview.md) | 自定义代理配置。 |
| typedef struct[Rcp_IpAndPort](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___ip_and_port)[Rcp_IpAndPort](remote-communication-overview.md) | 该接口用在[Rcp_DnsServers](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_servers)中，表示一个DNS服务器的地址和端口。 |
| typedef struct[Rcp_DnsServers](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_servers)[Rcp_DnsServers](remote-communication-overview.md) | DNS服务器。[Rcp_DnsConfiguration.dnsRules](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_configuration)中的类型之一。 |
| typedef struct[Rcp_IpAddress](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___ip_address)[Rcp_IpAddress](remote-communication-overview.md) | 指定静态DNS规则使用的IP地址组。用于[Rcp_StaticDnsRuleItem](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___static_dns_rule_item)。 |
| typedef struct[Rcp_StaticDnsRuleItem](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___static_dns_rule_item)[Rcp_StaticDnsRuleItem](remote-communication-overview.md) | 描述单个静态DNS规则。 |
| typedef struct[Rcp_StaticDnsRule](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___static_dns_rule)[Rcp_StaticDnsRule](remote-communication-overview.md) | 静态DNS规则。 |
| typedef[Rcp_IpAddress](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___ip_address)*(*[Rcp_DynamicDnsRuleFunction](remote-communication-overview.md)) (const char *host, uint16_t port) | 一个可以根据主机名和端口直接返回IP地址的函数。用于动态DNS解析。 |
| typedef enum[Rcp_DnsRuleType](remote-communication-overview.md)[Rcp_DnsRuleType](remote-communication-overview.md) | DNS规则类型。用于区分[Rcp_DnsRule](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_rule)中使用的dns规则类型。 |
| typedef struct[Rcp_DnsRule](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_rule)[Rcp_DnsRule](remote-communication-overview.md) | DNS规则配置。 |
| typedef size_t(*[Rcp_OnDataReceiveCallbackFunc](remote-communication-overview.md)) (void *usrObject, const char *data) | 接收到响应正文时调用的回调函数。 |
| typedef size_t(*[Rcp_OnBinaryReceiveCallbackFunc](remote-communication-overview.md)) (void *usrObject,[Rcp_Buffer](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___buffer)*buffer) | 接收到响应正文时调用的回调函数（二进制数据）。 |
| typedef void (*[Rcp_OnStatusCodeReceiveCallbackFunc](remote-communication-overview.md))(void *usrObject, uint32_t statusCode) | 接收到响应状态码时调用的回调函数。 |
| typedef void(*[Rcp_OnProgressCallbackFunc](remote-communication-overview.md)) (void *usrObject, uint64_t totalSize, uint64_t transferredSize) | 请求/响应数据传输过程中调用的回调函数。 |
| typedef void(*[Rcp_OnHeaderReceiveCallbackFunc](remote-communication-overview.md)) (void *usrObject,[Rcp_Headers](remote-communication-overview.md)*headers) | 收到所有请求时调用的回调。 |
| typedef void(*[Rcp_OnVoidCallbackFunc](remote-communication-overview.md)) (void *usrObject) | 请求的DataEnd或Canceled事件回调的回调函数。 |
| typedef struct[Rcp_OnDataReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_data_receive_callback)[Rcp_OnDataReceiveCallback](remote-communication-overview.md) | 接收到数据时回调。[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中的配置。 |
| typedef struct[Rcp_OnProgressCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_progress_callback)[Rcp_OnProgressCallback](remote-communication-overview.md) | 收发时回调配置，在[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中配置。 |
| typedef struct[Rcp_OnHeaderReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_header_receive_callback)[Rcp_OnHeaderReceiveCallback](remote-communication-overview.md) | [Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中配置的接收到的header的回调配置。 |
| typedef struct[Rcp_OnVoidCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_void_callback)[Rcp_OnVoidCallback](remote-communication-overview.md) | 在[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)中配置的数据结束或已取消事件的回调配置。 |
| typedef struct[Rcp_EventsHandler](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___events_handler)[Rcp_EventsHandler](remote-communication-overview.md) | 监听不同HTTP事件的回调函数。 |
| typedef struct[Rcp_Timeout](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___timeout)[Rcp_Timeout](remote-communication-overview.md) | 请求的超时配置。 |
| typedef struct[Rcp_DnsOverHttps](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_over_https)[Rcp_DnsOverHttps](remote-communication-overview.md) | HTTPS上的DNS配置如果设置，则首选由DOH dns服务器解析的地址。 |
| typedef enum[Rcp_PathPreference](remote-communication-overview.md)[Rcp_PathPreference](remote-communication-overview.md) | 请求路径首选项。 |
| typedef struct[Rcp_TransferConfiguration](_rcp___transfer_configuration.md)[Rcp_TransferConfiguration](remote-communication-overview.md) | 传输配置。 |
| typedef struct[Rcp_InfoToCollect](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___info_to_collect)[Rcp_InfoToCollect](remote-communication-overview.md) | 指定要收集的请求处理事件。可以通过响应对象检查收集的事件。 |
| typedef struct[Rcp_TracingConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___tracing_configuration)[Rcp_TracingConfiguration](remote-communication-overview.md) | 请求追踪配置。 |
| typedef enum[Rcp_ProxyType](remote-communication-overview.md)[Rcp_ProxyType](remote-communication-overview.md) | 代理类型。用于区分不同的代理配置。 |
| typedef struct[Rcp_ProxyConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___proxy_configuration)[Rcp_ProxyConfiguration](remote-communication-overview.md) | 代理配置。 |
| typedef struct[Rcp_DnsConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_configuration)[Rcp_DnsConfiguration](remote-communication-overview.md) | DNS解析配置。 |
| typedef struct[Rcp_Configuration](_rcp___configuration.md)[Rcp_Configuration](remote-communication-overview.md) | 请求配置。 |
| typedef struct[Rcp_TransferRange](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___transfer_range)[Rcp_TransferRange](remote-communication-overview.md) | HTTP传输范围。该设置将转换为HTTP Range标头。具有范围标头的HTTP请求要求服务器仅发送回HTTP响应的一部分。 |
| typedef struct[Rcp_RequestCookies](remote-communication-overview.md)[Rcp_RequestCookies](remote-communication-overview.md) | 请求Cookie。 |
| typedef struct[Rcp_Request](_rcp___request.md)[Rcp_Request](remote-communication-overview.md) | 网络请求。 |
| typedef struct[Rcp_RequestCookieEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_cookie_entry)[Rcp_RequestCookieEntry](remote-communication-overview.md) | 描述请求的所有Cookie键值对。 |
| typedef enum[Rcp_StatusCode](remote-communication-overview.md)[Rcp_StatusCode](remote-communication-overview.md) | 请求响应的状态码。 |
| typedef enum[Rcp_DebugEvent](remote-communication-overview.md)[Rcp_DebugEvent](remote-communication-overview.md) | 描述调试信息的事件类型。 |
| typedef struct[Rcp_DebugInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___debug_info)[Rcp_DebugInfo](remote-communication-overview.md) | 描述存储在[Rcp_Response](_rcp___response.md)中的调试信息的结构。 |
| typedef struct[Rcp_CookieAttributes](remote-communication-overview.md)[Rcp_CookieAttributes](remote-communication-overview.md) | 描述[Rcp_Response](_rcp___response.md)中Cookie属性的类型。 |
| typedef struct[Rcp_CookieAttributeEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___cookie_attribute_entry)[Rcp_CookieAttributeEntry](remote-communication-overview.md) | 响应Cookie属性条目。 |
| typedef struct[Rcp_ResponseCookies](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_cookies)[Rcp_ResponseCookies](remote-communication-overview.md) | 响应Cookie。 |
| typedef struct[Rcp_TimeInfo](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___time_info)[Rcp_TimeInfo](remote-communication-overview.md) | 响应计时信息。 |
| typedef struct[Rcp_Response](_rcp___response.md)[Rcp_Response](remote-communication-overview.md) | 网络请求的响应。 |
| typedef void(*[Rcp_ResponseCallback](remote-communication-overview.md)) (void *usrCtx,[Rcp_Response](_rcp___response.md)*response, uint32_t errCode) | 响应回调函数指针。 |
| typedef struct[Rcp_ResponseCallbackObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_callback_object)[Rcp_ResponseCallbackObject](remote-communication-overview.md) | 响应回调结构体。 |
| typedef struct[Rcp_RequestHandler](remote-communication-overview.md)[Rcp_RequestHandler](remote-communication-overview.md) | 与[Rcp_Interceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___interceptor)关联的异步处理器。 |
| typedef struct[Rcp_SyncRequestHandler](remote-communication-overview.md)[Rcp_SyncRequestHandler](remote-communication-overview.md) | 与[Rcp_SyncInterceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___sync_interceptor)关联的同步处理器。 |
| typedef struct[Rcp_Interceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___interceptor)[Rcp_Interceptor](remote-communication-overview.md) | 异步拦截器。 |
| typedef struct[Rcp_SyncInterceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___sync_interceptor)[Rcp_SyncInterceptor](remote-communication-overview.md) | 同步拦截器。 |
| typedef struct[Rcp_InterceptorArray](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___interceptor_array)[Rcp_InterceptorArray](remote-communication-overview.md) | 异步拦截器数组。 |
| typedef struct[Rcp_SyncInterceptorArray](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___sync_interceptor_array)[Rcp_SyncInterceptorArray](remote-communication-overview.md) | 同步拦截器数组。 |
| typedef enum[Rcp_SessionType](remote-communication-overview.md)[Rcp_SessionType](remote-communication-overview.md) | 会话类型。 |
| typedef struct[Rcp_Session](remote-communication-overview.md)[Rcp_Session](remote-communication-overview.md) | 会话。 |
| typedef struct[Rcp_SessionListener](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_listener)[Rcp_SessionListener](remote-communication-overview.md) | 关闭或取消会话事件的回调函数。 |
| typedef struct[Rcp_ConnectionConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___connection_configuration)[Rcp_ConnectionConfiguration](remote-communication-overview.md) | 连接配置。 |
| typedef struct[Rcp_SessionConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_configuration)[Rcp_SessionConfiguration](remote-communication-overview.md) | 会话配置。 |
| typedef struct[Rcp_OnBinaryReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_binary_receive_callback)[Rcp_OnBinaryReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_binary_receive_callback) | 响应的二进制数据接收回调函数。 |
| typedef size_t(*[Rcp_OnBinaryReceiveCallbackFunc](remote-communication-overview.md)) (void *usrObject,[Rcp_Buffer](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___buffer)*buffer) | 二进制数据接收回调函数指针。 |
#### 枚举
| 名称 | 描述 |
| --- | --- |
| [Rcp_FormValueType](remote-communication-overview.md){RCP_FORM_VALUE_TYPE_INT32, RCP_FORM_VALUE_TYPE_INT64, RCP_FORM_VALUE_TYPE_BOOL, RCP_FORM_VALUE_TYPE_STRING,RCP_FORM_VALUE_TYPE_DOUBLE} | 表单值类型。 |
| [Rcp_ContentOrPathOrCallbackType](remote-communication-overview.md){ RCP_FILE_VALUE_TYPE_CONTENT, RCP_FILE_VALUE_TYPE_PATH, RCP_FILE_VALUE_TYPE_CALLBACK} | 回调的内容、路径或类型。用于区分[Rcp_ContentOrPathOrCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___content_or_path_or_callback)中使用的数据。 |
| [Rcp_MultipartValueType](remote-communication-overview.md){ RCP_TYPE_FORM_FIELD_VALUE, RCP_TYPE_FORM_FIELD_FILE_VALUE } | 多部分值类型。用于区分[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)中使用的数据。 |
| [Rcp_ContentType](remote-communication-overview.md){ RCP_CONTENT_TYPE_STRING, RCP_CONTENT_TYPE_FORM, RCP_CONTENT_TYPE_MULTIPARTFORM, RCP_CONTENT_TYPE_GETCALLBACK } | 内容类型。用于区分[Rcp_RequestContent](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_content)中使用的数据。 |
| [Rcp_AuthenticationType](remote-communication-overview.md){ RCP_AUTHENTICATION_AUTO, RCP_AUTHENTICATION_BASIC, RCP_AUTHENTICATION_NTLM, RCP_AUTHENTICATION_DIGEST } | 枚举类型。服务器的身份验证类型。如果未设置，请与服务器协商。 |
| [Rcp_ExclusionsValueType](remote-communication-overview.md){ RCP_EXCLUSION_USE_URL_ARRAY, RCP_EXCLUSION_USE_CALLBACK } | 代理排除中使用的数据类型. 用于区分[Rcp_Exclusions](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___exclusions)中使用的数据。 |
| [Rcp_CertType](remote-communication-overview.md){ RCP_CERT_PEM, RCP_CERT_DER, RCP_CERT_P12 } | 客户端证书类型。 |
| [Rcp_RemoteValidationType](remote-communication-overview.md){ RCP_REMOTE_VALIDATION_SYSTEM, RCP_REMOTE_VALIDATION_SKIP, RCP_REMOTE_VALIDATION_CERTIFICATE_AUTHORITY } | 远程验证类型。 |
| [Rcp_ProxyTunnelMode](remote-communication-overview.md){ RCP_PROXY_TUNNEL_AUTO, RCP_PROXY_TUNNEL_ALWAYS } | 用于控制何时创建代理隧道。 隧道或隧道传输意味着向代理发送HTTP CONNECT请求，要求它连接到特定端口号上的远程主机，然后流量只是通过代理。“auto”表示为HTTPS创建隧道。“always”表示始终创建隧道。 |
| [Rcp_DnsRuleType](remote-communication-overview.md){ RCP_DNS_RULE_DNS_SERVERS, RCP_DNS_RULE_STATIC, RCP_DNS_RULE_DYNAMIC } | DNS规则类型。用于区分[Rcp_DnsRule](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___dns_rule)中使用的dns规则类型。 |
| [Rcp_PathPreference](remote-communication-overview.md){ RCP_PATH_PREFERENCE_AUTO, RCP_PATH_PREFERENCE_WIFI, RCP_PATH_PREFERENCE_CELLULAR } | 请求路径首选项。 |
| [Rcp_ProxyType](remote-communication-overview.md){ RCP_PROXY_SYSTEM, RCP_PROXY_CUSTOM, RCP_PROXY_NO_PROXY } | 代理类型。用于区分不同的代理配置。 |
| [Rcp_StatusCode](remote-communication-overview.md){RCP_NONE = 0, RCP_OK = 200, RCP_CREATED, RCP_ACCEPTED,RCP_NOT_AUTHORITATIVE, RCP_NO_CONTENT, RCP_RESET, RCP_PARTIAL,RCP_MULTI_CHOICE = 300, RCP_MOVED_PERMANENTLY, RCP_MOVED_TEMPORARILY, RCP_SEE_OTHER,RCP_NOT_MODIFIED, RCP_USE_PROXY, RCP_BAD_REQUEST = 400, RCP_UNAUTHORIZED,RCP_PAYMENT_REQUIRED, RCP_FORBIDDEN, RCP_NOT_FOUND, RCP_BAD_METHOD,RCP_NOT_ACCEPTABLE, RCP_PROXY_AUTH, RCP_CLIENT_TIMEOUT, RCP_CONFLICT,RCP_GONE, RCP_LENGTH_REQUIRED, RCP_PRECON_FAILED, RCP_ENTITY_TOO_LARGE,RCP_REQ_TOO_LONG, RCP_UNSUPPORTED_TYPE, RCP_INTERNAL_ERROR = 500, RCP_NOT_IMPLEMENTED,RCP_BAD_GATEWAY, RCP_UNAVAILABLE, RCP_GATEWAY_TIMEOUT, RCP_VERSION} | 请求响应的状态码。 |
| [Rcp_DebugEvent](remote-communication-overview.md){RCP_DEBUG_EVENT_TEXT, RCP_DEBUG_EVENT_HEADER_IN, RCP_DEBUG_EVENT_HEADER_OUT, RCP_DEBUG_EVENT_DATA_IN,RCP_DEBUG_EVENT_DATA_OUT, RCP_DEBUG_EVENT_SSL_DATA_IN, RCP_DEBUG_EVENT_SSL_DATA_OUT} | 描述调试信息的事件类型。 |
| [Rcp_SessionType](remote-communication-overview.md){ RCP_SESSION_TYPE_HTTP = 0, RCP_SESSION_TYPE_MAX = 100} | 会话类型。 |
#### 函数
| 名称 | 描述 |
| --- | --- |
| [Rcp_Form](remote-communication-overview.md)*[HMS_Rcp_CreateForm](remote-communication-overview.md)(void) | 创建一个简单表单。 |
| void[HMS_Rcp_DestroyForm](remote-communication-overview.md)([Rcp_Form](remote-communication-overview.md)*form) | 销毁一个简单表单。 |
| uint32_t[HMS_Rcp_SetFormValue](remote-communication-overview.md)([Rcp_Form](remote-communication-overview.md)*form, const char *key, const[Rcp_FormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_value)*value) | 设置简单表单的键值对。 |
| [Rcp_FormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___form_field_value)*[HMS_Rcp_GetFormValue](remote-communication-overview.md)([Rcp_Form](remote-communication-overview.md)*form, const char *key) | 通过键获取一个简单表单的对应值。 |
| [Rcp_MultipartForm](remote-communication-overview.md)*[HMS_Rcp_CreateMultipartForm](remote-communication-overview.md)(void) | 创建一个多部分表单。 |
| void[HMS_Rcp_DestroyMultipartForm](remote-communication-overview.md)([Rcp_MultipartForm](remote-communication-overview.md)*multipartForm) | 销毁一个多部分表单。 |
| uint32_t[HMS_Rcp_SetMultipartFormValue](remote-communication-overview.md)([Rcp_MultipartForm](remote-communication-overview.md)*multipartForm, const char *key, const[Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)*value) | 设置多部分表单的键值对。 |
| [Rcp_MultipartFormFieldValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___multipart_form_field_value)*[HMS_Rcp_GetMultipartFormValue](remote-communication-overview.md)([Rcp_MultipartForm](remote-communication-overview.md)*multipartForm, const char *key) | 通过键获取多部分表单的值。 |
| [Rcp_Headers](remote-communication-overview.md)*[HMS_Rcp_CreateHeaders](remote-communication-overview.md)(void) | 为请求或响应创建标头。 |
| void[HMS_Rcp_DestroyHeaders](remote-communication-overview.md)([Rcp_Headers](remote-communication-overview.md)*headers) | 销毁请求或响应的标头。 |
| uint32_t[HMS_Rcp_SetHeaderValue](remote-communication-overview.md)([Rcp_Headers](remote-communication-overview.md)*headers, const char *name, const char *value) | 设置请求或响应头的键值对。 |
| [Rcp_HeaderValue](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_value)*[HMS_Rcp_GetHeaderValue](remote-communication-overview.md)([Rcp_Headers](remote-communication-overview.md)*headers, const char *name) | 通过键获取请求或响应头的值。 |
| [Rcp_HeaderEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_entry)*[HMS_Rcp_GetHeaderEntries](remote-communication-overview.md)([Rcp_Headers](remote-communication-overview.md)*headers) | 获取请求或响应头的所有键值对。 |
| void[HMS_Rcp_DestroyHeaderEntries](remote-communication-overview.md)([Rcp_HeaderEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___header_entry)*headerEntry) | 销毁[HMS_Rcp_GetHeaderEntries](remote-communication-overview.md)中获取的所有键值对。 |
| [Rcp_Request](_rcp___request.md)*[HMS_Rcp_CreateRequest](remote-communication-overview.md)(const char *url) | 创建请求。 |
| void[HMS_Rcp_DestroyRequest](remote-communication-overview.md)([Rcp_Request](_rcp___request.md)*request) | 销毁请求。 |
| [Rcp_RequestCookies](remote-communication-overview.md)*[HMS_Rcp_CreateRequestCookies](remote-communication-overview.md)(void) | 创建空的请求Cookie。 |
| void[HMS_Rcp_DestroyRequestCookies](remote-communication-overview.md)([Rcp_RequestCookies](remote-communication-overview.md)*cookies) | 销毁请求Cookie。 |
| uint32_t[HMS_Rcp_SetRequestCookieValue](remote-communication-overview.md)([Rcp_RequestCookies](remote-communication-overview.md)*cookies, const char *name, const char *value) | 设置请求Cookie。 |
| char *[HMS_Rcp_GetRequestCookieValue](remote-communication-overview.md)([Rcp_RequestCookies](remote-communication-overview.md)*cookies, const char *name) | 通过名称获取请求Cookie的值。 |
| [Rcp_RequestCookieEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_cookie_entry)*[HMS_Rcp_GetRequestCookieEntries](remote-communication-overview.md)([Rcp_RequestCookies](remote-communication-overview.md)*cookies) | 获取请求Cookie中的所有键值对。 |
| void[HMS_Rcp_DestroyRequestCookieEntries](remote-communication-overview.md)([Rcp_RequestCookieEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___request_cookie_entry)*cookieEntry) | 销毁从[HMS_Rcp_GetRequestCookieValue](remote-communication-overview.md)获取的所有与请求Cookie相关的键值对。 |
| const char *[HMS_Rcp_GetResponseCookieAttrValue](remote-communication-overview.md)([Rcp_CookieAttributes](remote-communication-overview.md)*cookieAttributes, const char *name) | 通过名称获取Cookie属性的值。 |
| [Rcp_CookieAttributeEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___cookie_attribute_entry)*[HMS_Rcp_GetResponseCookieAttrEntries](remote-communication-overview.md)([Rcp_CookieAttributes](remote-communication-overview.md)*cookieAttributes) | 在[Rcp_CookieAttributes](remote-communication-overview.md)中获取所有响应Cookie属性。 |
| void[HMS_Rcp_DestroyResponseCookieAttrEntries](remote-communication-overview.md)([Rcp_CookieAttributeEntry](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___cookie_attribute_entry)*entries) | 销毁响应Cookie属性。 |
| uint32_t[HMS_Rcp_CallNextRequestHandler](remote-communication-overview.md)([Rcp_Request](_rcp___request.md)*request, const[Rcp_RequestHandler](remote-communication-overview.md)*next, const[Rcp_ResponseCallbackObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_callback_object)*responseCallback) | 在拦截器[Rcp_Interceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___interceptor)的函数中可以调用下一个拦截器或defaultHandler。 |
| [Rcp_Response](_rcp___response.md)*[HMS_Rcp_CallNextSyncRequestHandler](remote-communication-overview.md)([Rcp_Request](_rcp___request.md)*request, const[Rcp_SyncRequestHandler](remote-communication-overview.md)*next, uint32_t *errCode) | 在拦截器[Rcp_SyncInterceptor](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___sync_interceptor)的函数中可以调用下一个拦截器或默认处理器。 |
| [Rcp_Session](remote-communication-overview.md)*[HMS_Rcp_CreateSession](remote-communication-overview.md)(const[Rcp_SessionConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_configuration)*configuration, uint32_t *errCode) | 创建会话。 |
| const char *[HMS_Rcp_GetSessionId](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)*session) | 获取会话ID。 |
| const[Rcp_SessionConfiguration](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___session_configuration)*[HMS_Rcp_GetSessionConfiguration](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)*session) | 获取会话配置。 |
| [Rcp_Response](_rcp___response.md)*[HMS_Rcp_FetchSync](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)*session,[Rcp_Request](_rcp___request.md)*request, uint32_t *errCode) | 发送同步请求并获取响应。 |
| uint32_t[HMS_Rcp_Fetch](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)*session,[Rcp_Request](_rcp___request.md)*request, const[Rcp_ResponseCallbackObject](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___response_callback_object)*responseCallback) | 发送异步请求并获取响应。 |
| uint32_t[HMS_Rcp_CancelRequest](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)*session, const[Rcp_Request](_rcp___request.md)*request) | 取消一个请求。 |
| uint32_t[HMS_Rcp_CancelSession](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)*session) | 取消会话。 |
| uint32_t[HMS_Rcp_CloseSession](remote-communication-overview.md)([Rcp_Session](remote-communication-overview.md)**session) | 关闭会话。 |
| uint32_t[HMS_Rcp_SetRequestOnBinaryDataRecvCallback](remote-communication-overview.md)([Rcp_Request](_rcp___request.md)*request,[Rcp_OnBinaryReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_binary_receive_callback)onBinaryReceiveCallback) | 为请求设置流式接收二进制数据的回调函数。该回调函数与[Rcp_OnDataReceiveCallback](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/_rcp___on_data_receive_callback)功能一致，功能上可以包含字符数据和二进制数据。 |