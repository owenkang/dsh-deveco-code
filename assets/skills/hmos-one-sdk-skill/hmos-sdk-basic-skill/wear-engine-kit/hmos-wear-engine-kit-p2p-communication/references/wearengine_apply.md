# 申请接入Wear Engine服务
---
# 申请接入Wear Engine服务
申请Wear Engine服务前，请先参考 [应用开发准备](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/application-dev-overview) （开发者需实名认证为个人开发者或者企业开发者，认证前，请先了解二者的 [权益区别](https://developer.huawei.com/consumer/cn/doc/start/dbiae-0000001336403980) ），确认开发环境并完成创建项目、创建HarmonyOS应用等基本准备工作，再继续进行以下开发活动。
1.
登录 [AppGallery Connect](https://developer.huawei.com/consumer/cn/service/josp/agc/index.html#/) ，选择“开发与服务”。
2.
在项目列表选择项目，并在应用列表下选择需要申请的应用。
3.
进入“项目设置 > 开放能力管理”页面，点击“Wear Engine”对应的“管理”。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/55/v3/1sD8tTy5SzuESVdZ1Mbm5A/zh-cn_image_0000002659220413.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=882E7F85D5F30FCC46BDC71DA976C630384D8D6C417F4272D1F05AF5FD1B4DA4)
4.
进入华为开发者联盟的“管理中心”，点击“ [应用服务](https://developer.huawei.com/consumer/cn/console/service/AppService) ”页签下的“Wear Engine”卡片。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/23/v3/jvL9lIJSTSG9P_C4eX_qSA/zh-cn_image_0000002628701220.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=E52BA263666FD664342EB527BADDAF66D90E8F65B9DCD75B7448BED0718C5C15)
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/3d/v3/YBisLEF5RLazZlw6aZYPIw/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=95DC20E39A51DED47A4C3A64D1C7A99D34EB94F9812019F145B779CBFC237FBA)
如果无“Wear Engine”卡片，请点击右上角“自定义桌面”添加卡片。
5.
点击“申请Wear Engine服务”，同意协议后，进入权限申请页面。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/c8/v3/_VDW5WRVRZmwT7q4INcWZA/zh-cn_image_0000002659100447.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=F8297E00AFE9E2C65D8913811A7200DAB6B3662051517D56EAD67EA9C0CE5DCB)
6.
点击“HarmonyOS应用”并选择产品后，勾选必需申请的权限（个人开发者当前只可申请设备基础信息、消息通知两个基本的权限）。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/ec/v3/aqV6bwwNQ82_gyWQULai0A/zh-cn_image_0000002628861098.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=17F7DF67360993B35DEBD1A7ED64244AE997E3400D18B99D7A735FBE73FA2005)
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/6/v3/8cq12wbUSTe07zoqLh59ew/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=9BC3B812083645DC8F1AFA3A91A2F2B982771FF661321D25EA35CC2C3DFF9543)
-
如选中兼容按钮，通信会将本地包名和指纹转换为兼容应用在云端存储的包名和指纹。
-
若选择需要兼容与旧版本穿戴应用通信的手机移动应用，则需填写归属于同账户下的 **待兼容应用** 与 **待兼容应用包名** 。
-
人体传感器相关权限受限开放，仅限专业研究机构使用。如未提前与华为确认，请勿申请该权限。
-
设备标识符权限受限开放，仅限专业合作企业使用。如未提前与华为确认，请勿申请该权限。
**权限和设备能力类：**
**设备基础信息** （权限）
-
- 穿戴设备基础信息查询：获取已配对穿戴设备列表并选定设备；支持查询穿戴设备可用空间。
- 穿戴设备基础信息查询：支持查询电量状态；订阅低电量告警；查询或订阅穿戴设备连接状态、设备模式、充电状态。
-
- 发送点对点消息/文件：手机侧“xxx(应用名)”向穿戴设备侧“xxx(应用名)”发送消息/文件。
- 接收点对点消息/文件：手机侧“xxx(应用名)”接收穿戴设备侧“xxx(应用名)”消息/文件。
**消息通知** （权限）
-
- 向穿戴设备侧发送通知：手机侧应用向穿戴设备发送通知，并在穿戴设备上按模板显示；支持设置消息标题、内容、按钮。
**穿戴用户状态[USER_STATUS](wearengine_api.md)** （权限）
-
- 查询和订阅用户佩戴状态和订阅用户心率告警。
**人体传感器[HEALTH_SENSOR](wearengine_api.md)** （权限）
-
- 获取穿戴设备侧支持的传感器信息列表。
- 读取穿戴设备ECG、PPG、HR传感器数据。
- 停止读取穿戴设备侧人体传感器。
**运动传感器[MOTION_SENSOR](wearengine_api.md)** （权限）
-
- 获取穿戴设备侧支持的传感器信息列表。
- 读取穿戴设备ACC、GYRO、MAG传感器数据。
- 停止读取穿戴设备侧运动传感器。
**设备标识符[DEVICE_IDENTIFIER](wearengine_api.md)** （权限）
-
- 获取设备序列号：获取已连接穿戴设备序列号。
7.
上传申请数据权限及使用说明、用户授权路径说明，选择授权入口是否展示华为品牌LOGO后提交。
**申请数据权限及使用说明**
- 权限：提供申请的数据权限，每个权限一行。
- 数据使用：供使用数据权限的需求、场景、目的和方式等。
- 数据展示路径：供所申请权限的使用场景的界面截图。可选。
**用户授权路径说明**
- 提供获取用户授权的界面截图及界面操作路径的文字描述。
- 如果应用内提供了修改授权的功能，请提供修改授权的界面截图及界面操作路径的文字描述。可选。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/d0/v3/PBBTOMYjT-Kk89XDIumN7A/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=D9E81E7BEE06E885676010418319F03C191052E308ECC9F217ABC32058B07A80)
-
数据使用说明： [申请数据权限及使用说明（范例）个人开发者.xlsx](https://hihealthbase-drcn.things.hicloud.com/healthkit/fileServer/getFile/plain/usageDescForIndividual/000/001/044/1000000000000001044.20251209032349.74589818940681309738674024154756:20751127032356:100005355:24B697F375223CCF34910C9D8DA18079134D1018EC6FEE201016FFC73DCE3CFA.xlsx) 、 [申请数据权限及使用说明（范例）企业开发者.xlsx](https://hihealthbase-drcn.things.hicloud.com/healthkit/fileServer/getFile/plain/usageDescForEnterprise/000/001/044/1000000000000001044.20251209032231.78198893037413673087257560319146:20751127032255:100005355:C2F902BA7C9CF53088CDFDA5B72F4CCE2B34C11FB8BC48637D97244075BF17B9.xlsx) 。
-
用户授权路径说明： [用户授权路径说明（范例）](https://hihealthbase-drcn.things.hicloud.com/healthkit/fileServer/getFile/plain/authDisplayDesc/000/001/062/1000000000000001062.20260228015622.62864815611324569060780795144875:20760216015648:100005355:4D88BD3183D7B4DE07ACDD94FFFD8BD10BD271850BFB585F1215324979201B64.xlsx) 。
8.
等待申请通过。
权限审批一般需要1到2周，具体时间取决于申请的权限类型和应用发布地区。我们将视应用发布地区的相关要求进行权限开放的评估。
如果提交的材料不满足要求，审批将不能通过。如果审批通过，即可进入开发测试阶段，完成开发测试后即可发布。
若您的业务范围发生变动，需要修改相应的数据权限，您可以点击“修改”重新提交申请。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/25/v3/Bm9RqdkXSLezJqa2NMrD-w/zh-cn_image_0000002659220415.png?HW-CC-KV=V1&HW-CC-Date=20260701T104932Z&HW-CC-Expire=86400&HW-CC-Sign=BFC5AE359E61D23C9984EA4B429F796A36C151B712904151DC7D8F32297661FC)