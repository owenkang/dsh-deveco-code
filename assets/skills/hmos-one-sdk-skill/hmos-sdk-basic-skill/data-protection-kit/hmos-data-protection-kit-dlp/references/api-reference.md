# API Reference - 数据防泄漏服务 (DLP)

## 概述

实现HarmonyOS数据防泄漏服务开发能力,支持DLP文件访问、权限管理、沙箱环境适配、配置信息共享,需要域账号环境和Stage模型,适用于企业文档安全防护、敏感数据访问控制场景。DLP是系统级的数据防泄漏解决方案,通过端云协同认证实现文件的权限管理、加密存储和授权访问。

## 核心API (ArkTS)

### dlpPermission.isDLPFile(uri: string): Promise\<boolean\>

判断指定URI的文件是否为DLP文件。

### dlpPermission.getDLPFileAccessPolicy(uri: string): Promise\<DLPFileAccessPolicy\>

获取DLP文件的访问策略,包括只读、编辑、完全控制等权限。

### dlpPermission.setDLPFileAccessPolicy(uri: string, policy: DLPFileAccessPolicy): Promise\<void\>

设置DLP文件的访问权限策略。

### dlpPermission.isInSandBox(): Promise\<boolean\>

判断当前是否运行在DLP沙箱环境中。

### dlpPermission.getDLPScope(): Promise\<DLPScope\>

获取当前DLP域信息。

## 权限类型

- 只读 (READ_ONLY)
- 编辑 (EDIT)
- 完全控制 (FULL_CONTROL)

## 前置条件

- 需要域账号环境
- 需要Stage模型
- 需申请ohos.permission.ACCESS_DLP_FILE权限
