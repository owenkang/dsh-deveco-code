# Preview
---
# Preview
#### 概述
Preview Kit（文件预览服务）为应用提供便捷的文件快速预览服务。应用可以通过Preview Kit提供的预览API，快速启动预览界面，实现对各类文件的预览。
其中C API接口主要提供了文件打开加速功能，支持应用通过预加载机制提前加载文件，缩短用户打开文件时间，给用户提供流畅顺滑的爽感体验。
详见 [文件打开加速开发指南](preview-openfileboost.md) 。
**起始版本：** 5.0.3(15)
#### 汇总
#### 文件
| 名称 | 描述 |
| --- | --- |
| [open_file_boost.h](openfileboost-open__file__boost_8h.md) | 声明打开文件加速的API集合。 |
| [preview_kit.h](https://developer.huawei.com/consumer/cn/doc/harmonyos-references/openfileboost-preview__kit_8h) | 声明Preview Kit所包含的所有头文件。 |
#### 宏定义
| 名称 | 描述 |
| --- | --- |
| [MAX_BUFFER_LENGTH](openfileboost_preview.md)1024 | 沙箱路径最大长度1024。 |
#### 类型定义
| 名称 | 描述 |
| --- | --- |
| typedef[OpenFileBoost_AppState](openfileboost_preview.md)(*[HMS_OpenFileBoost_QueryAppState](openfileboost_preview.md)) (void) | 该函数在调用[HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md)推荐文件之前先调用，用于向app查询当前是否允许推荐文件给app。比如，如果应用处于前台焦点或者某些特殊状态，不适合预加载文件，app返回特定枚举值拒绝预加载。 |
| typedef[OpenFileBoost_CbErrCode](openfileboost_preview.md)(*[HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md)) (void* fileInfo) | 系统预测用户可能打开的文件，并通过该回调函数通知app，另外在某些场景下，比如当前系统可用内存不足，或者有其他文件更有可能被用户打开，则系统会通知app取消某些文件的预加载。 |
#### 枚举
| 名称 | 描述 |
| --- | --- |
| [OpenFileBoost_ErrCode](openfileboost_preview.md){OPEN_FILE_BOOST_SUCCESS = 0,OPEN_FILE_BOOST_PERMISSION_NOT_GRANTED = 201,OPEN_FILE_BOOST_INVALID_PARAM = 401,OPEN_FILE_BOOST_INTERNAL_ERROR = 1017200001,OPEN_FILE_BOOST_INSUFFICIENT_BUFFER = 1017200002,OPEN_FILE_BOOST_SERVICE_UNAVAILABLE = 1017200003,OPEN_FILE_BOOST_NO_MEMORY = 1017200004} | 文件打开加速的错误码定义。 |
| [OpenFileBoost_CbErrCode](openfileboost_preview.md){OPEN_FILE_BOOST_CALLBACK_SUCCESS = 0,OPEN_FILE_BOOST_CALLBACK_FAILURE = 1017210000} | 回调函数[HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md)的错误码定义，它用于app向系统返回回调函数执行结果。 |
| [OpenFileBoost_AppState](openfileboost_preview.md){OPEN_FILE_BOOST_APP_STATE_ALLOW_PRELOAD = 0,OPEN_FILE_BOOST_APP_STATE_REJECT_PRELOAD = 1,OPEN_FILE_BOOST_APP_STATE_FOREVER_REJECT_PRELOAD = 2} | app状态，用于指示app当前允许、拒绝或永久拒绝系统推荐预加载文件。 |
#### 函数
| 名称 | 描述 |
| --- | --- |
| [OpenFileBoost_ErrCode](openfileboost_preview.md)[HMS_OpenFileBoost_GetFdFromPreloadFileInfo](openfileboost_preview.md)(void* fileInfo, int32_t* fd) | 获取文件描述符信息。 |
| [OpenFileBoost_ErrCode](openfileboost_preview.md)[HMS_OpenFileBoost_GetSandboxPathFromPreloadFileInfo](openfileboost_preview.md)(void* fileInfo, char* sandboxPath, int32_t pathLen) | 获取沙箱路径信息。 |
| [OpenFileBoost_ErrCode](openfileboost_preview.md)[HMS_OpenFileBoost_RegisterFilePreload](openfileboost_preview.md)([HMS_OpenFileBoost_QueryAppState](openfileboost_preview.md)queryAppState,[HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md)filePreload,[HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md)cancelFilePreload) | 注册预加载回调。 |
| [OpenFileBoost_ErrCode](openfileboost_preview.md)[HMS_OpenFileBoost_UnregisterFilePreload](openfileboost_preview.md)(void) | 取消注册预加载回调。 |
| [OpenFileBoost_ErrCode](openfileboost_preview.md)[HMS_OpenFileBoost_NotifyPreloadHit](openfileboost_preview.md)(int32_t fd, char* sandboxPath, int32_t pathLen) | 当用户打开预加载文件时，app调用该接口通知系统预加载命中，这将有助于提高预加载文件预测的准确性。 |
#### 宏定义说明
#### MAX_BUFFER_LENGTH
```cpp
#define MAX_BUFFER_LENGTH   1024
```
**描述**
沙箱路径最大长度
**起始版本：** 5.0.3(15)
#### 类型定义说明
#### HMS_OpenFileBoost_OnFilePreload
```cpp
typedef OpenFileBoost_CbErrCode(*HMS_OpenFileBoost_OnFilePreload) (void* fileInfo)
```
**描述**
系统向应用推荐或取消推荐预加载文件的回调函数定义。系统预测用户可能打开的文件，并通过该回调函数通知app，另外在某些场景下，比如当前系统可用内存不足，或者有其他文件更有可能被用户打开，则系统会通知app取消某些文件的预加载。
**起始版本：** 5.0.3(15)
**参数:**
| 名称 | 描述 |
| --- | --- |
| fileInfo | 预加载文件信息，app可以调用[HMS_OpenFileBoost_GetFdFromPreloadFileInfo](openfileboost_preview.md)获取对应的文件描述符信息，然后调用[HMS_OpenFileBoost_GetSandboxPathFromPreloadFileInfo](openfileboost_preview.md)获取对应的沙箱路径信息。app应该在当前回调上下文中同步解析预加载文件，以便系统可以评估本次预加载文件的资源消耗。 |
**返回：**
函数执行结果，如果执行成功则返回OPEN_FILE_BOOST_CALLBACK_SUCCESS，如果失败则返回 OPEN_FILE_BOOST_CALLBACK_FAILURE。
#### HMS_OpenFileBoost_QueryAppState
```cpp
typedef OpenFileBoost_AppState(*HMS_OpenFileBoost_QueryAppState) (void)
```
**描述**
系统查询app状态的回调函数定义，该函数在调用 [HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md) 推荐文件之前先回调app。该函数用于系统向app查询当前是否允许推荐文件给app。比如，如果应用处于前台焦点或者某些特殊状态，不适合预加载文件，app返回特定枚举值拒绝预加载。
**起始版本：** 5.0.3(15)
**返回：**
如果app允许推荐文件，应该返回OPEN_FILE_BOOST_APP_STATE_ALLOW_PRELOAD，系统接下来将调用 [HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md) 去推荐文件进行预加载。如果app拒绝此次推荐， 应该返回OPEN_FILE_BOOST_APP_STATE_REJECT_PRELOAD。如果app在本次注册期间不想再收到推荐，应该返回OPEN_FILE_BOOST_APP_STATE_FOREVER_REJECT_PRELOAD，然后尽快调用 [HMS_OpenFileBoost_UnregisterFilePreload](openfileboost_preview.md) 来取消注册。
#### 枚举类型说明
#### OpenFileBoost_AppState
```
enum OpenFileBoost_AppState
```
**描述**
app状态，用于指示app当前是否允许系统推荐预加载文件。
**起始版本：** 5.0.3(15)
| 枚举值 | 描述 |
| --- | --- |
| OPEN_FILE_BOOST_APP_STATE_ALLOW_PRELOAD | 当前允许推荐预加载文件。 |
| OPEN_FILE_BOOST_APP_STATE_REJECT_PRELOAD | 当前不允许推荐预加载文件。 |
| OPEN_FILE_BOOST_APP_STATE_FOREVER_REJECT_PRELOAD | 这次注册期间永远不允许推荐预加载文件。 |
#### OpenFileBoost_CbErrCode
```
enum OpenFileBoost_CbErrCode
```
**描述**
回调函数 [HMS_OpenFileBoost_OnFilePreload](openfileboost_preview.md) 的错误码定义，它用于app向系统返回回调函数执行结果。
**起始版本：** 5.0.3(15)
| 枚举值 | 描述 |
| --- | --- |
| OPEN_FILE_BOOST_CALLBACK_SUCCESS | 回调函数执行成功。 |
| OPEN_FILE_BOOST_CALLBACK_FAILURE | 回调函数执行失败。 |
#### OpenFileBoost_ErrCode
```
enum OpenFileBoost_ErrCode
```
**描述**
文件打开加速的错误码定义。
**起始版本：** 5.0.3(15)
| 枚举值 | 描述 |
| --- | --- |
| OPEN_FILE_BOOST_SUCCESS | 成功。 |
| OPEN_FILE_BOOST_PERMISSION_NOT_GRANTED | 未授权。 |
| OPEN_FILE_BOOST_INVALID_PARAM | 无效输入参数。 |
| OPEN_FILE_BOOST_INTERNAL_ERROR | 内部错误。 |
| OPEN_FILE_BOOST_INSUFFICIENT_BUFFER | 传入的缓冲区的长度不足。 |
| OPEN_FILE_BOOST_SERVICE_UNAVAILABLE | 服务不可用。 |
| OPEN_FILE_BOOST_NO_MEMORY | 内存不足。 |
#### 函数说明
#### HMS_OpenFileBoost_GetFdFromPreloadFileInfo()
```cpp
OpenFileBoost_ErrCode HMS_OpenFileBoost_GetFdFromPreloadFileInfo (void* fileInfo, int32_t* fd)
```
**描述**
获取文件描述符信息。
**起始版本：** 5.0.3(15)
**参数:**
| 名称 | 描述 |
| --- | --- |
| fileInfo | 系统向app推荐的预加载文件信息。 |
| fd | 输出参数，预加载文件的文件描述符信息。 |
**返回：**
函数执行结果，如果执行成功则返回OPEN_FILE_BOOST_SUCCESS，如果失败将返回具体错误码，详见 [OpenFileBoost_ErrCode](openfileboost_preview.md) 。
#### HMS_OpenFileBoost_GetSandboxPathFromPreloadFileInfo()
```cpp
OpenFileBoost_ErrCode HMS_OpenFileBoost_GetSandboxPathFromPreloadFileInfo (void* fileInfo, char* sandboxPath, int32_t pathLen)
```
**描述**
获取沙箱路径信息。
**起始版本：** 5.0.3(15)
**参数:**
| 名称 | 描述 |
| --- | --- |
| fileInfo | 系统向app推荐的预加载文件信息。 |
| sandboxPath | 输出参数，预加载文件的沙箱路径信息，app应该传递一个指向一块有效内存区域的指针，系统将向其中填充 沙箱路径信息。 |
| pathLen | 用于填充沙箱路径的内存区域的长度。 |
**返回：**
函数执行结果，如果执行成功则返回OPEN_FILE_BOOST_SUCCESS， 如果传入的内存缓冲区太小，系统将返回 OPEN_FILE_BOOST_INSUFFICIENT_BUFFER，其他错误详见 [OpenFileBoost_ErrCode](openfileboost_preview.md) 。
#### HMS_OpenFileBoost_NotifyPreloadHit()
```cpp
OpenFileBoost_ErrCode HMS_OpenFileBoost_NotifyPreloadHit (int32_t fd, char* sandboxPath, int32_t pathLen)
```
**描述**
当用户打开预加载文件时，app调用该接口通知系统预加载命中，这将有助于提高预加载文件预测的准确性。
**起始版本：** 5.0.3(15)
**参数:**
| 名称 | 描述 |
| --- | --- |
| fd | 命中文件的文件描述符信息。 |
| sandboxPath | 命中文件的沙箱路径。 |
| pathLen | 沙箱路径的长度。 |
**返回：**
函数执行结果，如果执行成功则返回OPEN_FILE_BOOST_SUCCESS，如果失败将返回具体错误码，详见 [OpenFileBoost_ErrCode](openfileboost_preview.md) 。
#### HMS_OpenFileBoost_RegisterFilePreload()
```cpp
OpenFileBoost_ErrCode HMS_OpenFileBoost_RegisterFilePreload (HMS_OpenFileBoost_QueryAppState queryAppState, HMS_OpenFileBoost_OnFilePreload filePreload, HMS_OpenFileBoost_OnFilePreload cancelFilePreload)
```
**描述**
注册预加载回调。
**起始版本：** 5.0.3(15)
**参数:**
| 名称 | 描述 |
| --- | --- |
| queryAppState | app状态查询回调函数，在通知预加载之前先调用该回调函数查询当前是否允许推荐预加载文件。 |
| filePreload | 文件预加载回调，系统预测用户可能打开的文件，并通过该回调函数通知调用者。 |
| cancelFilePreload | 取消文件预加载回调，比如系统可用内存不足时系统会通知调用方取消文件的预加载。 |
**返回：**
函数执行结果，如果执行成功则返回OPEN_FILE_BOOST_SUCCESS，如果失败将返回具体错误码，详见 [OpenFileBoost_ErrCode](openfileboost_preview.md) 。
#### HMS_OpenFileBoost_UnregisterFilePreload()
```
OpenFileBoost_ErrCode HMS_OpenFileBoost_UnregisterFilePreload (void)
```
**描述**
取消注册预加载回调。
**起始版本：** 5.0.3(15)
**返回：**
函数执行结果，如果执行成功则返回OPEN_FILE_BOOST_SUCCESS，如果失败将返回具体错误码，详见 [OpenFileBoost_ErrCode](openfileboost_preview.md) 。