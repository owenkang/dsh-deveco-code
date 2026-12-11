# StatusBarViewExtensionAbility（状态栏扩展Ability）
---
# StatusBarViewExtensionAbility（状态栏扩展Ability）
StatusBarViewExtensionAbility为状态栏扩展Ability，继承自 [UIExtensionAbility](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-app-ability-uiextensionability) ，用于给应用提供接入状态栏图标左键业务弹窗的能力。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6d/v3/59WynmMnRmSiwAW7dCLQIQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093401Z&HW-CC-Expire=86400&HW-CC-Sign=BB48AE0220886E5172A44ABB9709D8CCFF5786290BA8C368F9FA57B0B8DD12CF)
- 本模块接口仅可在Stage模型下使用。
**系统能力：** SystemCapability.PCService.StatusBarManager
**起始版本：** 5.0.0(12)
#### 导入模块
```typescript
import { StatusBarViewExtensionAbility } from '@kit.DeskTopExtensionKit';
```
**示例：**
```typescript
import { StatusBarViewExtensionAbility } from '@kit.DeskTopExtensionKit';
import { UIExtensionContentSession, Want } from '@kit.AbilityKit';
let TAG = "MyStatusBarViewAbility";
export default class MyStatusBarViewAbility extends StatusBarViewExtensionAbility {
  onCreate() {
    console.info(TAG, `onCreate`);
  }
  onSessionCreate(want: Want, session: UIExtensionContentSession) {
    console.info(TAG, `onSessionCreate, want: ${want.abilityName}`);
    session.loadContent('pages/Index');
  }
  onForeground() {
    console.info(TAG, `onForeground`);
  }
  onBackground() {
    console.info(TAG, `onBackground`);
  }
  onSessionDestroy(session: UIExtensionContentSession) {
    console.info(TAG, `onSessionDestroy`);
  }
  onDestroy() {
    console.info(TAG, `onDestroy`);
  }
}
```