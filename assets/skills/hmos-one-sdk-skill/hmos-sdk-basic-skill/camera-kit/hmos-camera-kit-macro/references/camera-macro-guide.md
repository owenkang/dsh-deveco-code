# 微距能力设置(ArkTS)

从API version 19开始,支持设置微距能力。微距能力是指通过光学设计与算法优化,实现近距离对焦并清晰捕捉微小物体细节的相机功能。

## 开发步骤

详细的API说明请参考 [Camera](arkts-apis-camera.md) 。

### 1. 导入camera接口

导入相机相关的属性和方法:

```typescript
import { camera } from '@kit.CameraKit';
import { BusinessError } from '@kit.BasicServicesKit';
```

### 2. 查询设备是否支持微距能力

通过 [isMacroSupported](arkts-apis-camera-macroquery.md) 接口,查询当前设备是否支持微距能力:

```typescript
let isSupported: boolean = photoSession.isMacroSupported();
```

**说明**:
- 需要在CaptureSession.commitConfig之后调用
- 返回true表示设备支持微距能力
- 返回false表示设备不支持微距能力

### 3. 开启或关闭微距能力

通过 [enableMacro](arkts-apis-camera-macro.md) 接口,开启或关闭微距能力:

```typescript
function EnableMacro(photoSession: camera.PhotoSession): void {
  let isSupported: boolean = photoSession.isMacroSupported();
  if (isSupported) {
    photoSession.enableMacro(true);
  }
}
```

**参数说明**:
- enabled=true:开启微距能力
- enabled=false:关闭微距能力

**前置条件**:
- 需要先通过isMacroSupported查询设备支持情况
- 需要Session已完成配置(commitConfig已调用)

## 状态监听

从API version 20开始,支持监听微距能力是否发生改变。

注册macroStatusChanged事件监听微距能力变化,事件监听可参考 [on('macroStatusChanged')](arkts-apis-camera-photosession.md) :

```typescript
function callback(err: BusinessError, macroStatus: boolean): void {
  if (err !== undefined && err.code !== 0) {
    console.error(`Callback Error, errorCode: ${err.code}`);
    return;
  }
  console.info(`Macro state: ${macroStatus}`);
}

// 注册回调函数
function registerMacroStatusChanged(photoSession: camera.PhotoSession): void {
  photoSession.on('macroStatusChanged', callback);
}

// 解注册
function unregisterMacroStatusChanged(photoSession: camera.PhotoSession): void {
  photoSession.off('macroStatusChanged');
}
```

**注意事项**:
- 不要在on监听的回调方法里调用off注销回调
- callback参数:err(BusinessError),macroStatus(boolean)
- macroStatus=true表示微距已开启
- macroStatus=false表示微距已关闭

## 相关文档

- [Camera API参考](arkts-apis-camera.md)
- [MacroQuery接口](arkts-apis-camera-macroquery.md)
- [Macro接口](arkts-apis-camera-macro.md)
- [PhotoSession接口](arkts-apis-camera-photosession.md)
- [Camera错误码](errorcode-camera.md)