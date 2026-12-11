# healthStore API参考文档

## ExerciseSequence 数据类型

锻炼记录数据类,继承SampleDataBase。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| exerciseType | SubDataType | 否 | 否 | 锻炼记录子数据类型。 |
| duration | number | 否 | 是 | 锻炼时长,单位毫秒,若未填写,默认为结束时间减去开始时间。取值范围:(0, ∞) |
| summaries | Pick<K, keyof K> | 否 | 否 | 统计数据,锻炼记录关联的统计数据类型参考exerciseSequenceHelper定义的模型。 |
| details | Pick<DK, keyof DK> | 否 | 是 | 详情数据,锻炼记录关联的详情数据类型参考exerciseSequenceHelper定义的模型,若未填写,默认为空。 |

## ExerciseSequenceReadRequest 请求类型

读取锻炼记录请求类,继承Omit<DataReadRequest, 'startLocalDate' | 'endLocalDate'>。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| exerciseType | SubDataType|SubDataType[] | null | 否 | 否 | 锻炼记录子数据类型,为空时查询所有类型。 |
| readOptions | SequenceReadOptions<DK> | 否 | 是 | 详情数据选项,若未填写,默认为不查询详情数据。 |

## ExerciseSequenceDeleteRequest 删除请求类型

删除锻炼记录请求类,继承Omit<DataRequest, 'startLocalDate' | 'endLocalDate'>。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| exerciseType | SubDataType|SubDataType[] | null | 否 | 否 | 锻炼记录子数据类型。若为空时,删除所有类型。 |

## healthStore.saveData API

saveData(exerciseSequence: ExerciseSequence[] | ExerciseSequence): Promise<void>

保存锻炼记录数据,使用Promise异步方式。

**系统能力**: SystemCapability.Health.HealthStore
**设备行为差异**: 该接口在Phone、Tablet中可正常调用,在Wearable中返回1002700001错误码。
**起始版本**: 5.0.0(12)

**参数**:
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| exerciseSequence | ExerciseSequence[] |ExerciseSequence | 是 | 单个锻炼记录或锻炼记录数组。 |

**返回值**:
| 类型 | 说明 |
| --- | --- |
| Promise<void> | 无结果返回的Promise对象。 |

**错误码**:
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission verification failed. |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;2. Incorrect parameter types; 3.Parameter verification failed. |
| 1002700001 | System internal error. |
| 1002700002 | Database processing error. |
| 1002701001 | Network error. The network is unavailable. |
| 1002702001 | Account error. The user has not logged in with HUAWEI ID. |
| 1002702002 | Account error. Failed to obtain account information with HUAWEI ID. |
| 1002703001 | User privacy is not agreed. |

## healthStore.readData API

readData<T extends ExerciseSequence>(request: ExerciseSequenceReadRequest): Promise<T[]>

读取锻炼记录数据,使用Promise异步方式。
该接口从API 19 Release开始,支持Wearable设备开发。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

**参数**:
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| request | ExerciseSequenceReadRequest | 是 | 读取锻炼记录请求,查询时间跨度范围为31天。 |

**返回值**:
| 类型 | 说明 |
| --- | --- |
| Promise<T[]> | Promise对象,T继承ExerciseSequence,返回锻炼记录数组。 |

**错误码**:
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission verification failed. |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;2. Incorrect parameter types; 3.Parameter verification failed. |
| 1002700001 | System internal error. |
| 1002700002 | Database processing error. |
| 1002701001 | Network error. The network is unavailable. |
| 1002702001 | Account error. The user has not logged in with HUAWEI ID. |
| 1002702002 | Account error. Failed to obtain account information with HUAWEI ID. |
| 1002703001 | User privacy is not agreed. |

## healthStore.deleteData API (按对象删除)

deleteData(exerciseSequence: ExerciseSequence | ExerciseSequence[]): Promise<void>

删除指定锻炼记录数据,使用Promise异步方式。

