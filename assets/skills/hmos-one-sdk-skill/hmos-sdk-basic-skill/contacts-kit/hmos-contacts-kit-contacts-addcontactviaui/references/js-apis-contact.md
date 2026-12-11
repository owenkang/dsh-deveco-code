# @ohos.contact (联系人)
---
# @ohos.contact (联系人)
本模块提供联系人管理能力，包括添加联系人、删除联系人、更新联系人等。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c0/v3/G2N3bMUcTROO9BT7NQJtgg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=884A75BA80098BAC1052F412B234790ADD3B7C50A57C00F918A6BA59FE10D819)
本模块首批接口从API version 7开始支持。后续版本的新增接口，采用上角标单独标记接口的起始版本。
#### 导入模块
```
import { contact } from '@kit.ContactsKit';
```
#### contact.addContact10+
addContact(context: Context, contact: Contact, callback: AsyncCallback<number>): void
添加联系人。使用callback异步回调。
**元服务API** ：从API version 12 开始，该接口支持在元服务中使用。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。 |
| callback | AsyncCallback<number> | 是 | 回调函数。成功返回添加的联系人id；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/75/v3/vvwutAXOS9WIZsiojGGyDQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=2A7A0ABAF3E637DBA048289CD353EB245722EC47514FA01CDB719A244686DB7D)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.addContact(context, {
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  }, (err: BusinessError, data) => {
    if (err) {
      console.error(`Failed to add Contact. Code:${err.code}, message: ${err.message}`);
      return;
    }
    console.info(`Succeeded in adding Contact. data: ${JSON.stringify(data)}`);
  });
