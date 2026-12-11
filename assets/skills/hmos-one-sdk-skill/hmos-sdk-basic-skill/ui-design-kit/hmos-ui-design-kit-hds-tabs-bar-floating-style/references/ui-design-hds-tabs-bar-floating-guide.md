# 设置页签栏的悬浮样式

## 场景介绍

从6.1.0(23) 版本开始，新增支持设置页签栏的悬浮样式以及迷你栏。

## 页签栏

页签栏悬浮样式如下图所示：

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/f1/v3/j6daWJrrRvOvgxbFn_4_ng/zh-cn_image_0000002659220243.png?HW-CC-KV=V1&HW-CC-Date=20260701T104731Z&HW-CC-Expire=86400&HW-CC-Sign=987016643321C93458DF5D8C2000146D0446D70F9398E98F1F6D50BDD131C64E)

## 迷你栏

迷你栏是新增的自定义区域，跟页签栏高度相等且水平对齐，支持展开和折叠两种样式。

迷你栏的折叠样式如下图所示：

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/56/v3/2Txbw5M4SimEKyayzT95FA/zh-cn_image_0000002628701052.png?HW-CC-KV=V1&HW-CC-Date=20260701T104731Z&HW-CC-Expire=86400&HW-CC-Sign=46C2AFE1E6EAB6C325F16E93C4DCB13D0A1CAA1C65A0C3ECA33B12B13FD57419)

迷你栏的展开样式如下图所示：

![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/53/v3/i2T6NxNqT-WCZcx8QPdhwA/zh-cn_image_0000002659100279.png?HW-CC-KV=V1&HW-CC-Date=20260701T104731Z&HW-CC-Expire=86400&HW-CC-Sign=0D73D1B292A6C75D307959E482BC2CAD9EA0787194278334FAE0B3194B7EC33C)

## 约束条件

1. 布局位置：设置[barPosition](ui-design-hdstabs.md)为BarPosition.End且[vertical](ui-design-hdstabs.md)为false，使页签栏置于容器底部。
2. 层级叠加：设置[barOverlap](ui-design-hdstabs.md)为true，使TabBar悬浮于TabContent。
3. 页签样式：使用[BottomTabBarStyle](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ts-container-tabcontent)（底部标签栏样式）或[CustomBuilder](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/ts-types)（自定义构建器）。

## 开发步骤

### 步骤1：导入模块

```typescript
// 从6.0.2(22)版本开始，无需手动导入HdsTabsAttribute。具体请参考HdsTabs的导入模块说明。
import { HdsTabs, HdsTabsAttribute, HdsTabsController, hdsMaterial } from '@kit.UIDesignKit';
```

### 步骤2：实现完整示例

```typescript
@Entry
@Component
struct Index {
  // 初始化HdsTabs控制器。
  private controller: HdsTabsController = new HdsTabsController();
  @Builder
  miniBarBuilder() {
    Row() {
      Column() {
        Image($r('app.media.alarm_stop'))
          .width(40)
          .height(40)
          .borderRadius(40)
      }.width(48).height(48).justifyContent(FlexAlign.Center).margin({left: 4, right: 4})
      Text('Hello')
      Column() {
        Image($r('sys.media.ohos_ic_public_pause'))
          .width(40)
          .height(40)
          .borderRadius(40)
      }.width(48).height(48).justifyContent(FlexAlign.Center)
    }
  }
  build() {
    Column() {
      HdsTabs({ controller: this.controller }) {
        TabContent() {
          Scroll() {
            Column(){
              Image($r('app.media.ocean'))
              Image($r('app.media.desert'))
              Image($r('app.media.mountain'))
              Image($r('app.media.sunset'))
            }
          }
        }
        .tabBar(new BottomTabBarStyle($r('sys.media.ohos_ic_public_clock'), 'Green'))
        TabContent() {
          Image($r('app.media.ocean'))
        }
        .tabBar(new BottomTabBarStyle($r('sys.media.wifi_router_fill'), 'Blue'))
        TabContent() {
          Image($r('app.media.ocean'))
        }
        .tabBar(new BottomTabBarStyle($r('sys.media.ohos_ic_public_clock'), 'Yellow'))
      }
      // 设置barOverlap为true，vertical为false，barPosition为BarPosition.End
      .barOverlap(true)
      .barPosition(BarPosition.End)
      .vertical(false)
      // 设置页签栏悬浮样式。
      .barFloatingStyle({
        barWidth: { smallWidth: 200, mediumWidth: 300, largeWidth: 400 },
        barBottomMargin: 28,
        gradientMask: { maskColor: '#66F1F3F5', maskHeight: 92 },
        systemMaterialEffect: {
          materialType: hdsMaterial.MaterialType.IMMERSIVE,
          materialLevel: hdsMaterial.MaterialLevel.ADAPTIVE
        },
        // 设置迷你栏，若不设置，则仅有页签栏。
        miniBar: {
          miniBarBuilder: () => this.miniBarBuilder()
        }
      })
    }
  }
}
```