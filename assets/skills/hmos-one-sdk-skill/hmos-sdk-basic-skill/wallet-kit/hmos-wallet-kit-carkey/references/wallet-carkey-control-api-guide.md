# 车控
---
# 车控
数字车钥匙开通完成后，车主APP可以通过车控指令远程控制车辆的开门等操作。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/59/v3/lnmyfHLgS82IOOEUMk36Vw/zh-cn_image_0000002659221193.png?HW-CC-KV=V1&HW-CC-Date=20260701T105322Z&HW-CC-Expire=86400&HW-CC-Sign=2C0CBFD72430876A10F874E288F59B72B11DBB77F34790D716E575D17D9BDD20)
典型的交互流程如下:
-
通过 [queryICCEConnectionState](wallet-walletpass.md) 接口检查车控蓝牙的连接状态，如果未连接则使用 [startICCEConnection](wallet-walletpass.md) 主动连接。
-
通过 [registerICCEListener](wallet-walletpass.md) 注册监听，接收华为钱包发送的消息。
-
车主APP可以通过 [sendICCERKEMessage](wallet-walletpass.md) 接口发送车控指令。
-
用户退出数字钥匙车控页面，通过 [unregisterICCEListener](wallet-walletpass.md) 接口取消监听。
#### 开发步骤
1.
车主APP使用 [创建Wallet Kit服务](wallet-preparations.md) 时注册的服务号和 [申请钥匙卡片](wallet-rest-api-carkey.md) 时定义的卡券唯一标识，通过 [queryICCEConnectionState](wallet-walletpass.md) 判断车钥匙的蓝牙链路状态。
```typescript
import { common } from '@kit.AbilityKit';
import { walletPass } from '@kit.WalletKit';
import { BusinessError } from '@kit.BasicServicesKit';
@Entry
@Component
struct Index {
  private walletPassClient: walletPass.WalletPassClient = new walletPass.WalletPassClient(this.getUIContext().getHostContext() as common.UIAbilityContext);
  // 创建Wallet Kit服务时注册的服务号
  private passType: string = '';
  // 申请钥匙卡片时定义的卡券唯一标识
  private serialNumber: string = '';
  async queryICCEConnectionState() {
    let passStr = JSON.stringify({
      passType: this.passType,
      serialNumber: this.serialNumber
    });
    this.walletPassClient.queryICCEConnectionState(passStr).then((result: string) => {
      console.info(`Succeeded in querying ICCEConnectionState, result: ${result}`);
    }).catch((err: BusinessError) => {
      console.error(`Failed to query ICCEConnectionState, code:${err.code}, message:${err.message}`);
    })
  }
  build() {
    // your application UI
  }
}
```
2.
如果 [queryICCEConnectionState](wallet-walletpass.md) 接口返回连接状态connectionState为未配对0时，需要调用 [startICCEConnection](wallet-walletpass.md) 主动创建蓝牙链接。
```typescript
import { common } from '@kit.AbilityKit';
import { walletPass } from '@kit.WalletKit';
import { BusinessError } from '@kit.BasicServicesKit';
@Entry
@Component
struct Index {
  private walletPassClient: walletPass.WalletPassClient = new walletPass.WalletPassClient(this.getUIContext().getHostContext() as common.UIAbilityContext);
  // 创建Wallet Kit服务时注册的服务号
  private passType: string = '';
  // 申请钥匙卡片时定义的卡券唯一标识
  private serialNumber: string = '';
  async startICCEConnection() {
    let passStr = JSON.stringify({
      passType: this.passType,
      serialNumber: this.serialNumber
    });
    this.walletPassClient.startICCEConnection(passStr).then((result: string) => {
      console.info(`Succeeded in starting ICCEConnection, result: ${result}`);
    }).catch((err: BusinessError) => {
      console.error(`Failed to start ICCEConnection, code:${err.code}, message:${err.message}`);
    })
  }
  build() {
    // your application UI
  }
}
```
3.
车主APP通过 [registerICCEListener](wallet-walletpass.md) 注册监听华为钱包发送的消息。
```typescript
import { common } from '@kit.AbilityKit';
import { walletPass } from '@kit.WalletKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { rpc } from '@kit.IPCKit';
class ICCECallBack extends rpc.RemoteObject {
  constructor() {
    super('ICCECallBack');
  }
  async onRemoteMessageRequest(code: number, data: rpc.MessageSequence, reply: rpc.MessageSequence, option: rpc.MessageOption): Promise<boolean> {
    // processing after receiving communication data
    let codeInt = data.readInt();
    return true;
  }
}
@Entry
@Component
struct Index {
  private walletPassClient: walletPass.WalletPassClient = new walletPass.WalletPassClient(this.getUIContext().getHostContext() as common.UIAbilityContext);
  private callback: rpc.RemoteObject | null = null;
  // 创建Wallet Kit服务时注册的服务号
  private passType: string = '';
  // 注册监听的应用名称，一般为包名
  private registerName: string = '';
  async registerICCEListener() {
    let passStr = JSON.stringify({
      passType: this.passType,
      registerName: this.registerName
    });
    this.callback = new ICCECallBack();
    this.walletPassClient.registerICCEListener(passStr, this.callback).then((result: string) => {
      console.info(`Succeeded in registering ICCEListener, result: ${result}`);
    }).catch((err: BusinessError) => {
      console.error(`Failed to register ICCEListener, code:${err.code}, message:${err.message}`);
    })
  }
  build() {
    // your application UI
  }
}
```
4.
车主APP通过 [sendICCERKEMessage](wallet-walletpass.md) 接口发送车控指令。
```typescript
import { common } from '@kit.AbilityKit';
import { walletPass } from '@kit.WalletKit';
import { BusinessError } from '@kit.BasicServicesKit';
@Entry
@Component
struct Index {
  private walletPassClient: walletPass.WalletPassClient = new walletPass.WalletPassClient(this.getUIContext().getHostContext() as common.UIAbilityContext);
  // 创建Wallet Kit服务时注册的服务号
  private passType: string = '';
  // 申请钥匙卡片时定义的卡券唯一标识
  private serialNumber: string = '';
  // 车控指令
  private rkeCommand: string = '';
  async sendICCERKEMessage() {
    let passStr = JSON.stringify({
      passType: this.passType,
      serialNumber: this.serialNumber,
      rkeCommand: this.rkeCommand,
      encryptFlag: '0',
      directionFlag: '1'
    });
    this.walletPassClient.sendICCERKEMessage(passStr).then((result: string) => {
      console.info(`Succeeded in sending ICCERKEMessage, result: ${result}`);
    }).catch((err: BusinessError) => {
      console.error(`Failed to send ICCERKEMessage, code:${err.code}, message:${err.message}`);
    })
  }
  build() {
    // your application UI
  }
}
```
5.
用户退出数字钥匙车控页面，车主APP通过 [unregisterICCEListener](wallet-walletpass.md) 接口取消监听。
```typescript
import { common } from '@kit.AbilityKit';
import { walletPass } from '@kit.WalletKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { rpc } from '@kit.IPCKit';
@Entry
@Component
struct Index {
  private walletPassClient: walletPass.WalletPassClient = new walletPass.WalletPassClient(this.getUIContext().getHostContext() as common.UIAbilityContext);
  private callback: rpc.RemoteObject | null = null;
  // 创建Wallet Kit服务时注册的服务号
  private passType: string = '';
  // 注册监听的应用名称，一般为包名
  private registerName: string = '';
  async unregisterICCEListener() {
    let passStr = JSON.stringify({
      passType: this.passType,
      registerName: this.registerName
    });
    this.walletPassClient.unregisterICCEListener(passStr).then((result: string) => {
      console.info(`Succeeded in unregistering ICCEListener, result: ${result}`);
      this.callback = null;
    }).catch((err: BusinessError) => {
      console.error(`Failed to unregister ICCEListener, code:${err.code}, message:${err.message}`);
    })
  }
  build() {
    // your application UI
  }
}
```