```
#### contact.addContact(deprecated)
addContact(contact: Contact, callback: AsyncCallback<number>): void
添加联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ee/v3/Femp2grMQJWqSFb2JFdhqw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=715BEC05CF51AA6307DAD0AA96460AA7340F2CF49344B84242A0EB107C633045)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [addContact](#contactaddcontact10) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| contact | [Contact](#contact) | 是 | 联系人信息。 |
| callback | AsyncCallback<number> | 是 | 回调函数。成功返回添加的联系人id；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.addContact(context, {
  name: {
    fullName: 'xxx'
  },
  phoneNumbers: [{
    phoneNumber: '138xxxxxxxx'
  }]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to add Contact. Code:${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in adding Contact. data: ${JSON.stringify(data)}`);
});
```
#### contact.addContact10+
addContact(context: Context, contact: Contact): Promise<number>
添加联系人。使用Promise异步回调。
**元服务API** ：从API version 12 开始，该接口支持在元服务中使用。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象，返回添加的联系人id。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c6/v3/j3qKznmTTNeNS3z46f-10g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=FB450C71BA659E1F31F01D3759823126E7F2719841396AD10752C7E51174FFD8)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  let promise = contact.addContact(context, {
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  });
  promise.then((data) => {
    console.info(`Succeeded in adding Contact. data: ${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to add Contact. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.addContact(deprecated)
addContact(contact: Contact): Promise<number>
添加联系人。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/20/v3/HMhibozFQWqEjM-BaDTMTg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=644485E35B072D1B596CF619FFCC0F59EB8313A12AF9B7E5CE050F5749AC8E22)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [addContact](#contactaddcontact10-1) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| contact | [Contact](#contact) | 是 | 联系人信息。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象，返回添加的联系人id。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.addContact({
  name: {
    fullName: 'xxx'
  },
  phoneNumbers: [{
    phoneNumber: '138xxxxxxxx'
  }]
});
promise.then((data) => {
  console.info(`Succeeded in adding Contact. data: ${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to add Contact. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.deleteContact10+
deleteContact(context: Context, key: string, callback: AsyncCallback<void>): void
删除联系人。使用callback异步回调。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的唯一查询键key值，一个联系人对应一个key，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| callback | AsyncCallback<void> | 是 | 回调函数。成功返回删除的联系人id；失败返回失败的错误码。 |
**错误码：**
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/0b/v3/hr9M4Fj9SuiFNYmWQakthg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=E2C2FAE9723FA89747FF40EAA942CC7D21B872C47A897CB8BD1DFAF7DD9B1EA6)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
 // 通过selectContacts接口选择联系人。
  contact.selectContacts().then((data) => {
    // 请在组件内获取context。
    let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
    // 第二个参数传入选择联系人的key值
    contact.deleteContact(context, data[0].key, (err: BusinessError) => {
      if (err) {
        console.error(`Failed to delete Contact. Code: ${err.code}, message: ${err.message}`);
        return;
      }
      console.info('Succeeded in deleting Contact.');
    });
  }).catch((err: BusinessError) => {
    console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.deleteContact(deprecated)
deleteContact(key: string, callback: AsyncCallback<void>): void
删除联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a6/v3/va-60m7BQYiiBg3UJM_ICQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=F5E32A8E0B1F645499AD69DA6187EF6875AC17FB17D8BFF81537B95392B0C3A3)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [deleteContact](#contactdeletecontact10) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的唯一查询键key值，一个联系人对应一个key，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| callback | AsyncCallback<void> | 是 | 回调函数。成功返回删除的联系人id；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  // 第一个参数传入选择联系人的key值
  contact.deleteContact(data[0].key, (err: BusinessError) => {
    if (err) {
      console.error(`Failed to delete Contact. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info('Succeeded in deleting Contact.');
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.deleteContact10+
deleteContact(context: Context, key: string): Promise<void>
删除联系人。使用Promise异步回调。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的唯一查询键key值，一个联系人对应一个key，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<void> | Promise对象。无返回结果的Promise对象。 |
**错误码：**
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d1/v3/kTw62boBQD-oofoH-0z2KQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=EBD3F4583944F372BD8A970B19BF1C94D397D847C7C4913C06D8CAAEB44B19CE)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  // 第二个参数传入选择联系人的key值
  let promise = contact.deleteContact(context, data[0].key);
  promise.then(() => {
    console.info(`Succeeded in deleting Contact.`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to delete Contact. Code: ${err.code}, message: ${err.message}`);
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.deleteContact(deprecated)
deleteContact(key: string): Promise<void>
删除联系人。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/31/v3/QK7JkflZRq-RqsBVGl70Tw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=FE3531AFF2A2D5E02A132876FD1EDEC0FA818312F42599F9DE2FFA9D911F152A)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [deleteContact](#contactdeletecontact10-1) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的唯一查询键key值，一个联系人对应一个key，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<void> | Promise对象。无返回结果的Promise对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  // 第一个参数传入选择联系人的key值
  let promise = contact.deleteContact(data[0].key);
  promise.then(() => {
    console.info(`Succeeded in deleting Contact.`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to delete Contact. Code: ${err.code}, message: ${err.message}`);
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.updateContact10+
updateContact(context: Context, contact: Contact, callback: AsyncCallback<void>): void
更新联系人。使用callback异步回调。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。id必填，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| callback | AsyncCallback<void> | 是 | 回调函数。成功返回更新的联系人id；失败返回失败的错误码。 |
**错误码：**
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/08/v3/TgCP4-OqS8-GEVaePJEvCQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=38C97E281FF4C55FA090F534F2D84BC881AD09D2E414ED8615394D3F7722DF95)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.updateContact(context, {
    id: data[0].id,  // 选择联系人的id。
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  }, (err: BusinessError) => {
    if (err) {
      console.error(`Failed to update Contact. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info('Succeeded in updating Contact.');
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.updateContact(deprecated)
updateContact(contact: Contact, callback: AsyncCallback<void>): void
更新联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1d/v3/S2zidaEvTUy4DP7v97XoRw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=3AC86D1790933664504CA18D9EA8F9CB41D54BA0926DA58ECC55925B80D38EBE)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [updateContact](#contactupdatecontact10) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS和ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| contact | [Contact](#contact) | 是 | 联系人信息。id必填，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| callback | AsyncCallback<void> | 是 | 回调函数。成功返回更新的联系人id；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.updateContact(context, {
    id: data[0].id,  // 选择联系人的id。
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  }, (err: BusinessError) => {
    if (err) {
      console.error(`Failed to update Contact. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info('Succeeded in updating Contact.');
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.updateContact10+
updateContact(context: Context, contact: Contact, attrs: ContactAttributes, callback: AsyncCallback<void>): void
更新联系人（支持传入联系人的属性列表）。使用callback异步回调。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。id必填，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<void> | 是 | 回调函数。成功返回更新的联系人id；失败返回失败的错误码。 |
**错误码：**
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/46/v3/OZ3QouD0SnSt4ZjELOCMFg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=D07CDB2C817B798B74115E8AD36CEA0BE3D66A72501F73FA289A65F965ED0ED4)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.updateContact(context, {
    id: data[0].id,  // 选择联系人的id。
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  }, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  }, (err: BusinessError) => {
    if (err) {
      console.error(`Failed to update Contact. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info('Succeeded in updating Contact.');
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.updateContact(deprecated)
updateContact(contact: Contact, attrs: ContactAttributes, callback: AsyncCallback<void>): void
更新联系人（支持传入联系人的属性列表）。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/fd/v3/LOFbheedSQO8yUzS5V53Pw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=42B4EC6F10CEB2EDB018DFA1240B0FA2632C9FE543BFB3BC0C41B259B195062B)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [updateContact](#contactupdatecontact10-1) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS和ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| contact | [Contact](#contact) | 是 | 联系人信息。id必填，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<void> | 是 | 回调函数。成功返回更新的联系人id；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  contact.updateContact({
    id: data[0].id,  // 选择联系人的id。
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  }, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  }, (err: BusinessError) => {
    if (err) {
      console.error(`Failed to update Contact. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info('Succeeded in updating Contact.');
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.updateContact10+
updateContact(context: Context, contact: Contact, attrs?: ContactAttributes): Promise<void>
更新联系人（支持传入联系人的属性列表）。使用Promise异步回调。
**需要权限** ：ohos.permission.WRITE_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。id必填，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<void> | Promise对象。无返回结果的Promise对象。 |
**错误码：**
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/7c/v3/ehyvbSAoRoibI_WxHQVpJw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=68581649653263DB1E82BA4274C7F487B03DC0F252620A5AA34DA73FDD821155)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 通过selectContacts接口选择联系人。
  contact.selectContacts().then((data) => {
    // 请在组件内获取context。
    let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
    let promise = contact.updateContact(context, {
      id: data[0].id,  // 选择联系人的id。
      name: {
        fullName: 'xxx'
      },
      phoneNumbers: [{
        phoneNumber: '138xxxxxxxx'
      }]
    }, {
      attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
    });
    promise.then(() => {
      console.info('Succeeded in updating Contact.');
    }).catch((err: BusinessError) => {
      console.error(`Failed to update Contact. Code: ${err.code}, message: ${err.message}`);
    });
  }).catch((err: BusinessError) => {
    console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.updateContact(deprecated)
updateContact(contact: Contact, attrs?: ContactAttributes): Promise<void>
更新联系人（支持传入联系人的属性列表）。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/0a/v3/oMCyiujkRwao5lnIhQ8ljQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=87752F55D2063B208E943019B5558E9C0C4E5CC13EA33EF1A506C667714483F2)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [updateContact](#contactupdatecontact10-2) 替代。
**需要权限** ：ohos.permission.WRITE_CONTACTS和ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| contact | [Contact](#contact) | 是 | 联系人信息。id必填，可通过[selectContacts](#contactselectcontacts10-1)接口获取。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<void> | Promise对象。无返回结果的Promise对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
// 通过selectContacts接口选择联系人。
contact.selectContacts().then((data) => {
  let promise = contact.updateContact({
    id: data[0].id,  // 选择联系人的id。
    name: {
      fullName: 'xxx'
    },
    phoneNumbers: [{
      phoneNumber: '138xxxxxxxx'
    }]
  }, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  });
  promise.then(() => {
    console.info('Succeeded in updating Contact.');
  }).catch((err: BusinessError) => {
    console.error(`Failed to update Contact. Code: ${err.code}, message: ${err.message}`);
  });
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.isLocalContact10+
isLocalContact(context: Context, id: number, callback: AsyncCallback<boolean>): void
判断当前联系人id是否在电话簿中。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 联系人对象的id属性，一个联系人对应一个id。 |
| callback | AsyncCallback<boolean> | 是 | 回调函数。成功返回布尔值，true代表联系人id在本地电话簿中，false则代表联系人id不在本地电话簿中；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/40/v3/zH0onQ-oSBGMcoR71zT3QQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=364FDFC6A6CE865EE4842E3480526E4194D18815BB9E307BAA0AE9B6BB31F985)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.isLocalContact(context, 1, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to isLocalContact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in isLocalContact. data->${JSON.stringify(data)}`);
});
```
#### contact.isLocalContact(deprecated)
isLocalContact(id: number, callback: AsyncCallback<boolean>): void
判断当前联系人id是否在电话簿中。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d8/v3/_eRy0rPlTA6Ow4xF6rCTBQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=6E49C9BDDD56B3B0EBB14BB619BEC059EF6ECCE71EEC7A785D687AF0B0119610)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [isLocalContact](#contactislocalcontact10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 联系人对象的id属性，一个联系人对应一个id。 |
| callback | AsyncCallback<boolean> | 是 | 回调函数。成功返回布尔值，true代表联系人id在本地电话簿中，false则代表联系人id不在本地电话簿中；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.isLocalContact(1, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to isLocalContact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in isLocalContact. data->${JSON.stringify(data)}`);
});
```
#### contact.isLocalContact10+
isLocalContact(context: Context, id: number): Promise<boolean>
判断当前联系人id是否在电话簿中。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 联系人对象的id属性，一个联系人对应一个id。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<boolean> | Promise对象。返回true表示联系人id在本地电话簿中，返回false表示联系人id不在本地电话簿中。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e/v3/TurIQ0G2QJC8Tk5pArvMSw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=C6F305C14AA3735AFC0E2DD47652D5C0E574D9E64BA2C56867A21A5A0F176EBA)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  let promise = contact.isLocalContact(context, 1);
  promise.then((data) => {
    console.info(`Succeeded in isLocalContact. data->${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to isLocalContact. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.isLocalContact(deprecated)
isLocalContact(id: number): Promise<boolean>
判断当前联系人id是否在电话簿中。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/87/v3/fgIUImacSGSNFSQY10Np2A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=9AA99952BF3617C69BD058F6DA0204C800CC55C638D3B7676038AECF8CE6A956)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [isLocalContact](#contactislocalcontact10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 联系人对象的id属性，一个联系人对应一个id。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<boolean> | Promise对象。返回true表示联系人id在本地电话簿中，返回false表示联系人id不在本地电话簿中。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.isLocalContact(1);
promise.then((data) => {
  console.info(`Succeeded in isLocalContact. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to isLocalContact. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.isMyCard10+
isMyCard(context: Context, id: number, callback: AsyncCallback<boolean>): void
判断是否为“我的名片”。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 名片对象的id属性。 |
| callback | AsyncCallback<boolean> | 是 | 回调函数。成功返回是否为“我的名片”的布尔值。true代表的是“我的名片”，false则代表不是；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/5b/v3/Q20XFixhQWy2S_nb6o_RmA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=F119897C030918CDB10000AA4E6B341B46720DF5F2FB730D50FDE1D75A6D98BB)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.isMyCard(context, 1, (err: BusinessError, data) => {
    if (err) {
      console.error(`Failed to isMyCard. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info(`Succeeded in isMyCard. data->${JSON.stringify(data)}`);
  });
```
#### contact.isMyCard(deprecated)
isMyCard(id: number, callback: AsyncCallback<boolean>): void
判断是否为“我的名片”。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/86/v3/lgG9HuyIR3aPjCrs8S_z5Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=7BD1B0EDBF8473B9898836A0666B4C9480901300FE637838AF2A82F38673A9F3)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [isMyCard](#contactismycard10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 名片对象的id属性。 |
| callback | AsyncCallback<boolean> | 是 | 回调函数。成功返回是否为“我的名片”的布尔值。true代表的是“我的名片”，false则代表不是；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.isMyCard(1, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to isMyCard. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in isMyCard. data->${JSON.stringify(data)}`);
});
```
#### contact.isMyCard10+
isMyCard(context: Context, id: number): Promise<boolean>
判断是否为“我的名片”。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 名片对象的id属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<boolean> | Promise对象。返回true表示是“我的名片”，返回false表示不是。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/1e/v3/derVd2dbTD6Tvplve8XoVg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=863ACF7310D863A16555400B880FB17F8FE9CAC5E51F63E2F00205113CA66E38)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  let promise = contact.isMyCard(context, 1);
  promise.then((data) => {
    console.info(`Succeeded in isMyCard. data->${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to isMyCard. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.isMyCard(deprecated)
isMyCard(id: number): Promise<boolean>
判断是否为“我的名片”。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4a/v3/R4iZ4CWnTW2gFujxJw1Qxg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=273C17D5868280AD939BF7B05EEA764013C7F3FA92DEE14B784BC9CF1587195F)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [isMyCard](#contactismycard10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 名片对象的id属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<boolean> | Promise对象。返回true表示是“我的名片”，返回false表示不是。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.isMyCard(1);
promise.then((data) => {
  console.info(`Succeeded in isMyCard. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to isMyCard. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryMyCard10+
queryMyCard(context: Context, callback: AsyncCallback<Contact>): void
查询“我的名片”。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回“我的名片”信息；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/de/v3/HuEUYKuNQ7uFZ-ZbK9C8vw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=2A7592FB23A0BD0BAC8B459628A723BE33595BF56624203AA0D874685EF61D5C)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.queryMyCard(context, (err: BusinessError, data) => {
    if (err) {
      console.error(`Failed to query My Card. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info(`Succeeded in querying My Card. data->${JSON.stringify(data)}`);
  });
```
#### contact.queryMyCard(deprecated)
queryMyCard(callback: AsyncCallback<Contact>): void
查询“我的名片”。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d3/v3/AIymzg_bSNWJS6AnO3nKyA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=3DC5575A84C30ED7E74C66C92FD48D06A4B51AC87067EC6B85D51C55751F973C)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryMyCard](#contactquerymycard10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回“我的名片”信息；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryMyCard((err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query My Card. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying My Card. data->${JSON.stringify(data)}`);
});
```
#### contact.queryMyCard10+
queryMyCard(context: Context, attrs: ContactAttributes, callback: AsyncCallback<Contact>): void
查询“我的名片”（支持传入联系人的属性列表）。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回“我的名片”信息；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d3/v3/YC8wyuslQKOMNOGYHziCYw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=D5F6C57FA048AF0B79EE93C4DA852B4E989EE7B38FC7CC76F579D31784919D55)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.queryMyCard(context, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  }, (err: BusinessError, data) => {
    if (err) {
      console.error(`Failed to query My Card. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info(`Succeeded in querying My Card. data->${JSON.stringify(data)}`);
  });
```
#### contact.queryMyCard(deprecated)
queryMyCard(attrs: ContactAttributes, callback: AsyncCallback<Contact>): void
查询“我的名片”（支持传入联系人的属性列表）。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/83/v3/1lcPx070QLiuhMdhRaUjKA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=5D2D8B97C0C61EB6E2938084D0B7C4A3F131EFD2C0D665A7E6DC1919E7AD7C90)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryMyCard](#contactquerymycard10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回“我的名片”信息；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryMyCard({
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query My Card. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying My Card. data->${JSON.stringify(data)}`);
});
```
#### contact.queryMyCard10+
queryMyCard(context: Context, attrs?: ContactAttributes): Promise<Contact>
查询“我的名片”（支持传入联系人的属性列表）。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[Contact](#contact)> | Promise对象。返回“我的名片”联系人对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/bf/v3/bLWJyUTKR_SyGL1LMgvcBw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=F44D77FC621A49205204A22D003B556CABCE08842A20234A08169A81FD328FE0)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  let promise = contact.queryMyCard(context, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  });
  promise.then((data) => {
    console.info(`Succeeded in querying My Card. data->${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to query My Card. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.queryMyCard(deprecated)
queryMyCard(attrs?: ContactAttributes): Promise<Contact>
查询“我的名片”（支持传入联系人的属性列表）。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/95/v3/0xwUeKnVRc-ibKZGdaoGXA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=62EB38CEF427A9EFDAD3C0202A2D72CDF13B91C6EFAC9F6BB563186FF52C8310)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryMyCard](#contactquerymycard10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[Contact](#contact)> | Promise对象。返回“我的名片”联系人对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryMyCard({
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
});
promise.then((data) => {
  console.info(`Succeeded in querying My Card. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query My Card. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.selectContact(deprecated)
selectContact(callback: AsyncCallback<Array<Contact>>): void
调用选择联系人接口，打开选择联系人UI界面。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6c/v3/NuZ6EWbVQvyzBQ3et-WQXA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=BAC78EB3E24951EE6F4C67E8F1146E6FE7793DD4974824F1FC6BD8FF784E6C93)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [selectContacts](#contactselectcontacts10) 替代。
**系统能力** ：SystemCapability.Applications.Contacts
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回选择的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.selectContact((err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to select Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in selecting Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.selectContact(deprecated)
selectContact(): Promise<Array<Contact>>
调用选择联系人接口，打开选择联系人UI界面。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/dc/v3/k3rociJKTImplRlYnIth1g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=EB1AE811F015C7D357D0F0CD15012C76BCDD71DA4F7828AA90C0738424DA94A1)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [selectContacts](#contactselectcontacts10-1) 替代。
**系统能力** ：SystemCapability.Applications.Contacts
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回选择的联系人数组对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.selectContact();
promise.then((data) => {
  console.info(`Succeeded in selecting Contact. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contact. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.selectContacts10+
selectContacts(callback: AsyncCallback<Array<Contact>>): void
调用选择联系人接口，打开选择联系人UI界面。使用callback异步回调。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回选择的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.selectContacts((err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in selecting Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.selectContacts10+
selectContacts(): Promise<Array<Contact>>
调用选择联系人接口，打开选择联系人UI界面。使用Promise异步回调。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回选择的联系人数组对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.selectContacts();
promise.then((data) => {
  console.info(`Succeeded in selecting Contacts. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.selectContacts10+
selectContacts(options: ContactSelectionOptions, callback: AsyncCallback<Array<Contact>>): void
调用选择联系人接口，打开选择联系人UI界面（选择联系人时支持传入筛选条件）。使用callback异步回调。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| options | [ContactSelectionOptions](#contactselectionoptions10) | 是 | 选择联系人时的筛选条件。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回选择的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.selectContacts({
  isMultiSelect:false
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in selecting Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.selectContacts10+
selectContacts(options: ContactSelectionOptions): Promise<Array<Contact>>
调用选择联系人接口，打开选择联系人UI界面（选择联系人时支持传入筛选条件）。使用Promise异步回调。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| options | [ContactSelectionOptions](#contactselectionoptions10) | 是 | 选择联系人时的筛选条件。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回选择的联系人数组对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.selectContacts({isMultiSelect:false});
promise.then((data) => {
  console.info(`Succeeded in selecting Contacts. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to select Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContact10+
queryContact(context: Context, key: string, callback: AsyncCallback<Contact>): void
根据key查询联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/21/v3/q-bO7hyqSj6W-Sov3gOTPA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=8EAF43AD4358B7D1E5B3432281554265BD86C0F7B1EE9AF956C6B560E0CC638F)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContact(context, 'xxx', (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact(deprecated)
queryContact(key: string, callback: AsyncCallback<Contact>): void
根据key查询联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2c/v3/PWgbwcpATuK6Ooo-XaXD3A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=D99EB577043F14CA60FF5258FB88DEFD44AEF1D25F3F951719DFB4BAC8220F33)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContact](#contactquerycontact10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContact('xxx', (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact10+
queryContact(context: Context, key: string, holder: Holder, callback: AsyncCallback<Contact>): void
根据key和holder查询联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f3/v3/ybcBylZbSz6dW4iSIWocEw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=134A994AA971C8E40CB9D6656CB221CCBA3CA2F3C3AB0778917D52EBF8CF787A)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContact(context, 'xxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact(deprecated)
queryContact(key: string, holder: Holder, callback: AsyncCallback<Contact>): void
根据key和holder查询联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b7/v3/LJYZKUN3QXGET1w1q_i_hQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=68836E33DDED8594B433D2F8544FDAC7614B0AA2DEB5201AF46DEDB5915EBB72)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContact](#contactquerycontact10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContact('xxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact10+
queryContact(context: Context, key: string, attrs: ContactAttributes, callback: AsyncCallback<Contact>): void
根据key和attrs查询联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b4/v3/lXYQu6ltQjyuGCrJvBoCcA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=D54F3B84558CA8BA10538A300AA628EF6B031A4320F001BBE2652B2629FC31EE)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContact(context, 'xxx', {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact(deprecated)
queryContact(key: string, attrs: ContactAttributes, callback: AsyncCallback<Contact>): void
根据key和attrs查询联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/96/v3/kghjGnStSUe5UQa6AmrsWw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=06397CC02076AF9A44F6EBF5F83FEA665799712354E58D73B8A7A803E07EB1FE)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContact](#contactquerycontact10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContact('xxx', {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact10+
queryContact(context: Context, key: string, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Contact>): void
根据key、holder和attrs查询联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b1/v3/_q4jHRvPSoOoyCHj6nmQFg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=9BCB77581D6CB5365E2BE56B7C0D39E98CDC91AF3FC873A8F1BBA09A120A4AAB)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
  import { common } from '@kit.AbilityKit';
  // 请在组件内获取context。
  let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
  contact.queryContact(context, 'xxx', {
    holderId: 1,
    bundleName: "",
    displayName: ""
  }, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  }, (err: BusinessError, data) => {
    if (err) {
      console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
      return;
    }
    console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
  });
```
#### contact.queryContact(deprecated)
queryContact(key: string, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Contact>): void
根据key、holder和attrs查询联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6b/v3/6SfjeqMLQB6Is887-Jq2hA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=0CE3B88B48EA34CB58BB4FA4196B6B2855EB93F77A6D31528399E6428CACAC78)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContact](#contactquerycontact10-3) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<[Contact](#contact)> | 是 | 回调函数。成功返回查询的联系人对象；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContact('xxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContact10+
queryContact(context: Context, key: string, holder?: Holder, attrs?: ContactAttributes): Promise<Contact>
根据key、holder和attrs查询联系人。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[Contact](#contact)> | Promise对象。返回查询到的联系人对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/52/v3/3Fm5iKQnTrC7duWABWl1fw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=8D9367719A32703685B1010C7A2627B6956C3D6773A9ACB4E5CABABB4ACAA891)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryContact(context, 'xxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContact(deprecated)
queryContact(key: string, holder?: Holder, attrs?: ContactAttributes): Promise<Contact>
根据key、holder和attrs查询联系人。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/5/v3/zGWKaJboTKG5PYueQ_58rQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=B0460D84AE881A2F066B2621DD7668BD306E1A19A1C8795DAA4A251F063A0F02)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContact](#contactquerycontact10-4) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| key | string | 是 | 联系人的key值，一个联系人对应一个key。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<[Contact](#contact)> | Promise对象。返回查询到的联系人对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryContact('xxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contact. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contact. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContacts10+
queryContacts(context: Context, callback: AsyncCallback<Array<Contact>>): void
查询所有联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/69/v3/vz-drCL8QayenPVq1m4sjg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=B07AB0C352F05596DD25FD99B67E07F620511123F90A8872BD95E6EC3B50D2C3)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContacts(context, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts(deprecated)
queryContacts(callback: AsyncCallback<Array<Contact>>): void
查询所有联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ee/v3/Qzs_EPPnQRmTR4c9UGMFBg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=F2A178942B812DBC792C159BCAA5AC8E02E5B2C6B58E7DD92B151F77620C9685)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContacts](#contactquerycontacts10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContacts((err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts10+
queryContacts(context: Context, holder: Holder, callback: AsyncCallback<Array<Contact>>): void
根据holder查询所有联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b9/v3/RUhT1Bb4TNmmCiHd_55y6g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=E05540EB826CE2B8AB79E41E826F8740954D176CD49246765BE699E0BA5D95CE)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContacts(context, {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts(deprecated)
queryContacts(holder: Holder, callback: AsyncCallback<Array<Contact>>): void
根据holder查询所有联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/df/v3/Al8dtK03SdyLymd3UbVhYA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=D55E9936B1F47D08A7780079EE58DBF1EAB2E06C8318DCAD356220A5122355BA)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContacts](#contactquerycontacts10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContacts({
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts10+
queryContacts(context: Context, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据attrs查询所有联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/58/v3/Zp9NIzHVS1KCaXuM-vZh_Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=ED8188CF7F3CE49E8CBC86163A29155A69A75451505D7B4088C701FA3C852A83)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContacts(context, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts(deprecated)
queryContacts(attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据attrs查询所有联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/61/v3/BjjQOMYsSVi6I9xW6rgrMA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=318CC3848C0B9153F4C8781CD264AB17816844D7F0C974FCE059097CACC4FF30)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContacts](#contactquerycontacts10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContacts({
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts10+
queryContacts(context: Context, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据holder和attrs查询所有联系人。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/29/v3/9yHSqYeeSo2Isj2efGflOA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=E75532A85B4069CBB973EF81B7E285F205D8133BFF8E3916E03C2FEFD88E2CE7)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContacts(context, {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts(deprecated)
queryContacts(holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据holder和attrs查询所有联系人。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/80/v3/xGBGZb0uT2mEflcybWgnPA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=98E607BD31B64BB5BBA47323A83E5D143092666157475C7FD8281380887E4836)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContacts](#contactquerycontacts10-3) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContacts({
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContacts10+
queryContacts(context: Context, holder?: Holder, attrs?: ContactAttributes): Promise<Array<Contact>>
根据holder和attrs查询所有联系人。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回查询到的联系人数组对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2f/v3/F7uVlPkHSi6zBGoXBwYAPg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=469D7515AAB92DC1DC690B959527CCBEBC84B07BAF610DD794E9F82F3F1855AF)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryContacts(context, {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contacts. data: ${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContacts(deprecated)
queryContacts(holder?: Holder, attrs?: ContactAttributes): Promise<Array<Contact>>
根据holder和attrs查询所有联系人。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a4/v3/dv8ndG1rTMiTdLTlcA9Muw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=6EFA363B2D60AB66B2B74C6B000AB71017E552B2878F6745C2D572F8A7F5B959)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContacts](#contactquerycontacts10-4) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回查询到的联系人数组对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
  let promise = contact.queryContacts({
    holderId: 1,
    bundleName: "",
    displayName: ""
  }, {
    attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
  });
  promise.then((data) => {
    console.info(`Succeeded in querying Contacts. data->${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to query Contacts. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.queryContactsByPhoneNumber10+
queryContactsByPhoneNumber(context: Context, phoneNumber: string, callback: AsyncCallback<Array<Contact>>): void
根据电话号码查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/55/v3/2S7JWe0ySyuZQZHljuEM8w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=67EA9F72D514A299D75B329D076BD752B8869CE2218EE0E0A3E970086EA520B2)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByPhoneNumber(context, '138xxxxxxxx', (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber(deprecated)
queryContactsByPhoneNumber(phoneNumber: string, callback: AsyncCallback<Array<Contact>>): void
根据电话号码查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c3/v3/tQP8rbKITOm7sqxp4FVhfw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=484FEEEA59ED58D99908CBB7C90DE288992461F5EFF2707644B6030B534992C0)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByPhoneNumber](#contactquerycontactsbyphonenumber10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByPhoneNumber('138xxxxxxxx', (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber10+
queryContactsByPhoneNumber(context: Context, phoneNumber: string, holder: Holder, callback: AsyncCallback<Array<Contact>>): void
根据电话号码和holder查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e1/v3/La3HM2U-T4WAhix49_gHuA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=03E610B1657E45AC03DCB30C831459685A63164BE16A90BB4DCBAE80797CB7D5)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByPhoneNumber(context, '138xxxxxxxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber(deprecated)
queryContactsByPhoneNumber(phoneNumber: string, holder: Holder, callback: AsyncCallback<Array<Contact>>): void
根据电话号码和holder查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c7/v3/YgsIhgxeRba8d6o07fW51A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=B037301B9FB1121ED338321C99D507F0ECAEC81EA984C763D10CA4EB429EDB78)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByPhoneNumber](#contactquerycontactsbyphonenumber10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByPhoneNumber('138xxxxxxxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber10+
queryContactsByPhoneNumber(context: Context, phoneNumber: string, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据电话号码和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c3/v3/dCJvd40USIWGEEiSC6TSVw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=DAC5BF5BE1A50DBB05C30BFFED79AC45DA9F73EEAACDFF9A248E9EC44DF689DA)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByPhoneNumber(context, '138xxxxxxxx', {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber(deprecated)
queryContactsByPhoneNumber(phoneNumber: string, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据电话号码和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ad/v3/5RG35CfFTvmqktpZMa32-w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=D433289812552146DAE80643BD3F26BC120161A31D8FE0AFD5775F1532894675)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByPhoneNumber](#contactquerycontactsbyphonenumber10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByPhoneNumber('138xxxxxxxx', {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber10+
queryContactsByPhoneNumber(context: Context, phoneNumber: string, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据电话号码、holder和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6e/v3/GkP9-TpwQq2_6IUvvFU4Tw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=8E8B974D4B4C096E99309B050F33AC7E04ED33863472A58898BD1422BC93169F)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByPhoneNumber(context, '138xxxxxxxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber(deprecated)
queryContactsByPhoneNumber(phoneNumber: string, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据电话号码、holder和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/28/v3/hTZx2f2yRoGfoqLNImZcAw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=0271DC69B74EFA3BE2293F2C6A6FB023AB45BE400290A6C722D73CB012C2118F)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByPhoneNumber](#contactquerycontactsbyphonenumber10-3) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByPhoneNumber('138xxxxxxxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByPhoneNumber10+
queryContactsByPhoneNumber(context: Context, phoneNumber: string, holder?: Holder, attrs?: ContactAttributes): Promise<Array<Contact>>
根据电话号码、holder和attrs查询联系人。使用Promise异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回查询到的联系人数组对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e9/v3/BQdMFuI3SrOUOoWLGj8bpA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=4B0BCDF8760C17BEA63CF9BE8942251FBF6E2F2EA8E214D865CED0ADDE3A58E9)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryContactsByPhoneNumber(context, '138xxxxxxxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContactsByPhoneNumber(deprecated)
queryContactsByPhoneNumber(phoneNumber: string, holder?: Holder, attrs?: ContactAttributes): Promise<Array<Contact>>
根据电话号码、holder和attrs查询联系人。使用Promise异步回调。该接口仅返回联系人信息中的id、key、phoneNumbers属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8c/v3/6-I1a5DwQZKhdlTt1xhphQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=26E200C848882C4156E5AF9ED7283BD0AA88509C8AB6867B596AEB57364FE788)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByPhoneNumber](#contactquerycontactsbyphonenumber10-4) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| phoneNumber | string | 是 | 联系人的电话号码。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回查询到的联系人数组对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryContactsByPhoneNumber('138xxxxxxxx', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contacts By PhoneNumber. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contacts By PhoneNumber. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContactsByEmail10+
queryContactsByEmail(context: Context, email: string, callback: AsyncCallback<Array<Contact>>): void
根据email查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| email | string | 是 | 联系人的邮箱地址。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a5/v3/7U5VV1vwS1KwBvDcXohxAg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=DDF490DB89A47E9AC14885A57A5604EBFD22278943461337C82A308DFDFB9545)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByEmail(context, 'xxx@email.com', (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail(deprecated)
queryContactsByEmail(email: string, callback: AsyncCallback<Array<Contact>>): void
根据email查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/fc/v3/pl32ZD2hRI2lzKBvsUXyow/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=39ECCA813373928ED9AD2A71E1209C1D941329A3E903A9A350BC48F339A32AF6)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByEmail](#contactquerycontactsbyemail10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| email | string | 是 | 联系人的邮箱地址。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByEmail('xxx@email.com', (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail10+
queryContactsByEmail(context: Context, email: string, holder: Holder, callback: AsyncCallback<Array<Contact>>): void
根据email和holder查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| email | string | 是 | 联系人的邮箱地址。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/82/v3/QIuF5VyERgi4SMF285OTcg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=1EAF53A3A9EA0ADDBEC1A321B1BDECB878EC72E2002650F7E4389822C5EEBCC1)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByEmail(context, 'xxx@email.com', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail(deprecated)
queryContactsByEmail(email: string, holder: Holder, callback: AsyncCallback<Array<Contact>>): void
根据email和holder查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d4/v3/mq7a-TPLRjaaouJlQ5-puQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=5D8E6E182DAF043A460E792271692E762618D6C61C15B69133BCFCE3BC178932)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByEmail](#contactquerycontactsbyemail10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| email | string | 是 | 联系人的邮箱地址。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByEmail('xxx@email.com', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail10+
queryContactsByEmail(context: Context, email: string, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据email和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| email | string | 是 | 联系人的邮箱地址。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/28/v3/9LpClxgdQl-hL2drc2P34Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=6F1FA4E8F2969E2DABDEE4D6ED63C6CBF043C62BB700B6A780AE04211781A26A)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByEmail(context, 'xxx@email.com', {
  attributes: [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail(deprecated)
queryContactsByEmail(email: string, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据email和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/bf/v3/puUiogqrQRqqy3MXI1xO9A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=BF9E11BEBF91620BA9F3095F8E444CD2592E0F0E6AF63A8AE174974D12C8F1D8)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByEmail](#contactquerycontactsbyemail10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| email | string | 是 | 联系人的邮箱地址。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByEmail('xxx@email.com', {
  attributes: [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail10+
queryContactsByEmail(context: Context, email: string, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据email、holder和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| email | string | 是 | 联系人的邮箱地址。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/4f/v3/88F6bR67R3GxVroYVmSKPw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=0709D88BBB86710EABFF98B125445F67BD4A25EB08FADCDEAF96EE0E17E7B450)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryContactsByEmail(context, 'xxx@email.com', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail(deprecated)
queryContactsByEmail(email: string, holder: Holder, attrs: ContactAttributes, callback: AsyncCallback<Array<Contact>>): void
根据email、holder和attrs查询联系人。使用callback异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/88/v3/fxIidl5TQm6rQQCiKqZf8w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=82C16B4521C564A09C72E0778D779B3827DB747FB844F99B8DC08EED5B9CA2BF)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByEmail](#contactquerycontactsbyemail10-3) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| email | string | 是 | 联系人的邮箱地址。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| attrs | [ContactAttributes](#contactattributes) | 是 | 联系人的属性列表。 |
| callback | AsyncCallback<Array<[Contact](#contact)>> | 是 | 回调函数。成功返回查询到的联系人对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryContactsByEmail('xxx@email.com', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME]
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
});
```
#### contact.queryContactsByEmail10+
queryContactsByEmail(context: Context, email: string, holder?: Holder, attrs?: ContactAttributes): Promise<Array<Contact>>
根据email、holder和attrs查询联系人。使用Promise异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| email | string | 是 | 联系人的邮箱地址。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回查询到的联系人数组对象。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/45/v3/tnX4XU9ARpCmtZ_E72OzQA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=08C549C6C2306D29CCE4D0746F87B4F051EEFE8DF5F33A2DC639CBADEEF46FA6)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryContactsByEmail(context, 'xxx@email.com', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContactsByEmail(deprecated)
queryContactsByEmail(email: string, holder?: Holder, attrs?: ContactAttributes): Promise<Array<Contact>>
根据email、holder和attrs查询联系人。使用Promise异步回调。该接口仅返回联系人信息中的id、key、Emails属性。如果要查询联系人的所有信息，建议使用 [queryContact](#contactquerycontact10-3) 接口，根据该接口返回的属性key查询。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/78/v3/KcGf0lsXT0O35JigxoTXug/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=36FB2EEFBE1CF9739B57F7AEB2133E13346F3FAD35C82F2AB1C6BB9C77A5B01D)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryContactsByEmail](#contactquerycontactsbyemail10-4) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| email | string | 是 | 联系人的邮箱地址。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
| attrs | [ContactAttributes](#contactattributes) | 否 | 联系人的属性列表，不传默认查询所有联系人属性。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Contact](#contact)>> | Promise对象。返回查询到的联系人数组对象。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryContactsByEmail('xxx@email.com', {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, {
  attributes: [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME]
});
promise.then((data) => {
  console.info(`Succeeded in querying Contacts By Email. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Contacts By Email. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryGroups10+
queryGroups(context: Context, callback: AsyncCallback<Array<Group>>): void
查询联系人的所有群组。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| callback | AsyncCallback<Array<[Group](#group)>> | 是 | 回调函数。成功返回查询到的群组对象数组；失败返回失败的错误码。 |
**错误码：**
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/49/v3/IXx5G-5cTQmHbtVpDf7TAg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=AFA0AE597DE033409CC87B94F423000EBDEEE7A1E461950C5FDBC4017756D059)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryGroups(context, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Groups. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Groups. data->${JSON.stringify(data)}`);
});
```
#### contact.queryGroups(deprecated)
queryGroups(callback: AsyncCallback<Array<Group>>): void
查询联系人的所有群组。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/bb/v3/pULxbicgRIi_yDxYFqe_0Q/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=E1AEEE71DB56EE9EF6158512FCAB2FA933CEF58826FAE2996059E170B5480B60)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryGroups](#contactquerygroups10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback<Array<[Group](#group)>> | 是 | 回调函数。成功返回查询到的群组对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryGroups((err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Groups. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Groups.. data->${JSON.stringify(data)}`);
});
```
#### contact.queryGroups10+
queryGroups(context: Context, holder: Holder, callback: AsyncCallback<Array<Group>>): void
根据holder查询联系人的所有群组。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Group](#group)>> | 是 | 回调函数。成功返回查询到的群组对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/de/v3/Bx2hnmYKQROCC8OiwB0cBA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=25240982CC675D4C304E787158A43F5D29A8F80F8D7AF7DF44B0E604F5FA2E5E)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryGroups(context, {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Groups. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Groups. data->${JSON.stringify(data)}`);
});
```
#### contact.queryGroups(deprecated)
queryGroups(holder: Holder, callback: AsyncCallback<Array<Group>>): void
根据holder查询联系人的所有群组。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b0/v3/kYXtqXU2RciqEDRGZS5AGw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=20D75F16EE6BA9E8A2EDC630ABA3B1FFFE5091246B37F34B2859761A408C8426)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryGroups](#contactquerygroups10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<Array<[Group](#group)>> | 是 | 回调函数。成功返回查询到的群组对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryGroups({
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Groups. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Groups. data->${JSON.stringify(data)}`);
});
```
#### contact.queryGroups10+
queryGroups(context: Context, holder?: Holder): Promise<Array<Group>>
根据holder查询联系人的所有群组。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人群组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Group](#group)>> | Promise对象。返回查询到的群组对象数组。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c1/v3/2BP_2bN7T52M_TM12D1Sgg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=6D530903CA3559B4C717B88CDB426171D981719F2FF9A9CA17BD79AE348D15F0)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryGroups(context, {
  holderId: 1,
  bundleName: "",
  displayName: ""
});
promise.then((data) => {
  console.info(`Succeeded in querying Groups. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Groups. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryGroups(deprecated)
queryGroups(holder?: Holder): Promise<Array<Group>>
根据holder查询联系人的所有群组。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a9/v3/IecTtEUcRxO1SJc72eaDmA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=492B337BBDC64F1004FF0A3491C19F98A7C60E26F6C28DF8201BA4F6FB49B6B8)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryGroups](#contactquerygroups10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人群组。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Group](#group)>> | Promise对象。返回查询到的群组对象数组。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryGroups({
  holderId: 1,
  bundleName: "",
  displayName: ""
});
promise.then((data) => {
  console.info(`Succeeded in querying Groups. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Groups. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryHolders10+
queryHolders(context: Context, callback: AsyncCallback<Array<Holder>>): void
查询所有创建联系人的应用信息。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| callback | AsyncCallback<Array<[Holder](#holder)>> | 是 | 回调函数。成功返回查询到的创建联系人应用信息的对象数组；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/56/v3/-YKDXNU3R5uSho2hdQNsZg/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=3A7F997B52B1FEB1860B0ED6DC89A6DA45149CECA5166787118C86F9A4362090)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryHolders(context, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Holders. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Holders. data->${JSON.stringify(data)}`);
});
```
#### contact.queryHolders(deprecated)
queryHolders(callback: AsyncCallback<Array<Holder>>): void
查询所有创建联系人的应用信息。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3f/v3/zgifB6bWQQGdoXW7SlRRJw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=33E2BE17AB7F0EAE7E46CF8BAD60A81620615BE629CACB4B408961684F2AC7F4)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryHolders](#contactqueryholders10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| callback | AsyncCallback<Array<[Holder](#holder)>> | 是 | 回调函数。成功返回查询到的创建联系人应用信息的对象数组；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryHolders((err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Holders. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Holders. data->${JSON.stringify(data)}`);
});
```
#### contact.queryHolders10+
queryHolders(context: Context): Promise<Array<Holder>>
查询所有创建联系人的应用信息。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Holder](#holder)>> | Promise对象。返回查询到的创建联系人应用信息的对象数组。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2c/v3/aocpQtZGQJe8zVoLN3iUlw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=EF7330B7DD0F15034F17A43851ACE681BF88AA39E3CB56396AAFAFB25568AACE)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryHolders(context);
promise.then((data) => {
  console.info(`Succeeded in querying Holders. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Holders. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryHolders(deprecated)
queryHolders(): Promise<Array<Holder>>
查询所有创建联系人的应用信息。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f1/v3/EKrk-pwLQKyKVIIdLVRHaA/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=1B24FCADDAEB9F5B462688B8B18EC0137F034E3F85FD8A046DAEC8B22FFA9929)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryHolders](#contactqueryholders10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<Array<[Holder](#holder)>> | Promise对象。返回查询到的创建联系人应用信息的对象数组。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryHolders();
promise.then((data) => {
  console.info(`Succeeded in querying Holders. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Holders. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryKey10+
queryKey(context: Context, id: number, callback: AsyncCallback<string>): void
根据联系人的id查询联系人的key。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 联系人对象的id属性。 |
| callback | AsyncCallback<string> | 是 | 回调函数。成功返回查询到的联系人对应的key；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/8d/v3/11WNyJ_sSBq58WxI3XVpbQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=F67631430C82AAE87EE51C6CC82D491E3A783893FB5DD68A347969B469716EC7)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryKey(context, 1, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Key. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Key. data->${JSON.stringify(data)}`);
});
```
#### contact.queryKey(deprecated)
queryKey(id: number, callback: AsyncCallback<string>): void
根据联系人的id查询联系人的key。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/42/v3/rquGU-rJQ3e2WZBsdblQvQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=FCE8520CB4F04C8FC54A78719B4E845E0B22B5F509199734E7F2966F8B1C982D)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryKey](#contactquerykey10) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 联系人对象的id属性。 |
| callback | AsyncCallback<string> | 是 | 回调函数。成功返回查询到的联系人对应的key；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryKey(1, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Key. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Key. data->${JSON.stringify(data)}`);
});
```
#### contact.queryKey10+
queryKey(context: Context, id: number, holder: Holder, callback: AsyncCallback<string>): void
根据联系人的id和holder查询联系人的key。使用callback异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 联系人对象的id属性。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<string> | 是 | 回调函数。成功返回查询到的联系人对应的key；失败返回失败的错误码。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/93/v3/Y93LftUaSGWbAC8Mx3efIw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=91C60B0A5DDF351DF529D05EE1CB9CE21856965B8DFFF5946E92DC31172E81BE)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
contact.queryKey(context, 1, {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Key. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Key. data->${JSON.stringify(data)}`);
});
```
#### contact.queryKey(deprecated)
queryKey(id: number, holder: Holder, callback: AsyncCallback<string>): void
根据联系人的id和holder查询联系人的key。使用callback异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/81/v3/rTvR2-9NSeOH4FCL8fAWNw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=AD0040B496EDD03E285E0BEFDD6CAF7E1DDAE97F0667E2FC5D679D8686E6F40B)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryKey](#contactquerykey10-1) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 联系人对象的id属性。 |
| holder | [Holder](#holder) | 是 | 创建联系人的应用信息。 |
| callback | AsyncCallback<string> | 是 | 回调函数。成功返回查询到的联系人对应的key；失败返回失败的错误码。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
contact.queryKey(1, {
  holderId: 1,
  bundleName: "",
  displayName: ""
}, (err: BusinessError, data) => {
  if (err) {
    console.error(`Failed to query Key. Code: ${err.code}, message: ${err.message}`);
    return;
  }
  console.info(`Succeeded in querying Key. data->${JSON.stringify(data)}`);
});
```
#### contact.queryKey10+
queryKey(context: Context, id: number, holder?: Holder): Promise<string>
根据联系人的id和holder查询联系人的key。使用Promise异步回调。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| id | number | 是 | 联系人对象的id属性。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<string> | Promise对象。返回查询到的联系人对应的key。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 401 | Parameter error. Possible causes: 1.Mandatory parameters are left unspecified. 2.Parameter verification failed. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/dd/v3/IXfxWOc5RUGh1QfHJ8w57w/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=BF1A4D3C5B99ABD3F77BEC1FFF5FFBE1B5718D81C42F67AEE14324AC35CC3E82)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { common } from '@kit.AbilityKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryKey(context, 1, {
  holderId: 1,
  bundleName: "",
  displayName: ""
});
promise.then((data) => {
  console.info(`Succeeded in querying Key. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Key. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryKey(deprecated)
queryKey(id: number, holder?: Holder): Promise<string>
根据联系人的id和holder查询联系人的key。使用Promise异步回调。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b1/v3/EznvXAxhQuGfPolZc3Dvnw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=905BB5EC7B6C93A7C427117BA44F0AED69A3288E4EAB18E2A8328421EFFCCB15)
从API version 7 开始支持，从API version 10 开始废弃，建议使用 [queryKey](#contactquerykey10-2) 替代。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| id | number | 是 | 联系人对象的id属性。 |
| holder | [Holder](#holder) | 否 | 创建联系人的应用信息，不传默认不使用该条件过滤联系人。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<string> | Promise对象。返回查询到的联系人对应的key。 |
**示例：**
```
import { BusinessError } from '@kit.BasicServicesKit';
let promise = contact.queryKey(1, {
  holderId: 1,
  bundleName: "",
  displayName: ""
});
promise.then((data) => {
  console.info(`Succeeded in querying Key. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query Key. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.queryContactsCount22+
queryContactsCount(context: Context): Promise<number>
查询所有联系人的数量。使用Promise异步回调。
**元服务API** ：从API version 22 开始，该接口支持在元服务中使用。
**需要权限** ：ohos.permission.READ_CONTACTS
**系统能力** ：SystemCapability.Applications.ContactsData
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | [Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context) | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象。返回查询到的联系人数量。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [Contacts错误码](errorcode-contacts.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission denied. |
| 16700001 | General error. |
**示例：**
```
import { common } from '@kit.AbilityKit';
import { BusinessError } from '@kit.BasicServicesKit';
// 请在组件内获取context。
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.queryContactsCount(context);
promise.then((data) => {
  console.info(`Succeeded in querying ContactsCount. data->${JSON.stringify(data)}`);
}).catch((err: BusinessError) => {
  console.error(`Failed to query ContactsCount. Code: ${err.code}, message: ${err.message}`);
});
```
#### contact.addContactViaUI15+
addContactViaUI(context: Context, contact: Contact): Promise<number>
调用新建联系人接口，打开新建联系人UI界面，新建完成。使用Promise异步回调。
**元服务API** : 从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象。返回添加的联系人id。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [Contacts错误码](errorcode-contacts.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
| 801 | The specified SystemCapability name was not found. |
| 16700001 | General error. |
| 16700102 | Failed to set value to contacts data. |
| 16700103 | User cancel. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/60/v3/_75qOyyxRSC0MTpgQkdhXQ/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=562EE7D47E17A80D533955DC1932C1C40B406669C1C78C70C8B16879649D25DE)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { common } from '@kit.AbilityKit';
import { BusinessError } from '@kit.BasicServicesKit';
// 请在组件内获取context。
let contactInfo: contact.Contact = {
  name: {
    fullName: 'xxx'
  },
  phoneNumbers: [{
    phoneNumber: '138xxxxxx'
  }]
}
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.addContactViaUI(context, contactInfo);
promise.then((data) => {
    console.info(`Succeeded in add Contact via UI.data->${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to add Contact via UI. Code: ${err.code}, message: ${err.message}`);
  });
```
#### contact.saveToExistingContactViaUI15+
saveToExistingContactViaUI(context: Context, contact: Contact): Promise<number>
调用保存至已有联系人接口，选择联系人UI界面并完成编辑。使用Promise异步回调。
**元服务API** : 从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
**参数：**
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| context | Context | 是 | 应用上下文Context，Stage模型的应用Context定义见[Context](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-application-context)。 |
| contact | [Contact](#contact) | 是 | 联系人信息。 |
**返回值：**
| 类型 | 说明 |
| --- | --- |
| Promise<number> | Promise对象。返回添加的联系人id。 |
**错误码：**
以下错误码的详细介绍请参见 [通用错误码说明文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/errorcode-universal) 和 [Contacts错误码](errorcode-contacts.md) 。
| 错误码ID | 错误信息 |
| --- | --- |
| 401 | Parameter error. Possible causes: Mandatory parameters are left unspecified. |
| 801 | The specified SystemCapability name was not found. |
| 16700001 | General error. |
| 16700101 | Failed to get value to contacts data. |
| 16700102 | Failed to set value to contacts data. |
| 16700103 | User cancel. |
**示例：**
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f5/v3/TydUykD2SNa6fl0t90nS8A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=62F11A8328CD73CED9CC2A9F1DD327744B5D722FA24388A5E63BA872C95B4AA1)
在本文档的示例中，通过this.context来获取UIAbilityContext，其中this代表继承自UIAbility的UIAbility实例。如需要在页面中使用UIAbilityContext提供的能力，请参见 [获取UIAbility的上下文信息](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/uiability-usage) 。
```
import { common } from '@kit.AbilityKit';
import { BusinessError } from '@kit.BasicServicesKit';
// 请在组件内获取context。
let contactInfo: contact.Contact = {
  id: 1,
  name: {
    fullName: 'xxx'
  },
  phoneNumbers: [{
    phoneNumber: '138xxxxxx'
  }]
}
let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
let promise = contact.saveToExistingContactViaUI(context, contactInfo);
promise.then((data) => {
    console.info(`Succeeded in save to existing Contact via UI.data->${JSON.stringify(data)}`);
  }).catch((err: BusinessError) => {
    console.error(`Failed to save to existing Contact via UI. Code: ${err.code}, message: ${err.message}`);
  });
```
#### ContactSelectionOptions10+
选择联系人条件。
**系统能力** ：SystemCapability.Applications.Contacts
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| isMultiSelect10+ | boolean | 否 | 是 | 是否为多选，true:多选，false:单选。默认值为false。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| maxSelectable15+ | number | 否 | 是 | 联系人选择数量上限。默认值为10000。**元服务API**：从API version 15 开始，该接口支持在元服务中使用。 |
| isDisplayedByName15+ | boolean | 否 | 是 | 是否按联系人姓名维度展示，true:按联系人姓名维度展示，false:按联系人号码维度展示。默认值为false。**元服务API**：从API version 15 开始，该接口支持在元服务中使用。 |
| filter15+ | [ContactSelectionFilter](#contactselectionfilter15) | 否 | 是 | 联系人查询过滤器。**元服务API**：从API version 15 开始，该接口支持在元服务中使用。 |
#### ContactSelectionFilter15+
联系人查询过滤器。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| filterClause | [FilterClause](#filterclause15) | 否 | 否 | 过滤条件。 |
| filterType | [FilterType](#filtertype15) | 否 | 否 | 过滤类型。 |
#### FilterType15+
枚举，联系人过滤类型。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 值 | 说明 |
| --- | --- | --- |
| SHOW_FILTER | 0 | 仅展示符合过滤条件的联系人。**系统能力**：SystemCapability.Applications.Contacts |
| DEFAULT_SELECT | 1 | 默认勾选符合过滤条件的联系人。**系统能力**：SystemCapability.Applications.Contacts |
| SHOW_FILTER_AND_DEFAULT_SELECT | 2 | 默认勾选仅展示符合过滤条件的联系人。**系统能力**：SystemCapability.Applications.Contacts |
#### FilterClause15+
联系人过滤条件。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| id | Array<[FilterOptions](#filteroptions15)> | 否 | 是 | 联系人id。 |
| name | Array<[FilterOptions](#filteroptions15)> | 否 | 是 | 联系人姓名。 |
| dataItem | [DataFilter](#datafilter15) | 否 | 是 | 联系人数据过滤项。 |
| focusModeList | Array<[FilterOptions](#filteroptions15)> | 否 | 是 | 专注模式。 |
#### FilterOptions15+
联系人过滤参数。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| filterCondition | [FilterCondition](#filtercondition15) | 否 | 否 | 过滤条件。 |
| value | string | ValueType[] | 否 | 是 | 过滤值，默认为undefined。 |
#### FilterCondition15+
枚举，过滤条件。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 值 | 说明 |
| --- | --- | --- |
| IS_NOT_NULL | 0 | 对应字段不为空。**系统能力**：SystemCapability.Applications.Contacts |
| EQUAL_TO | 1 | 对应字段等于某值。**系统能力**：SystemCapability.Applications.Contacts |
| NOT_EQUAL_TO | 2 | 对应字段不等于某值。**系统能力**：SystemCapability.Applications.Contacts |
| IN | 3 | 对应字段值在某数组中。**系统能力**：SystemCapability.Applications.Contacts |
| NOT_IN | 4 | 对应字段值不在某数组中。**系统能力**：SystemCapability.Applications.Contacts |
| CONTAINS | 5 | 对应字段值包含某值**系统能力**：SystemCapability.Applications.Contacts。 |
#### DataFilter15+
联系人数据过滤项。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.Contacts
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| field | [DataField](#datafield15) | 否 | 否 | 联系人数据字段。 |
| options | Array<[FilterOptions](#filteroptions15)> | 否 | 否 | 过滤参数。 |
#### DataField15+
枚举，联系人数据字段。
**元服务API** ：从API version 15 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 值 | 说明 |
| --- | --- | --- |
| EMAIL | 0 | 联系人邮箱。**系统能力**：SystemCapability.Applications.Contacts。 |
| PHONE | 1 | 联系人电话。**系统能力**：SystemCapability.Applications.Contacts。 |
| ORGANIZATION | 2 | 联系人单位。**系统能力**：SystemCapability.Applications.Contacts。 |
#### Contact
联系人对象类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| INVALID_CONTACT_ID | number | -1 | 默认联系人的id。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| id | number | 是 | 是 | 联系人的id，由系统自动生成。 |
| key | string | 是 | 是 | 联系人的key，由系统自动生成。 |
| contactAttributes | [ContactAttributes](#contactattributes) | 否 | 是 | 联系人的属性列表。 |
| emails | [Email](#email)[] | 否 | 是 | 联系人的邮箱地址列表。 |
| events | [Event](#event)[] | 否 | 是 | 联系人的生日、周年纪念等重要日期列表。 |
| groups | [Group](#group)[] | 否 | 是 | 联系人的群组列表。 |
| imAddresses | [ImAddress](#imaddress)[] | 否 | 是 | 联系人的即时消息地址列表。 |
| phoneNumbers | [PhoneNumber](#phonenumber)[] | 否 | 是 | 联系人的电话号码列表。 |
| portrait | [Portrait](#portrait) | 否 | 是 | 联系人的头像。 |
| postalAddresses | [PostalAddress](#postaladdress)[] | 否 | 是 | 联系人的邮政地址列表。 |
| relations | [Relation](#relation)[] | 否 | 是 | 联系人的关系列表。 |
| sipAddresses | [SipAddress](#sipaddress)[] | 否 | 是 | 联系人的会话发起协议(SIP)地址列表。 |
| websites | [Website](#website)[] | 否 | 是 | 联系人的网站列表。 |
| name | [Name](#name) | 否 | 是 | 联系人的姓名。 |
| nickName | [NickName](#nickname) | 否 | 是 | 联系人的昵称。 |
| note | [Note](#note) | 否 | 是 | 联系人的备注。 |
| organization | [Organization](#organization) | 否 | 是 | 联系人的组织信息。 |
**对象创建示例：**
使用JSON格式创建联系人数据。
```
let myContact: contact.Contact = {
    phoneNumbers: [{
        phoneNumber: "138xxxxxxxx"
    }],
    name: {
        fullName: "fullName",
        namePrefix: "namePrefix"
    },
    nickName: {
        nickName: "nickName"
    }
};
```
#### ContactAttributes
联系人属性列表，一般作为入参用来标识希望查询的联系人属性。
当传入为null时，默认查询全部属性。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| attributes | [Attribute](#attribute)[] | 否 | 否 | 联系人属性列表。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let contactAttributes: contact.ContactAttributes = {
    attributes: [
        contact.Attribute.ATTR_EMAIL,
        contact.Attribute.ATTR_NAME,
        contact.Attribute.ATTR_PHONE
    ]
};
```
#### Attribute
枚举，联系人属性列表。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 值 | 说明 |
| --- | --- | --- |
| ATTR_CONTACT_EVENT | 0 | 联系人的生日、周年纪念等重要日期。 |
| ATTR_EMAIL | 1 | 联系人的邮箱地址。 |
| ATTR_GROUP_MEMBERSHIP | 2 | 联系人的群组。 |
| ATTR_IM | 3 | 联系人的即时消息地址。 |
| ATTR_NAME | 4 | 联系人的姓名。 |
| ATTR_NICKNAME | 5 | 联系人的昵称。 |
| ATTR_NOTE | 6 | 联系人的备注。 |
| ATTR_ORGANIZATION | 7 | 联系人的组织信息。 |
| ATTR_PHONE | 8 | 联系人的电话号码。 |
| ATTR_PORTRAIT | 9 | 联系人的头像。 |
| ATTR_POSTAL_ADDRESS | 10 | 联系人的邮政地址。 |
| ATTR_RELATION | 11 | 联系人的关系。 |
| ATTR_SIP_ADDRESS | 12 | 联系人的会话发起协议(SIP)地址。 |
| ATTR_WEBSITE | 13 | 联系人的网站。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let attributes = [contact.Attribute.ATTR_EMAIL, contact.Attribute.ATTR_NAME, contact.Attribute.ATTR_PHONE];
```
#### Email
联系人的邮箱。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | 0 | 自定义邮箱类型。 |
| EMAIL_HOME | number | 1 | 家庭邮箱类型。 |
| EMAIL_WORK | number | 2 | 工作邮箱类型。 |
| EMAIL_OTHER | number | 3 | 其它邮箱类型。 |
| INVALID_LABEL_ID | number | -1 | 无效邮箱类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| email | string | 否 | 否 | 邮箱地址。 |
| labelName | string | 否 | 是 | 邮箱的类型名称。 |
| displayName | string | 否 | 是 | 邮箱的显示名称。 |
| labelId | number | 否 | 是 | 邮箱的类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let email: contact.Email = {
    email: "xxx@email.com",
    displayName: "displayName"
}
```
或使用new一个Email对象的方式创建数据。
```
let email = new contact.Email();
email.email = "xxx@email.com";
```
#### Holder
创建联系人的应用信息类。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| bundleName | string | 是 | 否 | Bundle名称，值为com.ohos.contacts。 |
| displayName | string | 是 | 是 | 应用名称。 |
| holderId | number | 否 | 是 | 应用Id。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let holder: contact.Holder = {
  bundleName: "com.ohos.contacts",
  displayName: "displayName",
  holderId: 1
};
```
#### Event
联系人事件类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | 0 | 自定义事件类型。 |
| EVENT_ANNIVERSARY | number | 1 | 周年纪念事件类型。 |
| EVENT_OTHER | number | 2 | 其它事件类型。 |
| EVENT_BIRTHDAY | number | 3 | 生日事件类型。 |
| INVALID_LABEL_ID | number | -1 | 无效事件类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| eventDate | string | 否 | 否 | 事件的日期。 |
| labelName | string | 否 | 是 | 事件类型名称。 |
| labelId | number | 否 | 是 | 事件类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let event: contact.Event = {
    eventDate: "2000-01-01"
};
```
或使用new一个Event对象的方式创建数据。
```
let event = new contact.Event();
event.eventDate = "2000-01-01";
```
#### Group
联系人的群组类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| groupId | number | 否 | 是 | 联系人群组的Id。 |
| title | string | 否 | 否 | 联系人群组的名称。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let group: contact.Group = {
    groupId: 1,
    title: "title"
};
```
#### ImAddress
联系人的即时消息地址。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | -1 | 自定义即时消息类型。 |
| IM_AIM | number | 0 | AIM即时消息类型。 |
| IM_MSN | number | 1 | MSN即时消息类型。 |
| IM_YAHOO | number | 2 | YAHOO即时消息类型。 |
| IM_SKYPE | number | 3 | SKYPE即时消息类型。 |
| IM_QQ | number | 4 | QQ即时消息类型。 |
| IM_ICQ | number | 6 | ICQ即时消息类型。 |
| IM_JABBER | number | 7 | JABBER即时消息类型。 |
| INVALID_LABEL_ID | number | -2 | 无效的即时消息类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| imAddress | string | 否 | 否 | 即时消息地址。 |
| labelName | string | 否 | 是 | 即时消息类型名称。 |
| labelId | number | 否 | 是 | 即时消息类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let imAddress: contact.ImAddress = {
    imAddress: "imAddress",
    labelName: "labelName"
};
```
或使用new一个ImAddress对象的方式创建数据。
```
let imAddress = new contact.ImAddress();
imAddress.imAddress = "imAddress";
```
#### Name
联系人的名字类。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| familyName | string | 否 | 是 | 联系人的家庭姓名。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| familyNamePhonetic | string | 否 | 是 | 联系人的家庭姓名拼音。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| fullName | string | 否 | 否 | 联系人的全名。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| givenName | string | 否 | 是 | 联系人的名称(firstName)。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| givenNamePhonetic | string | 否 | 是 | 联系人的名称拼音。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| middleName | string | 否 | 是 | 联系人的中间名。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| middleNamePhonetic | string | 否 | 是 | 联系人的中间名拼音。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| namePrefix | string | 否 | 是 | 联系人的姓名前缀。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| nameSuffix | string | 否 | 是 | 联系人的姓名后缀。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| hasName22+ | boolean | 否 | 是 | 联系人信息中是否包含姓名。true表示包含，false表示不包含。**元服务API**：从API version 22 开始，该接口支持在元服务中使用。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let name: contact.Name = {
    familyName: "familyName",
    fullName: "fullName"
};
```
#### NickName
联系人的昵称类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| nickName | string | 否 | 否 | 联系人的昵称。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let nickName: contact.NickName = {
    nickName: "nickName"
};
```
#### Note
联系人的备注类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| noteContent | string | 否 | 否 | 联系人的备注内容。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let note: contact.Note = {
    noteContent: "noteContent"
};
```
#### Organization
联系人的组织类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| name | string | 否 | 否 | 单位名称。 |
| title | string | 否 | 是 | 职位名称。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let organization: contact.Organization = {
    name: "name",
    title: "title"
};
```
#### PhoneNumber
联系人电话号码类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | 0 | 自定义电话类型。 |
| NUM_HOME | number | 1 | 家庭电话类型。 |
| NUM_MOBILE | number | 2 | 移动电话类型。 |
| NUM_WORK | number | 3 | 工作电话类型。 |
| NUM_FAX_WORK | number | 4 | 工作传真电话类型。 |
| NUM_FAX_HOME | number | 5 | 家庭传真电话类型。 |
| NUM_PAGER | number | 6 | 寻呼机电话类型。 |
| NUM_OTHER | number | 7 | 其它电话类型。 |
| NUM_CALLBACK | number | 8 | 回呼电话类型。 |
| NUM_CAR | number | 9 | 车机电话类型。 |
| NUM_COMPANY_MAIN | number | 10 | 公司电话类型。 |
| NUM_ISDN | number | 11 | 综合业务数字网(ISDN)电话类型。 |
| NUM_MAIN | number | 12 | 主电话类型。 |
| NUM_OTHER_FAX | number | 13 | 其它传真类型。 |
| NUM_RADIO | number | 14 | 无线电话类型。 |
| NUM_TELEX | number | 15 | 电传电话类型。 |
| NUM_TTY_TDD | number | 16 | 电传打字机(TTY)或测试驱动开发(TDD)电话类型。 |
| NUM_WORK_MOBILE | number | 17 | 工作移动电话类型。 |
| NUM_WORK_PAGER | number | 18 | 工作寻呼机电话类型。 |
| NUM_ASSISTANT | number | 19 | 助理电话类型。 |
| NUM_MMS | number | 20 | 彩信电话类型。 |
| INVALID_LABEL_ID | number | -1 | 无效电话类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| labelName | string | 否 | 是 | 电话号码类型名称。 |
| phoneNumber | string | 否 | 否 | 电话号码。 |
| labelId | number | 否 | 是 | 电话号码类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let phoneNumber: contact.PhoneNumber = {
    phoneNumber: "138xxxxxxxx",
    labelId: contact.PhoneNumber.NUM_HOME
};
```
或使用new一个PhoneNumber对象的方式创建数据。
```
let phoneNumber = new contact.PhoneNumber();
phoneNumber.phoneNumber = "138xxxxxxxx";
```
#### Portrait
联系人的头像类。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/2e/v3/SofWZedHT22AlDGRcb51Pw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093806Z&HW-CC-Expire=86400&HW-CC-Sign=0E9838DA4265922A3724D27F212C83C70287DA0500295B1F49E8332F2A47E1CA)
从API version 22开始，支持通过uri和 [PixelMap](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap) 格式设置联系人头像资源(暂不支持通过 [addContactViaUI](#contactaddcontactviaui15) 、 [saveToExistingContactViaUI](#contactsavetoexistingcontactviaui15) 接口设置)。
uri为可访问的联系人头像文件地址， [PixelMap](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap) 为通过联系人头像资源生成的 [PixelMap](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap) 对象。
从API version 22开始，支持通过uri格式读取联系人头像资源，该格式仅支持以 [fs.open](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-file-fs) 方式打开，无法直接在Image组件内显示，需读取后转换为 [PixelMap](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap) 格式显示。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| uri | string | 否 | 否 | uri格式联系人头像。**元服务API**：从API version 11 开始，该接口支持在元服务中使用。 |
| photo22+ | [image.PixelMap](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/arkts-apis-image-pixelmap) | 否 | 是 | PixelMap格式的联系人头像。**元服务API**：从API version 22 开始，该接口支持在元服务中使用。 |
**对象创建示例：**
使用JSON格式创建数据。
```
import { BusinessError } from '@kit.BasicServicesKit';
import { image } from '@kit.ImageKit';
async function SetPortraitUri(uri: string) {
  let portrait: contact.Portrait = {
    uri: uri
  };
}
async function SetPortraitPixelMap(photo: image.PixelMap) {
  let portrait: contact.Portrait = {
    uri: "",
    photo: photo
  };
}
```
#### PostalAddress
联系人的邮政地址类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | 0 | 自定义邮政地址类型。 |
| ADDR_HOME | number | 1 | 家庭地址类型。 |
| ADDR_WORK | number | 2 | 工作地址类型。 |
| ADDR_OTHER | number | 3 | 其它地址类型。 |
| INVALID_LABEL_ID | number | -1 | 无效地址类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| city | string | 否 | 是 | 联系人所在的城市。 |
| country | string | 否 | 是 | 联系人所在的国家。 |
| labelName | string | 否 | 是 | 邮政地址类型名称。 |
| neighborhood | string | 否 | 是 | 联系人的邻居。 |
| pobox | string | 否 | 是 | 联系人的邮箱。 |
| postalAddress | string | 否 | 否 | 联系人的邮政地址。 |
| postcode | string | 否 | 是 | 联系人所在区域的邮政编码。 |
| region | string | 否 | 是 | 联系人所在的区域。 |
| street | string | 否 | 是 | 联系人所在的街道。 |
| labelId | number | 否 | 是 | 邮政地址类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let postalAddress: contact.PostalAddress = {
    city: "city",
    postalAddress: "postalAddress"
};
```
或使用new一个PostalAddress对象的方式创建数据。
```
let postalAddress = new contact.PostalAddress();
postalAddress.city = "city";
postalAddress.postalAddress = "postalAddress";
```
#### Relation
联系人的关系类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | 0 | 自定义关系类型。 |
| RELATION_ASSISTANT | number | 1 | 助手关系类型。 |
| RELATION_BROTHER | number | 2 | 兄弟关系类型。 |
| RELATION_CHILD | number | 3 | 子女关系类型。 |
| RELATION_DOMESTIC_PARTNER | number | 4 | 同居同伴关系类型。 |
| RELATION_FATHER | number | 5 | 父亲关系类型。 |
| RELATION_FRIEND | number | 6 | 朋友关系类型。 |
| RELATION_MANAGER | number | 7 | 管理者关系类型。 |
| RELATION_MOTHER | number | 8 | 母亲关系类型。 |
| RELATION_PARENT | number | 9 | 父母关系类型。 |
| RELATION_PARTNER | number | 10 | 合作伙伴关系类型。 |
| RELATION_REFERRED_BY | number | 11 | 推荐人关系类型。 |
| RELATION_RELATIVE | number | 12 | 亲属关系类型。 |
| RELATION_SISTER | number | 13 | 姐妹关系类型。 |
| RELATION_SPOUSE | number | 14 | 配偶关系类型。 |
| INVALID_LABEL_ID | number | -1 | 无效的关系类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| labelName | string | 否 | 是 | 关系类型名称。 |
| relationName | string | 否 | 否 | 关系名称。 |
| labelId | number | 否 | 是 | 关系类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let relation: contact.Relation = {
    relationName: "relationName",
    labelId: contact.Relation.RELATION_ASSISTANT
};
```
或使用new一个Relation对象的方式创建数据。
```
let relation = new contact.Relation();
relation.relationName = "relationName";
relation.labelId = contact.Relation.RELATION_ASSISTANT;
```
#### SipAddress
联系人的会话发起协议(SIP)地址类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
#### 常量
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 值 | 说明 |
| --- | --- | --- | --- |
| CUSTOM_LABEL | number | 0 | 自定义会话发起协议(SIP)地址类型。 |
| SIP_HOME | number | 1 | 家庭会话发起协议(SIP)地址类型。 |
| SIP_WORK | number | 2 | 工作会话发起协议(SIP)地址类型。 |
| SIP_OTHER | number | 3 | 其它会话发起协议(SIP)地址类型。 |
| INVALID_LABEL_ID | number | -1 | 无效会话发起协议(SIP)地址类型。 |
#### 属性
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| labelName | string | 否 | 是 | 会话发起协议(SIP)地址类型名称。 |
| sipAddress | string | 否 | 否 | 会话发起协议(SIP)地址。 |
| labelId | number | 否 | 是 | 会话发起协议(SIP)地址类型。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let sipAddress: contact.SipAddress = {
    sipAddress: "sipAddress"
};
```
或使用new一个SipAddress对象的方式创建数据。
```
let sipAddress = new contact.SipAddress();
sipAddress.sipAddress = "sipAddress";
```
#### Website
联系人的网站信息类。
**元服务API** ：从API version 11 开始，该接口支持在元服务中使用。
**系统能力** ：SystemCapability.Applications.ContactsData
| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| website | string | 否 | 否 | 联系人的网站信息。 |
**对象创建示例：**
使用JSON格式创建数据。
```
let website: contact.Website = {
    website: "website"
};
```