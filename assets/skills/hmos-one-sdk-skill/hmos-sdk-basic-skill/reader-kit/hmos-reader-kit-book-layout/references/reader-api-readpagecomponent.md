# ReadPageComponent（阅读页组件）
---
# ReadPageComponent（阅读页组件）
本模块提供ReadPageComponent组件，HarmonyOS应用通过集成该组件可快速构建书籍阅读功能。
**起始版本：** 5.0.4(16)
#### 导入模块
```typescript
import { ReadPageComponent } from '@kit.ReaderKit';
```
#### ReadPageComponent
阅读页组件，支持对书籍排版内容的显示、多种翻页交互和翻页动效，以及翻页阅读过程中阅读器所需要的进度、行为感知能力。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/08/v3/TSGSf-ksTU2tbNO1AI-S2A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260401T093917Z&HW-CC-Expire=86400&HW-CC-Sign=29604490A044E4FD1BD1B4CB59877763BBB358DAB854A197E1F8B04647203CAC)
- 支持根据阅读排版设置[ReaderSetting](reader-read-core.md)对书籍内容进行按页进行排版、渲染。
- 支持适配不同的设备屏幕尺寸（Phone、PC/2in1、Tablet，包括横竖屏适配），并在此基础上支持通过点击、滑动的方式进行阅读交互，支持仿真、横滑翻页方式（包括翻页过程动效）。
- 支持排版结果通知能力，打开书籍或者触发翻页后按页提供当前页的排版结果信息[PageDataInfo](reader-read-core.md)。
**装饰器类型：** @Component
**元服务API：** 从版本5.0.4(16)开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Reader.ReaderService.ReaderCore
**起始版本：** 5.0.4(16)
**参数：**
| 参数名 | 类型 | 装饰器类型 | 说明 |
| --- | --- | --- | --- |
| controller | [ReaderComponentController](reader-read-core.md) | _ | ReadPageComponent控制器。 |
| readerCallback | AsyncCallback<readerCore.[ReaderComponentController](reader-read-core.md)> | _ | 回调函数。 |
#### build
build(): void
用于创建ReadPageComponent对象的构造函数。
**元服务API：** 从版本5.0.4(16)开始，该接口支持在元服务中使用。
**系统能力：** SystemCapability.Reader.ReaderService.ReaderCore
**起始版本：** 5.0.4(16)
**示例：**
```typescript
import { bookParser, readerCore, ReadPageComponent } from '@kit.ReaderKit';
import { common } from '@kit.AbilityKit';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { BusinessError } from '@kit.BasicServicesKit';
@Entry
@Component
struct Reader {
  private readerComponentController: readerCore.ReaderComponentController = new readerCore.ReaderComponentController();
  aboutToAppear(): void {
    this.init();
  }
  private async init() {
    try {
      // 通过提前导入到应用沙箱目录中的书籍文件，初始化书籍解析器
      let context = this.getUIContext().getHostContext() as common.UIAbilityContext;
      let filePath: string = `${context.filesDir}/abc.epub`;
      let bookParserHandler: bookParser.BookParserHandler = await bookParser.getDefaultHandler(filePath);
      let spineList: bookParser.SpineItem[] = bookParserHandler.getSpineList();
      let spineIndex: number = spineList[0].index;
      let domPos: string = '';
      await this.readerComponentController.init(context);
      this.readerComponentController.registerBookParser(bookParserHandler);
      this.readerComponentController.startPlay(spineIndex || 0, domPos);
      hilog.info(0x0000, 'testTag', `startPlay succeeded`);
    } catch (err) {
      hilog.error(0x0000, 'testTag', `failed to startPlay, Code is ${err.code}, message is ${err.message}`);
    }
  }
  aboutToDisappear(): void {
    this.readerComponentController.releaseBook();
  }
  build() {
    Stack() {
      ReadPageComponent({
        controller: this.readerComponentController,
        readerCallback: (err: BusinessError, data: readerCore.ReaderComponentController) => {
          this.readerComponentController = data;
        }
      })
    }.width('100%').height('100%').onClick(() => {
      // 支持在此实现点击拉起菜单栏功能
    })
  }
}
```