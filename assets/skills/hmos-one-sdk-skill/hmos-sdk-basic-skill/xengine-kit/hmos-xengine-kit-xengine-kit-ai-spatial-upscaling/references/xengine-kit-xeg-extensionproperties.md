# XEG_ExtensionProperties
---
# XEG_ExtensionProperties
#### 概述
此结构体描述通过 [HMS_XEG_EnumerateDeviceExtensionProperties](xengine-kit-xengine.md) 接口查询到的XEngine扩展特性集合。
**起始版本：** 5.0.0(12)
**相关模块：** [XEngine](xengine-kit-xengine.md)
**所在头文件：** [xeg_vulkan_extension.h](xengine-kit-xeg-vulkan-extension-8h.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| char[extensionName](#extensionname)[[XEG_MAX_EXTENSION_NAME_SIZE](xengine-kit-xengine.md)] | XEngine支持的扩展特性名称。 |
| uint32_t[version](#version) | XEngine支持的扩展特性版本号。 |
#### 结构体成员变量说明
#### extensionName
```cpp
char XEG_ExtensionProperties::extensionName[XEG_MAX_EXTENSION_NAME_SIZE]
```
**描述**
XEngine支持的扩展特性名称。
#### version
```cpp
uint32_t XEG_ExtensionProperties::version
```
**描述**
XEngine支持的扩展特性版本号。