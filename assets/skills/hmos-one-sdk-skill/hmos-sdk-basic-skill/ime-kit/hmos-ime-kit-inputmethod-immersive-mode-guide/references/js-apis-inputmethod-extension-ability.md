# @ohos.InputMethodExtensionAbility (InputMethodExtensionAbility)
---
# @ohos.InputMethodExtensionAbility (InputMethodExtensionAbility)
本模块支持开发者自行开发输入法应用，以及管理输入法Extension的生命周期。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/fa/v3/8xDvPdElTxOlAsGz7-cr5w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093145Z&HW-CC-Expire=86400&HW-CC-Sign=CC72F42C7D86902D57568469F31497A5239225F64E8D8BDF815CA7FB8A609693)
本模块首批接口从API version 9开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
本模块接口仅可在Stage模型下使用。
#### 导入模块
```
import { InputMethodExtensionAbility } from '@kit.IMEKit';
```
#### InputMethodExtensionAbility
输入法Extension ability类。
**系统能力：** SystemCapability.MiscServices.InputMethodFramework
#### 属性
输入法Extension ability的上下文信息。
**系统能力：** SystemCapability.MiscServices.InputMethodFramework
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| context | [InputMethodExtensionContext](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inputmethod-extension-context) | 否 | 否 | InputMethodExtension的上下文环境，继承于ExtensionContext。 |
#### onCreate
onCreate(want: Want): void
Extension生命周期回调，在拉起输入法Extension时调用，执行初始化输入法应用操作。
**系统能力：** SystemCapability.MiscServices.InputMethodFramework
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| want | [Want](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-app-ability-want) | 是 | 当前Extension相关的Want类型信息，包括ability名称、bundle名称等。 |
**示例：**
```
import { InputMethodExtensionAbility } from '@kit.IMEKit';
import { Want } from '@kit.AbilityKit';
class InputMethodExt extends InputMethodExtensionAbility {
  onCreate(want: Want): void {
    console.info('onCreate, want:' + want.abilityName);
  }
}
```
#### onDestroy
onDestroy(): void
Extension生命周期回调，在销毁输入法应用时回调，执行资源清理等操作。
**系统能力：** SystemCapability.MiscServices.InputMethodFramework
**示例：**
```
import { InputMethodExtensionAbility } from '@kit.IMEKit';
class InputMethodExt extends InputMethodExtensionAbility {
  onDestroy(): void {
    console.info('onDestroy');
  }
}
```