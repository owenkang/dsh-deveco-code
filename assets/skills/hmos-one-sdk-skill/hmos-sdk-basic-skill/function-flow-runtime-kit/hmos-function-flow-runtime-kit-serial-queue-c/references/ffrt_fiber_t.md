# ffrt_fiber_t
---
# ffrt_fiber_t
```c
typedef struct {...} ffrt_fiber_t
```
#### 概述
纤程结构体，用于存储纤程执行上下文。
**起始版本：** 20
**相关模块：**  [FFRT](FFRT.md)
**所在头文件：**  [type_def.h](type_def.h.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| uintptr_t storage[ffrt_fiber_storage_size] | 纤程执行上下文的内部存储。请勿直接访问，通过[ffrt_fiber_init](fiber.h.md)初始化，通过[ffrt_fiber_switch](fiber.h.md)切换。 |