# API Reference - 用户认证服务

## 概述

发起用户身份认证请求并获取认证结果,支持人脸/指纹/锁屏口令单一或组合认证,挑战值最大32字节,认证可信等级ATL1-ATL4,适用于支付、登录、设备解锁场景。通过统一用户认证控件完成身份认证交互,并获取认证结果。

## 核心API (ArkTS)

### userAuth.getUserAuthInstance(authParam: AuthParam, widgetParam: WidgetParam): UserAuthInstance

获取认证实例。

| 参数 | 类型 | 说明 |
|------|------|------|
| authParam | AuthParam | 认证参数,包含挑战值、认证类型、认证可信等级 |
| widgetParam | WidgetParam | 认证控件界面参数 |
| 返回值 | UserAuthInstance | 认证实例 |

### UserAuthInstance.start(): void

启动认证流程。

### UserAuthInstance.on(type: 'result', callback: AuthResultCallback): void

监听认证结果回调。

## AuthParam 参数说明

| 参数 | 类型 | 说明 |
|------|------|------|
| challenge | Uint8Array | 挑战值,最大32字节 |
| authType | AuthType[] | 认证类型:FACE/FINGERPRINT/PIN,支持组合 |
| authTrustLevel | AuthTrustLevel | 认证可信等级:ATL1/ATL2/ATL3/ATL4 |

## 认证类型

- 人脸认证 (FACE)
- 指纹认证 (FINGERPRINT)
- 锁屏口令认证 (PIN)
- 组合认证:支持多种认证方式组合

## 认证可信等级

- ATL1: 最低可信等级
- ATL2: 较低可信等级
- ATL3: 较高可信等级
- ATL4: 最高可信等级
