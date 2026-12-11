# Interface (Macro)

Macro继承自MacroQuery,提供使能微距能力的接口。

## 模块信息

- 本模块首批接口从API version 10开始支持
- 本Interface首批接口从API version 19开始支持
- 元服务API:从API version 19开始,该接口支持在元服务中使用
- 系统能力:SystemCapability.Multimedia.Camera.Core

## 导入模块

```typescript
import { camera } from '@kit.CameraKit';
```

## enableMacro19+

enableMacro(enabled: boolean): void

使能当前的微距能力。

**参数**:

| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| enabled | boolean | 是 | 是否开启微距能力。true表示开启微距能力,false表示关闭微距能力。 |

**使用要求**:
- 使用该接口前,需要先通过isMacroSupported接口查询当前设备是否支持微距能力
- 需要在Session.commitConfig之后调用
- Session必须处于正常状态

**错误码**:

| 错误码ID | 错误信息 |
| --- | --- |
| 7400102 | Operation not allowed. |
| 7400103 | Session not config. |

错误码详细信息请参考 [Camera错误码](errorcode-camera.md) 。

**错误处理**:

```typescript
try {
  photoSession.enableMacro(true);
  console.info('Macro enabled successfully');
} catch (error) {
  let err = error as BusinessError;
  switch (err.code) {
    case 7400102:
      console.error('Operation not allowed');
      break;
    case 7400103:
      console.error('Session not config');
      break;
    default:
      console.error(`Unknown error: ${err.code}`);
  }
}
```

**示例代码**:

```typescript
function enableMacro(photoSession: camera.PhotoSession): void {
  let isSupported: boolean = photoSession.isMacroSupported();
  if (isSupported) {
    photoSession.enableMacro(true);
  }
}
```

**最佳实践**:
- 开启前必须查询支持情况(isMacroSupported)
- 查询结果为false时不应强制开启
- 捕获所有可能的错误码并提供友好提示
- 提供降级方案给不支持设备

## 继承关系

Macro继承自 [MacroQuery](arkts-apis-camera-macroquery.md) 接口,因此也支持isMacroSupported方法。

## 相关接口

- [MacroQuery接口](arkts-apis-camera-macroquery.md) - 查询微距能力
- [PhotoSession接口](arkts-apis-camera-photosession.md) - 普通拍照会话类
- [Camera错误码](errorcode-camera.md) - 错误码详细说明