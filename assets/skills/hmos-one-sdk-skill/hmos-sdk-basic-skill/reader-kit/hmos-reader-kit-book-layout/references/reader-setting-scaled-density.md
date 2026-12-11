# 监听文本缩放因子变化

## 功能概述

在智慧多窗等场景时，文本缩放因子 Display.scaledDensity 属性会发生变化。如果文本缩放因子的值与当前值不符，开发者需要更新 ReaderSetting 的scaledDensity属性，触发ReaderComponentController组件控制器的setPageConfig接口重新进行页面排版。

## 接口说明

监听文本缩放因子变化主要涉及以下接口：

| 接口名 | 描述 |
| --- | --- |
| display.on('change', callback) | 监听屏幕属性变化事件 |
| display.getDefaultDisplaySync() | 获取默认显示设备信息 |
| Display.scaledDensity | 系统显示文本的缩放因子 |
| ReaderSetting.scaledDensity | 阅读器页面排版属性中的缩放因子设置 |
| setPageConfig(pageConfig: ReaderSetting) | 设置或者修改页面排版属性 |

## 开发准备

在监听文本缩放因子变化之前，请先确保已经完成构建阅读器。

## 开发步骤

### 1. 导入相关模块

```typescript
import { display } from '@kit.ArkUI';
import { hilog } from '@kit.PerformanceAnalysisKit';
import { readerCore } from '@kit.ReaderKit';
```

### 2. 注册缩放因子变化监听

通过 display.on 接口监听文本缩放因子的变化。在监听接口中比对系统值与当前值是否一致，如果不一致则通过应用级变量的状态管理 AppStorage 将isDensityChange值设为true，并退出阅读页。

```typescript
@Entry
@Component
struct Reader {
  private screenDensityCallBack: Callback<number> | null = null;
  
  aboutToAppear(): void {
    this.registerScreenDensityChange();
    hilog.info(0x0000, 'testTag',
      'aboutToAppear : current scaledDensity = ' + this.readerSetting.scaledDensity + 
      ', change scaledDensity = ' + display.getDefaultDisplaySync().scaledDensity);
  }
  
  registerScreenDensityChange() {
    this.screenDensityCallBack = (data: number) => {
      let displaySync = display.getDefaultDisplaySync();
      let scaledDensity = displaySync.scaledDensity;
      
      if (scaledDensity !== this.readerSetting.scaledDensity) {
        AppStorage.setOrCreate('isDensityChange', true);
        this.getUIContext().getRouter().back();
      }
    }
    display.on('change', this.screenDensityCallBack);
  }
  
  aboutToDisappear(): void {
    display.off('change', this.screenDensityCallBack);
  }
}
```

### 3. 上级页面监听状态变化

在阅读页的上级页面通过 @StorageLink 装饰器监听isDensityChange字段的变化。当退出阅读页时，会触发上级Index页面的onPageShow生命周期回调。若检测到isDensityChange字段值变更，将执行重新进入阅读页的方法。

```typescript
@Entry
@Component
struct Index {
  @StorageLink('isDensityChange') isDensityChange: boolean = false;
  
  onPageShow(): void {
    if (this.isDensityChange) {
      this.jumper();
      AppStorage.setOrCreate('isDensityChange', false);
    }
  }
  
  private jumper() {
    this.getUIContext().getRouter().pushUrl({ url: "pages/Reader" }).catch(() => {
      hilog.error(0x0000, 'testTag', 'pushUrl failed');
    });
  }
}
```

## 关键说明

1. **监听时机**：必须在阅读页面的 aboutToAppear 生命周期中注册监听
2. **注销时机**：必须在阅读页面的 aboutToDisappear 生命周期中注销监听
3. **状态管理**：使用 AppStorage 实现跨页面状态传递
4. **重新进入**：需要退出阅读页后重新进入才能使新的缩放因子生效
5. **进度保存**：建议在退出前保存阅读进度，重新进入时恢复进度