# 知识加工开发指南

## 概述

知识加工是指根据实际业务数据生成知识库的能力，主要包含以下两个方面：
- 通过配置schema生成知识加工的产物（倒排表、向量库、向量表）
- 通过调用获取知识加工状态的接口，查询当前的加工状态

## 支持的文件类型

- 文本和网页：txt、html
- 办公文件：doc、docx、ppt、pptx、xls、xlsx、pdf
- 图片：jpeg、jpg、png

## 知识加工产物结构

### 倒排表
| 列名 | 类型 | 含义 |
|------|------|------|
| reference_id | UNINDEXED | 关联id |
| chunk_id | UNINDEXED | Chunk标识 |
| chunk_source | UNINDEXED | Chunk字段归属 |
| chunk_text | TEXT | 倒排索引字段 |

### 向量表
| 列名 | 类型 | 含义 |
|------|------|------|
| id | INTEGER | 自增主键 |
| reference_id | INTEGER | 关联id |
| chunk_id | TEXT | Chunk标识 |
| chunk_source | TEXT | Chunk字段归属 |
| repr | FLOATVECTOR(128) | 向量表征 |
| Scalar | TEXT | 标量字段 |

## Handler流水线

推荐标准流程：FileParserHandler → SplitTextHandler → TextEmbeddingHandler → ImageEmbeddingHandler

## 约束限制

1. 知识加工使用的表不支持同时进行端端同步、端云同步以及搜索
2. schema配置文件路径：src/main/resources/rawfile/arkdata/knowledge/knowledge_schema.json
3. schema升级时需先调用cleanKnowledgeData
