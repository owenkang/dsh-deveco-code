# quickBarManager（快捷栏管理服务）

> 本文档是从华为官方API参考文档镜像而来，仅供参考

本模块为应用提供接入快捷栏能力。应用可以通过接入相应的API，可自定义应用在快捷栏右键菜单。

**起始版本：** 6.0.2(22)

## 导入模块

```typescript
import { quickBarManager } from '@kit.DeskTopExtensionKit';
```

## 数据结构说明

详细的API定义、参数说明、返回值、错误码等请参考主文档 [SKILL.md](../SKILL.md) 中的相关章节，或访问华为官方文档：desktop-quickbar-extension-manager.md

## 主要数据结构

### quickBarManager.QuickTaskInfo
快捷栏菜单任务的详细参数。

### quickBarManager.QuickTask
应用的快捷栏菜单任务的信息。

### quickBarManager.ParameterItem
快捷栏菜单任务的自定义参数。

### quickBarManager.CustomCategory
应用的快捷栏菜单分组的信息。

## 主要API方法

- addCustomCategory: 添加快捷栏分组
- addQuickTask: 添加快捷栏任务
- getCustomCategories: 获取所有分组
- getTasksFromCategory: 获取分组下的任务
- updateCustomCategory: 更新分组
- updateQuickTask: 更新任务
- deleteQuickTask: 删除任务
- deleteCustomCategory: 删除分组
- addQuickBarGroup: 增加窗口分组
- deleteQuickBarGroup: 删除窗口分组
- getQuickBarGroups: 获取所有窗口分组
- setWindowToGroup: 设置窗口到分组

详细的API参数、返回值和错误码请参考官方文档。