# 加载3DGS模型
---
# 加载3DGS模型
#### 适用场景
支持的3DGS模块格式包括：MP4、PLY、GLB三种格式。
效果如下图所示：
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ff/v3/2VpVvYT9Qgex0IaHQ6EiLg/zh-cn_image_0000002628861402.png?HW-CC-KV=V1&HW-CC-Date=20260701T105116Z&HW-CC-Expire=86400&HW-CC-Sign=0BCA05B46BC11DCC4E389938B4B162D1C332EB8EC4D6CEF4E3765A587E24D11B)
#### 接口说明
以下仅列出本指南示例代码中调用的部分主要接口：
| 接口名 | 描述 |
| --- | --- |
| static loadGSNode(scene:[Scene](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-scene), params:[GSImportSettings](spatial-recon-gsimport.md), parent?:[Node](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-scene-nodes)): Promise<[GSNode](spatial-recon-gsnode.md)> | 加载3DGS模型。 |
#### 开发步骤
1.
从entry目录进入/src/main/ets/entryability/EntryAbility.ets文件，导入空间建模模块。
```typescript
import { spatialRender } from '@kit.SpatialReconKit';
import { Scene, RenderContext } from '@kit.ArkGraphics3D'
```
2.
加载当前场景的上下文。
```typescript
let renderContext: RenderContext | null = Scene.getDefaultRenderContext();
```
3.
调用加载3DGS模型接口。
```typescript
if (renderContext != null) {
  renderContext.loadPlugin(spatialRender.GSPlugin.PLUGIN_ID);
  let scene = Scene.load().then(async (scene: Scene) => {
    let uri = "OhosRawFile://assets/gltf/model.glb"; // 3DGS模型的uri，根据实际情况修改
    let offset = 0;
    let gsNodeext: spatialRender.GSNode = await spatialRender.GSPlugin.loadGSNode(scene, {uri, offset}, scene.root);
  });
}
```

## API参考文档

### Scene API
- [Scene参考文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-scene)
- 主要接口：
  - `static load(uri?: ResourceStr): Promise<Scene>` - 加载场景
  - `static getDefaultRenderContext(): RenderContext | null` - 获取渲染上下文

### RenderContext API
- [RenderContext参考文档](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/js-apis-inner-scene)
- 主要接口：
  - `loadPlugin(name: string): Promise<boolean>` - 加载插件

### GSPlugin API
- [GSPlugin参考文档](spatial-recon-gsplugin.md)
- 主要接口：
  - `static loadGSNode(scene, params, parent?): Promise<GSNode>` - 加载3DGS模型
- 常量：
  - `PLUGIN_ID` - 插件ID常量

### GSImportSettings API
- [GSImportSettings参考文档](spatial-recon-gsimport.md)
- 属性：
  - `uri: string` - 3DGS模型路径
  - `offset: number` - 数据偏移量（可选，默认0）

### GSNode API
- [GSNode参考文档](spatial-recon-gsnode.md)
- 继承自Node，包含3DGS模型的特有属性和方法