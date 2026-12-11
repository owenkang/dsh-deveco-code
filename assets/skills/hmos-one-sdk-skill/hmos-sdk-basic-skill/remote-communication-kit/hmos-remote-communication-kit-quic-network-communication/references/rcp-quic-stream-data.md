# Rcp_QuicStreamData
---
# Rcp_QuicStreamData
#### 概述
quic连接中用于接收流式数据的存储结构。
**起始版本：** 26.0.0
**相关模块：** RemoteCommunication
**所在头文件：** [rcp_quic.h](./rcp-quic-h.md)
#### 汇总
#### 成员变量
| 名称 | 描述 |
| --- | --- |
| [Rcp_QuicIoVec](./rcp-quic-io-vec.md)* iov | 指向 [Rcp_QuicIoVec](./rcp-quic-io-vec.md) 结构体数组的指针。 |
| uint32_t iovLen | [Rcp_QuicIoVec](./rcp-quic-io-vec.md) 结构体数组的长度。 |
| bool fin | 标记是否为流式传输的最后数据。true表示是流式传输的最后数据，false表示不是流式传输的最后数据。 |
#### 结构体成员变量说明
#### iov
```cpp
Rcp_QuicIoVec* Rcp_QuicStreamData::iov
```
**描述**
指向 [Rcp_QuicIoVec](./rcp-quic-io-vec.md) 结构体数组的指针。
#### iovLen
```cpp
uint32_t Rcp_QuicStreamData::iovLen
```
**描述**
[Rcp_QuicIoVec](./rcp-quic-io-vec.md) 结构体数组的长度。
#### fin
```cpp
bool Rcp_QuicStreamData::fin
```
**描述**
标记是否为流式传输的最后数据。true表示是流式传输的最后数据，false表示不是流式传输的最后数据。
