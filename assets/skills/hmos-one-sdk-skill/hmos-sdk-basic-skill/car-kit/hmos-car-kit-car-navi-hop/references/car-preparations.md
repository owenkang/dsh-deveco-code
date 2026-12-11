# 开发准备
---
# 开发准备
应用在使用Car Kit能力前，开发者需要完成的配置：配置编译模式、配置权限、配置能力。
#### 配置编译模式
在打包应用时，请在DevEco Studio中，点击右上角 ![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/e/v3/4Ssd6ghsTQSsmBZRm46TNA/zh-cn_image_0000002659220393.png?HW-CC-KV=V1&HW-CC-Date=20260701T104922Z&HW-CC-Expire=86400&HW-CC-Sign=C8B358BD7E5EF32C3B1EA10E5C5B25DEE1C03D398D8EB77E0D254650ECB1A3CC) 图标，将编译模式修改为“release”，然后点击右下角的“Apply”即可。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/9b/v3/tntqsv5jQGyMPFMGh_0XDw/zh-cn_image_0000002628701200.png?HW-CC-KV=V1&HW-CC-Date=20260701T104922Z&HW-CC-Expire=86400&HW-CC-Sign=2E62694B95723CBA50094E22810DE0140486A9C0D64300343AB6FB22E6523D34)
#### 配置权限
Car Kit为开发者提供了两类接口：导航类接口和出行互联类接口，使用对应接口需要分别配置相应的权限。
-
使用导航类接口需要配置ohos.permission.ACCESS_SERVICE_NAVIGATION_INFO权限。
-
使用出行互联类接口需要配置ohos.permission.ACCESS_CAR_DISTRIBUTED_ENGINE权限。
开发者需要在entry/src/main路径下的应用配置文件module.json5中配置所需权限。示例代码如下所示：
```typescript
{
  "module": {
    "requestPermissions": [
      {
        "name": "ohos.permission.ACCESS_CAR_DISTRIBUTED_ENGINE"
      },
      {
        "name": "ohos.permission.ACCESS_SERVICE_NAVIGATION_INFO"
      }
    ]
  }
}
```
#### 配置能力
开发者需要在entry/src/main路径下的应用配置文件module.json5的abilities数组中配置导航流转能力或HiCar能力，具体步骤如下：
1.
在 [skills](https://developer.huawei.com/consumer/cn/doc/harmonyos-guides/module-configuration-file) 中配置导航信息服务的actions。
![](https://contentcenter-vali-drcn.dbankcdn.cn/pvt_2/DeveloperAlliance_scene_100_1/5/v3/ACBmYgFhTPKUCyrtksG86g/note_3.0-zh-cn.png?HW-CC-KV=V1&HW-CC-Date=20260701T104922Z&HW-CC-Expire=86400&HW-CC-Sign=EFFDD9BD2ABB00FE81BA38DD7627975E0D99984E92D1FE93C7B4A2EF2F0DBF69)
生态应用如有其它skills配置，请避免直接修改现有的配置，需在skills数组内追加。
```typescript
"skills": [
  {
    "entities": [
      "entity.system.default"
    ],
    "actions": [
      "action.navigation.infoservice"
    ]
  },
  // 其它 skills 配置
  {
    // ...
  }
]
```
2.
在元数据信息metadata中配置导航流转能力或HiCar能力。具体示例代码如下所示：
```typescript
{
  "module": {
    "abilities": [
     {
        "name": "xxxx",
        "srcEntry": "xxxx",
        "description": "xxxx",
        "skills": [
          {
            "entities": [
              "entity.system.home"
            ],
            "actions": [
              "action.system.home"
            ]
          },
          {
            "entities": [
              "entity.system.default"
            ],
            "actions": [
              "action.navigation.infoservice"
            ]
          }
        ],
        "metadata": [
          {
            "name" : "carHopCapability",
            "value" : "carHopNavi,getOnCarNavi,insideCarNavi,getOffCarNavi"
          },
          {
            "name" : "hiCarCapability",
            "value" :"basicNavi,shortcutOper,multiScreenUI,mapUIOper,updateNaviStatus,searchPOI"
          }
        ]
      }
    ]
  }
}
```
metadata的name可选值：carHopCapability、hiCarCapability。
-
name取值为carHopCapability时，代表适配了导航流转的能力。对应的value值根据不同的业务场景取值如下：
| value | 场景 |
| --- | --- |
| carHopNavi | 碰一碰导航流转，不可与碰一碰地址流转并存。 |
| carHopAddress | 碰一碰地址流转，不可与碰一碰导航流转并存。 |
| getOnCarNavi | 上车导航自动流转。 |
| insideCarNavi | 车内导航自动流转。 |
| getOffCarNavi | 下车步行导航流转。 |
-
name取值为hiCarCapability时，代表适配了HiCar的能力。对应的value值根据不同的业务场景取值如下：
| value | 场景 |
| --- | --- |
| basicNavi | 适配基础导航功能，对应指令：1. START_NAVIGATION2. STOP_NAVIGATION |
| shortcutOper | 适配快捷操作功能，对应指令：1. GO_HOME2. GO_TO_COMPANY |
| multiScreenUI | 多屏显示适配功能，对应指令：1. START_MAP_LAYER2. STOP_MAP_LAYER |
| mapUIOper | 地图UI控制功能，对应指令：1. ZOOM_IN_MAP2. ZOOM_OUT_MAP3. CHANGE_THEME |
| updateNaviStatus | 适配地图状态和地图元数据，对应指令：1. START_UPDATE_NAVIGATION_STATUS2. STOP_UPDATE_NAVIGATION_STATUS |
| searchPOI | 适配地址搜索功能，对应指令：SEARCH_POI |
关于指令的更多详情请查阅 [CommandType](car-navigationinfomgr.md) 。