**系统能力**: SystemCapability.Health.HealthStore
**设备行为差异**: 该接口在Phone、Tablet中可正常调用,在Wearable中返回1002700001错误码。
**起始版本**: 5.0.0(12)

**参数**:
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| exerciseSequence | ExerciseSequence|ExerciseSequence[] | 是 | 单个锻炼记录或锻炼记录数组。 |

**返回值**:
| 类型 | 说明 |
| --- | --- |
| Promise<void> | 无结果返回的Promise对象。 |

**错误码**:
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission verification failed. |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;2. Incorrect parameter types; 3.Parameter verification failed. |
| 1002700001 | System internal error. |
| 1002700002 | Database processing error. |
| 1002701001 | Network error. The network is unavailable. |
| 1002702001 | Account error. The user has not logged in with HUAWEI ID. |
| 1002702002 | Account error. Failed to obtain account information with HUAWEI ID. |
| 1002703001 | User privacy is not agreed. |

## healthStore.deleteData API (按请求删除)

deleteData(request: ExerciseSequenceDeleteRequest | ExerciseSequenceDeleteRequest[]): Promise<void>

删除锻炼记录数据,使用Promise异步方式。

**系统能力**: SystemCapability.Health.HealthStore
**设备行为差异**: 该接口在Phone、Tablet中可正常调用,在Wearable中返回1002700001错误码。
**起始版本**: 5.0.0(12)

**参数**:
| 参数名 | 类型 | 必填 | 说明 |
| --- | --- | --- | --- |
| request | ExerciseSequenceDeleteRequest|ExerciseSequenceDeleteRequest[] | 是 | 删除锻炼记录请求。 |

**返回值**:
| 类型 | 说明 |
| --- | --- |
| Promise<void> | 无结果返回的Promise对象。 |

**错误码**:
| 错误码ID | 错误信息 |
| --- | --- |
| 201 | Permission verification failed. |
| 401 | Parameter error. Possible causes: 1. Mandatory parameters are left unspecified;2. Incorrect parameter types; 3.Parameter verification failed. |
| 1002700001 | System internal error. |
| 1002700002 | Database processing error. |
| 1002701001 | Network error. The network is unavailable. |
| 1002702001 | Account error. The user has not logged in with HUAWEI ID. |
| 1002702002 | Account error. Failed to obtain account information with HUAWEI ID. |
| 1002703001 | User privacy is not agreed. |

## SampleDataBase 基类

健康数据基类。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| dataType | DataType | 否 | 否 | 数据类型。**元服务API**:从版本5.0.0(12)开始,该接口支持在元服务中使用。 |
| dataSourceId | string | 否 | 否 | 数据源唯一标识值。 |
| localDate | string | 否 | 否 | 数据的本地日期,格式'MM/DD/YYYY'。**元服务API**:从版本5.0.0(12)开始,该接口支持在元服务中使用。 |
| startTime | number | 否 | 否 | 数据开始时间,Unix时间戳,以毫秒为单位。取值范围:(0, ∞)**元服务API**:从版本5.0.0(12)开始,该接口支持在元服务中使用。 |
| endTime | number | 否 | 否 | 数据结束时间,Unix时间戳,以毫秒为单位。取值范围:(0, ∞)**元服务API**:从版本5.0.0(12)开始,该接口支持在元服务中使用。 |
| timeZone | string | 否 | 否 | 数据所在的时区,格式为`+0800`。**元服务API**:从版本5.0.0(12)开始,该接口支持在元服务中使用。 |
| modifiedTime | number | 否 | 否 | 创建或修改时间,Unix时间戳,以毫秒为单位。取值范围:(0, ∞) |

## SequenceReadOptions 详情数据选项

读取运动健康记录详情数据选项类。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| withDetails | boolean | 否 | 是 | 是否读取全部详情。true为读取全部详情,false为不读取详情,若未填写,则withPartialDetails参数生效。 |
| withPartialDetails | (keyof DK)[] | 否 | 是 | 读取部分详情数据类型(若需要读取部分详情,withDetails参数不能填写)。 |

