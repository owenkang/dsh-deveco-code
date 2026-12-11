# 应用接入快捷栏开发指南

> 本文档是从华为官方文档镜像而来，仅供参考

从6.0.2(22)开始，支持应用接入快捷栏。

## 场景介绍

快捷栏指的是PC/2in1设备的屏幕底部的图标区域，具体如下图。

应用接入快捷栏之后，快捷栏的应用图标菜单会显示应用自定义的菜单项，应用可以添加、删除、更新、查询菜单项。

## 接口说明

以下列出应用接入快捷栏菜单的相关API，具体API说明详见 [接口文档](desktop-quickbar-extension-manager.md) 。

Desktop Extension Kit相关API仅在PC/2in1设备上生效。

**表1** 应用接入快捷栏菜单相关功能接口介绍

| 接口名 | 描述 |
| --- | --- |
| getCustomCategories(context: common.Context): Promise<CustomCategory[]> | 获取所有在快捷栏菜单定义的分组。 |
| addCustomCategory(context: common.Context, categoryName: string): Promise<CustomCategory> | 添加快捷栏菜单分组。 |
| updateCustomCategory(context: common.Context, category: CustomCategory): Promise<void> | 更新快捷栏菜单分组。 |
| deleteCustomCategory(context: common.Context, categoryId: number): Promise<void> | 删除快捷栏菜单分组。 |
| getTasksFromCategory(context: common.Context, categoryId: number): Promise<QuickTask[]> | 获取某个快捷栏菜单的分组下的所有任务。 |
| addQuickTask(context: common.Context, categoryId: number, taskInfo: QuickTaskInfo): Promise<QuickTask> | 添加快捷栏菜单任务。 |
| updateQuickTask(context: common.Context, task: QuickTask): Promise<void> | 更新快捷栏菜单任务。 |
| deleteQuickTask(context: common.Context, taskId: number): Promise<void> | 删除快捷栏菜单任务。 |
| addQuickBarGroup(context: common.Context, group: QuickBarGroup): Promise<void> | 增加快捷栏分组。 |
| deleteQuickBarGroup(context: common.Context, groupKey: string): Promise<void> | 删除快捷栏分组。 |
| getQuickBarGroups(context: common.Context): Promise<QuickBarGroup[]> | 获取所有分组信息。 |
| setWindowToGroup(context: common.Context, windowid:string, groupKey?: string): Promise<void> | 给分组增加窗口。 |

## 快捷栏菜单分组开发步骤

详细的开发步骤请参考主文档 [SKILL.md](../SKILL.md) 中的"调用流程和步骤"章节。