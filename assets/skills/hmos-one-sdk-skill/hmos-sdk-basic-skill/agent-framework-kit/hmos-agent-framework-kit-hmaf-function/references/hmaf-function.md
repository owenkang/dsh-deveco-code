# 通过Function组件拉起智能体
---
# 通过Function组件拉起智能体
#### 场景介绍
-
Function组件分为图标组件和按钮组件，无标题时默认显示图标组件，有标题时默认显示按钮组件。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d1/v3/E6fTNprmRMWrj1hnaik40Q/zh-cn_image_0000002659221197.png?HW-CC-KV=V1&HW-CC-Date=20260701T105325Z&HW-CC-Expire=86400&HW-CC-Sign=80463E9B7A3422DDEB360ED537F011346185D8EA63DB30D9267AFBC95E49A3AC)
-
Function图标组件效果：综合型入口。不带用户意图，可作为应用内智能体主入口。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/99/v3/W1cYtNIuSeyNTuOkeaIhSw/zh-cn_image_0000002628702008.png?HW-CC-KV=V1&HW-CC-Date=20260701T105325Z&HW-CC-Expire=86400&HW-CC-Sign=20A6922D24BE93461346147F7FFC27D992BFB74195AF6FAB8CBE92DCD72201D1)
-
Function按钮组件：允许应用自定义功能描述的组件。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9b/v3/RqoW5kTQRgyS4bvLZCSeNA/zh-cn_image_0000002659101237.png?HW-CC-KV=V1&HW-CC-Date=20260701T105325Z&HW-CC-Expire=86400&HW-CC-Sign=6897AC853D5E4F9A789DF178855204F1B6789AD08751E2165EFB980062FB11BC)
#### 开发前准备
-
开发智能体，具体请参见 [开发Agent](https://developer.huawei.com/consumer/cn/doc/service/developing-intelligent-agents-0000002435989592) 。
-
关联应用，具体请参见 [关联应用](https://developer.huawei.com/consumer/cn/doc/service/related-applications-0000002437785706) 。
-
确保已在终端设备上登录华为账号，并且处于联网状态。
#### 开发步骤
1.
从项目根目录进入/src/main/ets/pages/Index.ets文件，将FunctionComponent及相关其它类引入到工程。
```typescript
import { FunctionComponent, FunctionController } from '@kit.AgentFrameworkKit';
import { BusinessError } from '@kit.BasicServicesKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { common } from '@kit.AbilityKit';
```
2.
（可选）可以在组件加载前通过 [isAgentSupport](hmaf-function-component.md) 来判断当前的agentId是否可用，若agentId有效且Agent功能支持时再加载组件。
```typescript
@State isAgentSupport: boolean = false;
  aboutToAppear() {
     this.checkAgentSupport()
  }
  async checkAgentSupport() {
    try {
      let context = this.getUIContext()?.getHostContext() as common.UIAbilityContext;
      this.isAgentSupport = await this.controller.isAgentSupport(context, this.agentId)
    } catch (err) {
      hilog.error(0x0001, 'AgentExample', `err code: ${err.code}, message: ${err.message}`)
    }
  }
  build() {
    Column() {
      if (this.isAgentSupport) {
        FunctionComponent({
          agentId: this.agentId,
          onError: (err: BusinessError) => {
            hilog.error(0x0001, 'AgentExample', `err: ${JSON.stringify(err)}, message: ${err.message}`);
          },
          options: {
              title: '智能创建',
              queryText: '创建一个新的模式'
          }
        })
      }
    }
  }
```
3.
构建一个简单配置的页面，在页面中引入FunctionComponent组件，并传入对应的参数。其中agentId、onError是必填参数。其他可选参数可参见 [FunctionComponent（功能组件）](hmaf-function-component.md) 。Function组件布局可参考 [组件布局](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/arkts-layout-development) 。
```typescript
@Entry
@Component
export struct AgentExample {
  private controller: FunctionController = new FunctionController();
  private agentId: string = 'agentproxy65481da1fa2293a8482d45'; // 智能体对应的agentId，由小艺智能体平台在创建智能体时指定
  build() {
    Column() {
      FunctionComponent({
        agentId: this.agentId,
        onError: (err: BusinessError) => {
          hilog.error(0x0001, 'AgentExample', `err: ${JSON.stringify(err)}, message: ${err.message}`);
        },
        options: {
          title: '',
          queryText: ''
        },
        controller: this.controller
      })
    }
  }
}
```
4.
添加订阅事件。
```typescript
aboutToAppear() {
     this.initListeners();
  }
  initListeners() {
    this.controller?.on('agentDialogOpened', this.onAgentOpenedCallback);
    this.controller?.on('agentDialogClosed', this.onAgentClosedCallback);
  }
  onAgentOpenedCallback = () => {
    hilog.info(0x0001, 'AgentExample', 'agent dialog opened callback');
  };
  onAgentClosedCallback = () => {
    hilog.info(0x0001, 'AgentExample', 'agent dialog closed callback');
  };
  aboutToDisappear() {
    this.controller?.off('agentDialogOpened');
    this.controller?.off('agentDialogClosed');
  }
  build() {
    Column() {
      FunctionComponent({
        agentId: this.agentId,
        onError: (err: BusinessError) => {
          hilog.error(0x0001, 'AgentExample', `err: ${JSON.stringify(err)}, message: ${err.message}`);
        },
        controller: this.controller
      })
    }
  }
```
#### 开发实例
点击按钮，打开智能体对话框。
```typescript
import { BusinessError } from '@kit.BasicServicesKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import {
  FunctionComponent,
  FunctionController
} from '@kit.AgentFrameworkKit';
@Entry
@Component
export struct AgentExample {
  private controller: FunctionController = new FunctionController();
  private agentId: string = 'agentproxy65481da1fa2293a8482d45';
  aboutToAppear() {
    this.initListeners();
  }
  initListeners() {
    this.controller?.on('agentDialogOpened', this.onAgentOpenedCallback);
    this.controller?.on('agentDialogClosed', this.onAgentClosedCallback);
  }
  onAgentOpenedCallback = () => {
    hilog.info(0x0001, 'AgentExample', 'agent dialog opened callback');
  };
  onAgentClosedCallback = () => {
    hilog.info(0x0001, 'AgentExample', 'agent dialog closed callback');
  };
  aboutToDisappear() {
    this.controller?.off('agentDialogOpened');
    this.controller?.off('agentDialogClosed');
  }
  build() {
    Column() {
      FunctionComponent({
        agentId: this.agentId,
        onError: (err: BusinessError) => {
          hilog.error(0x0001, 'AgentExample', `err: ${JSON.stringify(err)}, message: ${err.message}`);
        },
        options: {
          title: '智能创建',
          queryText: '创建一个新的情景',
          isShowShadow: true
        },
        controller: this.controller
      })
    }
  }
}
```