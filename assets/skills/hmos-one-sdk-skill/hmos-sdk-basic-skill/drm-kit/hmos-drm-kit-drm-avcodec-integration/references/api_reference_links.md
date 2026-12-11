# DRM Kit API参考文档链接

本文档汇总了基于AVCodec播放DRM节目所需的所有API参考文档链接。

## 开发指南

| 文档名称 | 在线链接 | 说明 |
|----------|----------|------|
| DRM Kit开发指南(C/C++) | drm-c-dev-guide.md | DRM Kit完整开发流程指南 |
| 基于AVCodec播放DRM节目(C/C++) | drm-avcodec-integration.md | AVCodec集成DRM播放的具体指南 |
| 媒体数据解析 | https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/audio-video-demuxer | 获取DRM信息的媒体数据解析指南 |
| 音频解码开发指南 | https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/audio-decoding | 音频解码开发指南 |
| 视频解码开发指南 | https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/video-decoding | 视频解码开发指南(Surface/Buffer模式) |

## C API参考

| 文档名称 | 在线链接 | 说明 |
|----------|----------|------|
| Drm模块 | capi-drm.md | DRM模块概述和文件汇总 |
| native_drm_common.h | capi-native-drm-common-h.md | DRM数据类型定义 |
| native_drm_err.h | capi-native-drm-err-h.md | DRM错误码定义 |
| native_mediakeysystem.h | capi-native-mediakeysystem-h.md | MediaKeySystem API定义 |
| native_mediakeysession.h | capi-native-mediakeysession-h.md | MediaKeySession API定义 |

## 结构体参考

| 结构体名称 | 在线链接 | 说明 |
|------------|----------|------|
| DRM_MediaKeyRequestInfo | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-mediakeyrequestinfo | 媒体密钥请求信息 |
| DRM_MediaKeyRequest | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-mediakeyrequest | 媒体密钥请求 |
| DRM_MediaKeySystemDescription | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-mediakeysystemdescription | DRM方案名称和UUID列表 |
| DRM_MediaKeySystemInfo | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-mediakeysysteminfo | 加密媒体内容的DRM信息 |
| DRM_PsshInfo | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-psshinfo | PSSH信息 |
| DRM_MediaKeyStatus | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-mediakeystatus | 媒体密钥状态 |
| DRM_KeysInfo | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-keysinfo | 媒体密钥信息 |
| DRM_OfflineMediakeyIdArray | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-offlinemediakeyidarray | 离线媒体密钥ID数组 |
| DRM_Statistics | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-drm-statistics | MediaKeySystem度量信息 |
| MediaKeySystem | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-mediakeysystem | MediaKeySystem结构 |
| MediaKeySession | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-mediakeysession | MediaKeySession结构 |
| OH_MediaKeySession_Callback | https://developer.huawei.com/consumer/cn/doc/harmonyos-references/capi-drm-oh-mediakeysession-callback | MediaKeySession回调结构 |

## 错误码参考

| 文档名称 | 在线链接 | 说明 |
|----------|----------|------|
| DRM错误码 | errorcode-drm.md | DRM模块特有错误码说明 |

## 枚举类型

| 枚举名称 | 说明 |
|----------|------|
| DRM_EventType | 监听事件类型(EVENT_PROVISION_REQUIRED/EVENT_KEY_REQUIRED/EVENT_KEY_EXPIRED等) |
| DRM_ContentProtectionLevel | 内容保护级别(SW_CRYPTO/HW_CRYPTO/ENHANCED_HW_CRYPTO/MAX) |
| DRM_MediaKeyType | 媒体密钥类型(ONLINE/OFFLINE) |
| DRM_MediaKeyRequestType | 媒体密钥请求类型(INITIAL/RENEWAL/RELEASE/UPDATE等) |
| DRM_OfflineMediaKeyStatus | 离线媒体密钥状态(USABLE/INACTIVE) |
| DRM_CertificateStatus | 设备DRM证书状态(PROVISIONED/NOT_PROVISIONED/EXPIRED/INVALID/UNAVAILABLE) |

## 宏定义常量

| 常量名称 | 值 | 说明 |
|----------|-----|------|
| MAX_INIT_DATA_LEN | 2048 | 初始化数据最大长度 |
| MAX_MIMETYPE_LEN | 64 | mimeType最大长度 |
| MAX_MEDIA_KEY_REQUEST_DATA_LEN | 8192 | 媒体密钥请求数据最大长度 |
| MAX_DEFAULT_URL_LEN | 2048 | URL最大长度 |
| MAX_PSSH_DATA_LEN | 2048 | PSSH数据最大长度 |
| MAX_MEDIA_KEY_SYSTEM_NUM | 8 | MediaKeySystem最大数量 |
| DRM_UUID_LEN | 16 | DRM方案UUID长度 |