## DataReadRequest 基类

读取请求参数基类,继承DataRequest。

**元服务API**: 从版本5.0.0(12)开始,该接口支持在元服务中使用。
**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| count | number | 否 | 是 | 读取数据的条数,若未填写,默认为无条数限制。取值范围:[1, ∞) |
| offset | number | 否 | 是 | 相对于当前位置的偏移,若未填写,默认为0,无偏移。 |
| sortOrder | SortOrder | 否 | 是 | 排序顺序,若未填写,默认为升序。 |

## SortOrder 枚举

结果排序类型枚举对象。

**元服务API**: 从版本5.0.0(12)开始,该接口支持在元服务中使用。
**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 值 | 说明 |
| --- | --- | --- |
| ASC | 0 | 升序。 |
| DESC | 1 | 降序。 |

## DataType 数据类型

定义数据类型的类,每个数据类型字段都有唯一的id来标识。

**元服务API**: 从版本5.0.0(12)开始,该接口支持在元服务中使用。
**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| id | number | 是 | 否 | 数据类型唯一标识值。 |
| name | string | 是 | 是 | 数据类型的名称,若未填写,默认匹配id对应的名称。 |

## SubDataType 子数据类型

type SubDataType = DataType

子数据类型。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| id | number | 是 | 否 | 子数据类型唯一标识值。 |
| name | string | 是 | 是 | 子数据类型的名称,若未填写,默认匹配id对应的名称。 |

## exerciseSequenceHelper 帮助类

锻炼记录数据类型常量及模型定义,提供各种运动类型的常量定义和模型。

详细文档请参考: https://developer.huawei.com/consumer/cn/doc/harmonyos-references/health-api-exercisedequencehelper

## DataRequest 基类

请求参数基类。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| startLocalDate | string | 否 | 否 | 数据的开始本地日期,格式'MM/DD/YYYY'。 |
| endLocalDate | string | 否 | 否 | 数据的结束本地日期,格式'MM/DD/YYYY'。 |
| startTime | number | 否 | 否 | 请求的开始时间,Unix时间戳,以毫秒为单位。取值范围:(0, ∞) |
| endTime | number | 否 | 否 | 请求的结束时间,Unix时间戳,以毫秒为单位。取值范围:(0, ∞) |
| dataSourceOptions | DataSourceOptions | 否 | 是 | 请求关联的数据源信息,若未填写,默认为无数据源限制。 |

## SequencePoint 详情点

运动健康数据详情点。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| startTime | number | 否 | 否 | 数据开始时间,Unix时间戳,以毫秒为单位。取值范围:(0, ∞) |
| [P: string] | HealthValueType | 否 | 否 | 详情数据点字段。 |

## ExerciseSummary 统计数据类

锻炼记录统计数据类。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 名称 | 类型 | 只读 | 可选 | 说明 |
| --- | --- | --- | --- | --- |
| [P: string] | HealthValueType|PaceValueType | 否 | 否 | 统计数据字段。 |

## HealthValueType 值类型

type HealthValueType = number | string | boolean | undefined

运动健康数据值类型。

**元服务API**: 从版本5.0.0(12)开始,该接口支持在元服务中使用。
**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 类型 | 说明 |
| --- | --- |
| number | 表示值类型为数字,可取任意值。 |
| string | 表示值类型为字符串,可取任意值。 |
| boolean | 表示值类型为布尔类型,可取true或false。 |
| undefined | 表示值类型为undefined,取值为空。**起始版本**:6.0.1(21) |

## PaceValueType 配速数据类型

type PaceValueType = Record<string, number>

配速数据类型。

**系统能力**: SystemCapability.Health.HealthStore
**起始版本**: 5.0.0(12)

| 类型 | 说明 |
| --- | --- |
| Record<string, number> | 配速数据字段。 |