# 使用PixelMap完成图像变换
---
# 使用PixelMap完成图像变换
图片处理指对PixelMap进行相关的操作，如获取图片信息、裁剪、缩放、偏移、旋转、翻转、设置透明度、读写像素数据等。图片处理主要包括图像变换、 [位图操作](image-pixelmap-operation.md) ，本文介绍图像变换。
#### 开发步骤
图像变换相关API的详细介绍请参见 [API参考](arkts-apis-image-pixelmap.md) 。
1.
完成 [图片解码](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/image-decoding) ，获取PixelMap对象。
2.
获取图片信息。
```
import { BusinessError } from '@kit.BasicServicesKit';
// 获取图片大小。
pixelMap.getImageInfo().then( (info : image.ImageInfo) => {
  console.info('info.width = ' + info.size.width);
  console.info('info.height = ' + info.size.height);
}).catch((err : BusinessError) => {
  console.error("Failed to obtain the image pixel map information.And the error is: " + err);
});
```
3.
进行图像变换操作。
原图：
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6b/v3/4ZFKQvnmR6a1lufzvAqaWg/zh-cn_image_0000002659100567.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=E4BEB11B0DF9848F474F8E8BB30CFD5213E4D84E947596526736D36F4508076E)
-
裁剪
```
// x：裁剪起始点横坐标0。
// y：裁剪起始点纵坐标0。
// height：裁剪高度400，方向为从上往下（裁剪后的图片高度为400）。
// width：裁剪宽度400，方向为从左到右（裁剪后的图片宽度为400）。
pixelMap.crop({x: 0, y: 0, size: { height: 400, width: 400 } });
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a1/v3/sLjOu0B5RcWjORp3wJuGqw/zh-cn_image_0000002628861222.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=C126611E8EC2713646D24967F7F6EAEA93EBCB92E93FDE04AF0C5CA27BC25365)
-
缩放
```
// 宽为原来的0.5。
// 高为原来的0.5。
pixelMap.scale(0.5, 0.5);
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9/v3/nxUnCLrfTQet4-J_4yygkg/zh-cn_image_0000002659220535.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=58C0E63005F887808FF01C20DF5A2B9C7D5E383A51BAC25EFCF048E0EE36DDE8)
-
偏移
```
// 向下偏移100。
// 向右偏移100。
pixelMap.translate(100, 100);
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b9/v3/wfhBoqNmQRGiQHDLvNOaNQ/zh-cn_image_0000002628701342.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=340E844D5123E9362C45310021980FF5AF28EAB3DCBCA09FFD165BB5DFAFB021)
-
旋转
```
// 顺时针旋转90°。
pixelMap.rotate(90);
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/15/v3/BxFs2Bo9R8CU80dAJj4Aig/zh-cn_image_0000002659100569.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=094472E7CB064D30FFB56A033CE771F592D20BA57D69D2B5CDFDEA103A1AA393)
-
翻转
```
// 垂直翻转。
pixelMap.flip(false, true);
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e4/v3/iINwLbNnQOqJwTSYpRJptw/zh-cn_image_0000002628861224.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=94DB0FD5FAA36519C0B48F93370E6B62FD943FF0CD7E05148B872DF5A02D788B)
```
// 水平翻转。
pixelMap.flip(true, false);
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/a3/v3/I2siVV5YQiCzj5IZqXzqZQ/zh-cn_image_0000002659220537.jpeg?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=B2ACE6AA8DC6968012658AD37C0E7E7E57220950B2EEBA999CD768CAC7DD8536)
-
透明度
```
// 透明度0.5。
pixelMap.opacity(0.5);
```
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/b5/v3/CL_X800zTqK_xwRU0nR5zw/zh-cn_image_0000002628701344.png?HW-CC-KV=V1&HW-CC-Date=20260701T105023Z&HW-CC-Expire=86400&HW-CC-Sign=CCAFB934F57DA821E7C794090B6193E775776934ECCC7B83E0BD45B423E8A9CB)
#### 示例代码
- [拼图](https://gitcode.com/HarmonyOS_Samples/game-puzzle)
