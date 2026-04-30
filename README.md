# 校园食堂消费分析与菜品推荐系统

## 1. 项目简介

校园食堂消费分析与菜品推荐系统是一个面向高校食堂场景的商务智能应用系统。

系统通过对校园食堂消费数据进行采集、清洗、统计分析、关联规则挖掘、学生消费画像构建、菜品推荐、销量预测和备餐建议生成，帮助学生更方便地选择菜品，也帮助食堂管理者更科学地进行菜品供应、窗口运营和备餐决策。

本项目采用前后端分离和算法服务独立部署的方式进行开发：

- 前端使用 HTML、CSS、JavaScript 实现页面展示和用户交互；
- 后端使用 Java Spring Boot 实现业务接口、数据管理和系统控制；
- 算法层使用 Python 实现数据分析、关联规则、聚类、推荐和预测；
- 数据库使用 MySQL 或 SQLite 存储用户、菜品、订单、评分、预测结果等数据。

本系统既面向学生端使用，也面向食堂管理端和后勤决策端使用，能够体现商务智能中的描述性分析、预测性分析和规范性分析思想。

---

## 2. 项目背景

高校食堂每天会产生大量消费数据，例如学生消费时间、食堂名称、窗口名称、菜品名称、菜品价格、订单金额、评分反馈等。

这些数据如果只作为普通交易记录保存，无法充分发挥价值。通过商务智能技术，可以从数据中挖掘出以下信息：

- 哪些菜品最受学生欢迎？
- 哪些菜品经常被一起购买？
- 哪些时间段食堂最拥挤？
- 哪些学生群体偏好早餐、夜宵或低价套餐？
- 某个菜品未来几天大概需要准备多少份？
- 如何根据学生预算、口味和历史偏好推荐菜品？
- 哪些菜品应该增加供应，哪些菜品应该减少备餐？

因此，本项目希望通过数据分析和智能推荐技术，构建一个服务于学生和食堂管理者的校园食堂商务智能系统。

---

## 3. 项目目标

本项目主要目标如下：

1. 构建校园食堂消费数据管理系统，实现消费数据导入、清洗和存储。
2. 构建食堂经营数据看板，展示销售额、订单量、客单价、热门菜品等指标。
3. 分析学生在不同食堂、窗口、菜品类别和时间段下的消费规律。
4. 挖掘菜品之间的关联关系，为套餐设计和搭配推荐提供依据。
5. 构建学生消费画像，实现不同消费群体识别。
6. 面向学生提供“今日吃什么”、个性化菜品推荐、套餐推荐、预算提醒和健康建议。
7. 面向食堂管理者提供销量预测、备餐建议、滞销菜预警和反馈分析。
8. 面向后勤管理部门提供多食堂对比、满意度分析和经营报告生成。
9. 通过网页系统展示分析结果，提升项目的完整性和实用性。

---

## 4. 技术栈

| 层次 | 技术 |
|---|---|
| 前端页面 | HTML、CSS、JavaScript |
| 图表展示 | ECharts |
| 后端服务 | Java、Spring Boot |
| 数据访问 | MyBatis / MyBatis-Plus |
| 数据库 | MySQL / SQLite |
| 算法服务 | Python、Flask 或 FastAPI |
| 数据处理 | Pandas、NumPy |
| 机器学习 | Scikit-learn |
| 关联规则 | mlxtend |
| 模型保存 | joblib / pickle |
| 接口通信 | RESTful API、JSON |
| 项目管理 | Maven、pip |

---

## 5. 系统架构
```text
系统采用三层服务结构：


前端展示层
    ↓
Java 后端业务层
    ↓
Python 数据智能层
    ↓
数据库与文件存储层
5.1 前端展示层

前端由 HTML、CSS、JavaScript 实现，主要负责：

页面展示；
用户登录；
学生端页面；
管理端页面；
图表展示；
调用后端 API；
展示推荐结果、预测结果和分析结果。
5.2 Java 后端业务层

Java 后端使用 Spring Boot 实现，主要负责：

用户管理；
菜品管理；
订单管理；
评分反馈管理；
经营看板数据接口；
调用 Python 算法服务；
返回统一 JSON 结果；
数据库增删改查。
5.3 Python 数据智能层

Python 服务主要负责：

数据清洗；
描述性统计分析；
菜品关联规则挖掘；
学生消费画像聚类；
菜品推荐；
销量预测；
备餐建议；
经营报告生成。
5.4 数据存储层

数据库用于存储：

学生用户数据；
菜品数据；
食堂和窗口数据；
订单数据；
订单明细；
评分反馈；
推荐结果；
预测结果。
```

## 6. 系统角色
### 6.1 学生用户

学生用户主要使用系统中的推荐和个人分析功能。

学生端功能包括：

今日吃什么推荐；
个性化菜品推荐；
个性化套餐推荐；
我的消费报告；
预算控制提醒；
健康饮食建议；
菜品评分与反馈；
食堂拥挤度查看。
### 6.2 食堂管理人员

食堂管理人员主要查看食堂运营情况和备餐建议。

管理端功能包括：

经营数据看板；
菜品销售分析；
消费时段分析；
菜品关联分析；
学生消费画像；
销量预测；
备餐建议；
滞销菜品预警；
学生反馈分析。
### 6.3 后勤管理部门

后勤管理部门主要关注整体运营和长期优化。

后勤端功能包括：

多食堂经营对比；
学生满意度趋势分析；
食堂资源配置分析；
菜品结构优化建议；
月度经营报告生成。

## 7. 项目目录结构
```text
canteen-bi-system/
│
├── README.md
├── docs/
│   ├── 系统设计说明.md
│   ├── 数据库设计.md
│   ├── 接口文档.md
│   └── 项目报告.md
│
├── database/
│   ├── schema.sql
│   ├── init_data.sql
│   └── sample_data.csv
│
├── frontend/
│   ├── index.html
│   ├── login.html
│   ├── student.html
│   ├── admin.html
│   ├── dashboard.html
│   │
│   ├── pages/
│   │   ├── today-recommend.html
│   │   ├── personal-report.html
│   │   ├── budget-health.html
│   │   ├── dish-feedback.html
│   │   ├── business-dashboard.html
│   │   ├── dish-analysis.html
│   │   ├── time-analysis.html
│   │   ├── association-analysis.html
│   │   ├── user-cluster.html
│   │   ├── sales-prediction.html
│   │   └── preparation-suggestion.html
│   │
│   ├── css/
│   │   ├── common.css
│   │   ├── login.css
│   │   ├── dashboard.css
│   │   ├── student.css
│   │   └── admin.css
│   │
│   ├── js/
│   │   ├── api.js
│   │   ├── common.js
│   │   ├── login.js
│   │   ├── student.js
│   │   ├── admin.js
│   │   ├── charts.js
│   │   ├── recommendation.js
│   │   ├── prediction.js
│   │   └── feedback.js
│   │
│   └── assets/
│       ├── images/
│       ├── icons/
│       └── logo.png
│
├── backend-java/
│   ├── pom.xml
│   └── src/
│       ├── main/
│       │   ├── java/
│       │   │   └── com/
│       │   │       └── canteen/
│       │   │           ├── CanteenApplication.java
│       │   │           │
│       │   │           ├── config/
│       │   │           │   ├── CorsConfig.java
│       │   │           │   └── WebConfig.java
│       │   │           │
│       │   │           ├── controller/
│       │   │           │   ├── UserController.java
│       │   │           │   ├── DishController.java
│       │   │           │   ├── OrderController.java
│       │   │           │   ├── FeedbackController.java
│       │   │           │   ├── DashboardController.java
│       │   │           │   ├── RecommendController.java
│       │   │           │   ├── AnalysisController.java
│       │   │           │   └── PredictionController.java
│       │   │           │
│       │   │           ├── service/
│       │   │           │   ├── UserService.java
│       │   │           │   ├── DishService.java
│       │   │           │   ├── OrderService.java
│       │   │           │   ├── FeedbackService.java
│       │   │           │   ├── DashboardService.java
│       │   │           │   ├── RecommendService.java
│       │   │           │   ├── AnalysisService.java
│       │   │           │   ├── PredictionService.java
│       │   │           │   └── PythonApiService.java
│       │   │           │
│       │   │           ├── mapper/
│       │   │           │   ├── UserMapper.java
│       │   │           │   ├── DishMapper.java
│       │   │           │   ├── OrderMapper.java
│       │   │           │   ├── FeedbackMapper.java
│       │   │           │   └── AnalysisMapper.java
│       │   │           │
│       │   │           ├── entity/
│       │   │           │   ├── User.java
│       │   │           │   ├── Dish.java
│       │   │           │   ├── Order.java
│       │   │           │   ├── OrderItem.java
│       │   │           │   ├── Feedback.java
│       │   │           │   ├── RecommendResult.java
│       │   │           │   └── PredictionResult.java
│       │   │           │
│       │   │           ├── dto/
│       │   │           │   ├── LoginDTO.java
│       │   │           │   ├── RecommendRequestDTO.java
│       │   │           │   ├── FeedbackDTO.java
│       │   │           │   ├── PredictionDTO.java
│       │   │           │   └── ApiResult.java
│       │   │           │
│       │   │           └── utils/
│       │   │               ├── DateUtils.java
│       │   │               ├── JsonUtils.java
│       │   │               └── ResultUtils.java
│       │   │
│       │   └── resources/
│       │       ├── application.yml
│       │       ├── mapper/
│       │       │   ├── UserMapper.xml
│       │       │   ├── DishMapper.xml
│       │       │   ├── OrderMapper.xml
│       │       │   └── FeedbackMapper.xml
│       │       └── static/
│       │
│       └── test/
│           └── java/
│
├── backend-python/
│   ├── requirements.txt
│   ├── app.py
│   │
│   ├── api/
│   │   ├── recommend_api.py
│   │   ├── analysis_api.py
│   │   ├── prediction_api.py
│   │   └── cluster_api.py
│   │
│   ├── data/
│   │   ├── raw/
│   │   │   └── canteen_orders.csv
│   │   ├── processed/
│   │   │   └── cleaned_orders.csv
│   │   └── output/
│   │       ├── association_rules.csv
│   │       ├── user_clusters.csv
│   │       ├── recommend_results.csv
│   │       └── prediction_results.csv
│   │
│   ├── models/
│   │   ├── sales_predict_model.pkl
│   │   ├── user_cluster_model.pkl
│   │   └── scaler.pkl
│   │
│   ├── src/
│   │   ├── data_preprocess.py
│   │   ├── descriptive_analysis.py
│   │   ├── association_rules.py
│   │   ├── user_cluster.py
│   │   ├── recommender.py
│   │   ├── sales_prediction.py
│   │   ├── preparation_suggestion.py
│   │   └── report_generator.py
│   │
│   └── notebooks/
│       ├── data_exploration.ipynb
│       ├── association_analysis.ipynb
│       ├── user_cluster.ipynb
│       └── sales_prediction.ipynb
│
└── outputs/
    ├── figures/
    ├── reports/
    └── logs/

```

## 8. 目录说明
### 8.1 docs

#### docs/ 用于存放项目文档。

文件	说明
系统设计说明.md	描述系统架构、模块设计和技术路线
数据库设计.md	描述数据库表结构、字段含义和表关系
接口文档.md	描述前后端接口和 Java 调用 Python 的接口
项目报告.md	课程报告正文，可用于最终提交
### 8.2 database

database/ 用于存放数据库相关文件。

文件	说明
schema.sql	创建数据库表结构
init_data.sql	初始化测试数据
sample_data.csv	示例食堂消费数据
### 8.3 frontend

frontend/ 是前端页面目录。

#### 主要页面
文件	说明
index.html	系统首页
login.html	登录页面
student.html	学生端首页
admin.html	管理端首页
dashboard.html	数据看板总入口
#### pages 子目录
页面	功能
today-recommend.html	今日吃什么推荐
personal-report.html	我的消费报告
budget-health.html	预算与健康建议
dish-feedback.html	菜品评分反馈
business-dashboard.html	经营数据看板
dish-analysis.html	菜品销售分析
time-analysis.html	消费时段分析
association-analysis.html	菜品关联分析
user-cluster.html	学生消费画像
sales-prediction.html	销量预测
preparation-suggestion.html	备餐建议
#### css 子目录
文件	说明
common.css	公共样式
login.css	登录页面样式
dashboard.css	数据看板样式
student.css	学生端样式
admin.css	管理端样式
#### js 子目录
文件	说明
api.js	封装前端请求接口
common.js	公共工具函数
login.js	登录逻辑
student.js	学生端交互逻辑
admin.js	管理端交互逻辑
charts.js	ECharts 图表封装
recommendation.js	推荐功能交互
prediction.js	销量预测功能交互
feedback.js	评分反馈功能交互
### 8.4 backend-java

backend-java/ 是 Java Spring Boot 后端服务目录。

#### controller 层
文件	说明
UserController.java	用户登录、用户信息接口
DishController.java	菜品查询、菜品管理接口
OrderController.java	订单查询、消费记录接口
FeedbackController.java	菜品评分和评论反馈接口
DashboardController.java	经营看板数据接口
RecommendController.java	菜品推荐接口
AnalysisController.java	数据分析接口
PredictionController.java	销量预测和备餐建议接口
#### service 层
文件	说明
UserService.java	用户业务逻辑
DishService.java	菜品业务逻辑
OrderService.java	订单业务逻辑
FeedbackService.java	评分反馈业务逻辑
DashboardService.java	经营看板统计逻辑
RecommendService.java	推荐业务逻辑
AnalysisService.java	数据分析业务逻辑
PredictionService.java	预测业务逻辑
PythonApiService.java	调用 Python 算法服务
#### mapper 层
文件	说明
UserMapper.java	用户表数据库操作
DishMapper.java	菜品表数据库操作
OrderMapper.java	订单表数据库操作
FeedbackMapper.java	反馈表数据库操作
AnalysisMapper.java	分析结果数据库操作
#### entity 实体类
文件	说明
User.java	用户实体
Dish.java	菜品实体
Order.java	订单实体
OrderItem.java	订单明细实体
Feedback.java	评分反馈实体
RecommendResult.java	推荐结果实体
PredictionResult.java	预测结果实体
#### dto 数据传输对象
文件	说明
LoginDTO.java	登录请求参数
RecommendRequestDTO.java	推荐请求参数
FeedbackDTO.java	评分反馈请求参数
PredictionDTO.java	销量预测请求参数
ApiResult.java	统一接口返回格式
#### utils 工具类
文件	说明
DateUtils.java	日期处理工具
JsonUtils.java	JSON 处理工具
ResultUtils.java	统一返回结果工具
### 8.5 backend-python

backend-python/ 是 Python 算法服务目录。

#### api 子目录
文件	说明
recommend_api.py	推荐接口
analysis_api.py	数据分析接口
prediction_api.py	销量预测接口
cluster_api.py	学生聚类接口
#### src 子目录
文件	说明
data_preprocess.py	数据清洗与预处理
descriptive_analysis.py	描述性统计分析
association_rules.py	菜品关联规则分析
user_cluster.py	学生消费画像聚类
recommender.py	菜品推荐算法
sales_prediction.py	销量预测模型
preparation_suggestion.py	备餐建议生成
report_generator.py	自动报告生成
#### data 子目录
文件	说明
raw/canteen_orders.csv	原始订单数据
processed/cleaned_orders.csv	清洗后的订单数据
output/association_rules.csv	关联规则结果
output/user_clusters.csv	用户聚类结果
output/recommend_results.csv	推荐结果
output/prediction_results.csv	预测结果
#### models 子目录
文件	说明
sales_predict_model.pkl	销量预测模型
user_cluster_model.pkl	用户聚类模型
scaler.pkl	标准化模型
### 8.6 outputs

outputs/ 用于保存系统输出结果。

目录	说明
figures/	保存图表图片
reports/	保存自动生成的经营报告
logs/	保存系统运行日志
## 9. 核心功能说明
### 9.1 用户登录与角色区分

系统支持不同角色登录。

##### 角色类型
角色	功能
student	学生用户
admin	食堂管理员
manager	后勤管理人员
##### 功能说明
学生登录后进入学生端；
食堂管理员登录后进入管理端；
后勤管理人员登录后进入决策端；
不同角色看到不同的功能页面。
### 9.2 今日吃什么推荐

该功能面向学生用户，解决学生“不知道吃什么”的问题。

输入条件

学生可以选择：

预算范围；
口味偏好；
就餐时段；
食堂位置；
饮食目标；
是否避开排队高峰。
示例输入
{
  "studentId": "S001",
  "budget": 15,
  "taste": "微辣",
  "mealTime": "午餐",
  "goal": "吃饱",
  "canteen": "一食堂"
}
示例输出
{
  "recommendations": [
    {
      "dishName": "鸡腿饭",
      "price": 13.0,
      "window": "一食堂二楼快餐窗口",
      "score": 0.92,
      "reason": "符合你的预算，你过去经常购买米饭类套餐，该菜品评分较高"
    },
    {
      "dishName": "番茄鸡蛋面",
      "price": 9.0,
      "window": "一食堂一楼面食窗口",
      "score": 0.85,
      "reason": "价格较低，当前窗口拥挤度较低"
    }
  ]
}
推荐依据
学生历史消费偏好；
菜品销量；
菜品评分；
菜品价格；
当前时段；
菜品标签；
食堂拥挤度。
### 9.3 我的消费报告

该功能面向学生用户，展示个人消费情况。

功能内容
本月消费金额；
本月订单数量；
平均客单价；
最常去的食堂；
最常购买的菜品；
早餐、午餐、晚餐、夜宵消费占比；
消费趋势图；
消费水平标签；
个人饮食偏好标签。
示例结果
本月消费金额：486 元
本月订单数量：38 单
平均客单价：12.79 元
最常去食堂：二食堂
最常吃菜品：牛肉面
主要消费时段：晚餐
用户标签：面食爱好者、晚餐型用户、消费水平中等
### 9.4 预算与健康建议

该功能面向学生用户，提供消费预算控制和饮食健康建议。

预算提醒

学生可以设置月度预算，例如 600 元。

系统根据当前消费进度预测月底消费：

预计月底消费 = 当前已消费 / 已过天数 × 本月总天数
示例提示
本月预算：600 元
当前已消费：428 元
预计月底消费：642 元
系统提醒：你可能超出预算 42 元，建议未来一周选择 10 元以内套餐。
健康建议

系统根据菜品类别和菜品标签分析饮食结构。

例如：

本周肉类消费占比：38%
本周蔬菜类消费占比：12%
本周油炸类消费次数：5 次

建议：本周蔬菜摄入偏少，建议增加青菜、菌菇类和汤类菜品。
### 9.5 菜品评分与反馈

学生可以对菜品进行评分和评论。

评分维度
口味评分；
分量评分；
价格评分；
服务评分；
是否愿意再次购买；
评论文本。
示例数据
```text
{
  "studentId": "S001",
  "dishId": "D012",
  "tasteScore": 4,
  "portionScore": 5,
  "priceScore": 4,
  "serviceScore": 5,
  "repurchase": true,
  "comment": "鸡腿饭分量很足，但是今天有点咸"
}
```
管理端分析

系统可以统计：

菜品平均评分；
窗口服务评分；
差评菜品排行；
好评菜品排行；
高频反馈关键词；
评分下降预警。
### 9.6 经营数据看板

该功能面向食堂管理人员。

核心指标
总销售额；
总订单数；
总消费人数；
平均客单价；
日均订单量；
热门食堂；
热门窗口；
热门菜品；
滞销菜品。
图表展示
每日销售额趋势图；
每日订单量趋势图；
食堂销售额对比柱状图；
菜品类别销售占比图；
热门菜品 TOP10；
消费金额分布图；
不同时段订单量热力图。
### 9.7 菜品销售分析

该功能用于分析菜品维度的销售表现。

功能内容
查询单个菜品销售趋势；
查询菜品销量排行；
查询菜品销售额排行；
分析菜品价格与销量关系；
分析菜品评分与销量关系；
识别畅销菜品；
识别滞销菜品；
判断菜品生命周期。
菜品生命周期
阶段	特征	建议
新品期	上架时间短，销量不稳定	增加曝光
成长期	销量持续上升	增加供应
稳定期	销量稳定	保持供应
衰退期	销量下降	促销或改良
淘汰期	长期低销量低评分	考虑下架
### 9.8 消费时段分析

该功能用于分析学生在不同时间段的消费规律。

时间段划分
时间段	时间范围
早餐	06:00 - 09:30
午餐	10:30 - 13:30
晚餐	16:30 - 19:30
夜宵	20:00 - 23:00
功能内容
不同时段订单量统计；
不同时段销售额统计；
不同时段热门菜品；
工作日与周末消费对比；
消费高峰热力图；
食堂拥挤度估计。
示例输出
一食堂午餐高峰集中在 11:45-12:30。
二食堂晚餐高峰集中在 17:30-18:15。
建议一食堂在 11:30 前完成主菜备餐。
### 9.9 菜品关联规则分析

该功能使用 Apriori 或 FP-Growth 算法挖掘菜品之间的关联购买关系。

基本思想

每一笔订单可以看作一个购物篮，订单中的菜品就是购物篮中的商品。

例如：

订单编号	菜品
O001	米饭、红烧肉、紫菜汤
O002	包子、豆浆、鸡蛋
O003	麻辣香锅、米饭、饮料

系统可以挖掘出：

包子 → 豆浆
米饭 → 红烧肉
麻辣香锅 → 饮料
主要指标
指标	含义
support	支持度，表示菜品组合出现的频率
confidence	置信度，表示购买前项后也购买后项的概率
lift	提升度，表示两个菜品之间的关联强度
应用价值
套餐设计；
搭配推荐；
组合促销；
窗口联动销售；
提高客单价。
### 9.10 学生消费画像

该功能使用 K-means 聚类算法对学生消费行为进行分群。

用户特征
总消费金额；
消费次数；
平均客单价；
最近一次消费时间；
早餐消费比例；
午餐消费比例；
晚餐消费比例；
夜宵消费比例；
偏好菜品类别；
高价菜消费比例；
低价菜消费比例。
用户群体示例
群体	特征	推荐策略
高频刚需型	消费次数多，客单价中等	推荐日常套餐
低频高消费型	消费次数少，单次消费金额高	推荐精品套餐
早餐依赖型	早餐消费占比高	推荐早餐组合
夜宵偏好型	夜间消费明显	推荐夜宵菜品
价格敏感型	偏好低价菜品	推荐优惠套餐
健康饮食型	偏好素菜、汤类、轻食	推荐健康菜品
### 9.11 菜品推荐

系统提供三类推荐方式。

#### 9.11.1 热门菜品推荐

适用于新用户或无历史数据用户。

推荐依据：

菜品销量；
菜品评分；
复购率；
当前时段；
当前食堂。
#### 9.11.2 关联规则推荐

根据当前选择的菜品推荐搭配菜品。

示例：

用户选择“包子”，系统推荐“豆浆”。
用户选择“米饭”，系统推荐“红烧肉”和“紫菜汤”。
用户选择“麻辣香锅”，系统推荐“饮料”。
#### 9.11.3 用户画像推荐

根据用户所属群体推荐菜品。

示例：

早餐型用户：推荐包子、豆浆、粥类。
夜宵型用户：推荐炒饭、面条、饮品。
价格敏感型用户：推荐低价套餐。
健康型用户：推荐素菜、轻食、汤类。
综合推荐分数

系统可以使用加权方式计算推荐分数：

推荐分数 =
历史偏好分 × 0.30
+ 菜品热度分 × 0.20
+ 评分分 × 0.20
+ 关联规则分 × 0.15
+ 价格匹配分 × 0.10
- 拥挤度惩罚 × 0.05
### 9.12 销量预测

该功能使用机器学习模型预测未来菜品销量。

##### 预测目标
预测明日某菜品销量；
预测未来 7 天某菜品销量；
预测某窗口未来订单量；
预测某食堂未来销售额。
##### 特征设计
特征	含义
dish_name	菜品名称
category	菜品类别
price	菜品价格
weekday	星期几
is_weekend	是否周末
lag_1	前一天销量
lag_7	前 7 天销量
rolling_mean_7	过去 7 天平均销量
canteen	食堂名称
window	窗口名称
##### 可选模型
线性回归；
随机森林回归；
XGBoost 回归；
LSTM 时间序列模型。

本项目建议默认使用随机森林回归，因为其实现难度适中，能处理非线性关系，适合课程项目展示。

评价指标
MAE；
RMSE；
R²。
### 9.13 备餐建议

该功能根据销量预测结果生成备餐方案。

推荐备餐量
建议备餐量 = 预测销量 × 安全系数
安全系数示例
菜品类型	安全系数
热门主食	1.15
普通菜品	1.10
易浪费菜品	1.05
可长期保存饮品	1.20
示例输出
菜品	预测销量	建议备餐量	风险提示	建议
鸡腿饭	180	200	缺货风险较高	增加备餐
紫菜汤	90	100	正常	保持供应
炸鸡排	45	40	浪费风险较高	减少备餐
绿豆汤	120	130	正常	午餐前补货
### 9.14 自动经营报告生成

系统可以自动生成每日、每周或每月经营分析报告。

报告内容
总销售额；
总订单量；
热门菜品；
滞销菜品；
消费高峰；
学生消费群体；
菜品关联规则；
学生反馈；
销量预测；
备餐建议；
经营优化建议。
示例结论
本周午餐时段订单量最高，占总订单量的 48%。
“包子”和“豆浆”存在明显关联关系，建议设置早餐组合套餐。
夜宵型用户占比 16%，建议晚间增加炒饭、面条和饮品供应。
“黄焖鸡米饭”未来 3 天销量预计持续上升，建议增加备餐量。
## 10. 数据库设计
### 10.1 用户表 user
字段	类型	说明
id	bigint	主键
username	varchar	用户名
password	varchar	密码
role	varchar	用户角色
student_id	varchar	学生编号
create_time	datetime	创建时间
### 10.2 菜品表 dish
字段	类型	说明
id	bigint	主键
dish_name	varchar	菜品名称
category	varchar	菜品类别
price	decimal	菜品价格
canteen	varchar	食堂名称
window_name	varchar	窗口名称
taste_tag	varchar	口味标签
health_tag	varchar	健康标签
status	int	是否上架
### 10.3 订单表 orders
字段	类型	说明
id	bigint	主键
order_id	varchar	订单编号
student_id	varchar	学生编号
order_time	datetime	消费时间
canteen	varchar	食堂名称
total_amount	decimal	订单总金额
payment	varchar	支付方式
### 10.4 订单明细表 order_item
字段	类型	说明
id	bigint	主键
order_id	varchar	订单编号
dish_id	bigint	菜品 ID
dish_name	varchar	菜品名称
price	decimal	单价
quantity	int	数量
amount	decimal	小计金额
### 10.5 评分反馈表 feedback
字段	类型	说明
id	bigint	主键
student_id	varchar	学生编号
dish_id	bigint	菜品 ID
taste_score	int	口味评分
portion_score	int	分量评分
price_score	int	价格评分
service_score	int	服务评分
repurchase	boolean	是否愿意再次购买
comment	text	评论内容
create_time	datetime	评分时间
### 10.6 推荐结果表 recommend_result
字段	类型	说明
id	bigint	主键
student_id	varchar	学生编号
dish_id	bigint	推荐菜品 ID
dish_name	varchar	推荐菜品名称
score	double	推荐分数
reason	varchar	推荐理由
create_time	datetime	推荐时间
### 10.7 预测结果表 prediction_result
字段	类型	说明
id	bigint	主键
dish_id	bigint	菜品 ID
dish_name	varchar	菜品名称
predict_date	date	预测日期
predict_sales	int	预测销量
suggested_quantity	int	建议备餐量
risk_level	varchar	风险等级
suggestion	varchar	备餐建议
## 11. 接口设计
### 11.1 统一返回格式
{
  "code": 200,
  "message": "success",
  "data": {}
}
### 11.2 用户登录接口
POST /api/user/login

请求示例：

{
  "username": "student001",
  "password": "123456"
}

返回示例：

{
  "code": 200,
  "message": "success",
  "data": {
    "userId": 1,
    "role": "student",
    "studentId": "S001"
  }
}
### 11.3 经营看板接口
GET /api/dashboard/overview

返回示例：

{
  "code": 200,
  "message": "success",
  "data": {
    "totalSales": 23560.5,
    "orderCount": 1850,
    "studentCount": 620,
    "avgAmount": 12.73,
    "topDish": "鸡腿饭"
  }
}
### 11.4 今日推荐接口
POST /api/recommend/today

请求示例：

{
  "studentId": "S001",
  "budget": 15,
  "taste": "微辣",
  "mealTime": "午餐",
  "canteen": "一食堂"
}

返回示例：

{
  "code": 200,
  "message": "success",
  "data": [
    {
      "dishName": "鸡腿饭",
      "price": 13,
      "score": 0.92,
      "reason": "符合你的预算和历史偏好"
    }
  ]
}
### 11.5 关联规则接口
GET /api/analysis/association-rules

返回示例：

{
  "code": 200,
  "message": "success",
  "data": [
    {
      "antecedent": "包子",
      "consequent": "豆浆",
      "support": 0.18,
      "confidence": 0.72,
      "lift": 1.45
    }
  ]
}
### 11.6 销量预测接口
GET /api/prediction/sales?dishId=12

返回示例：

{
  "code": 200,
  "message": "success",
  "data": {
    "dishName": "鸡腿饭",
    "predictDate": "2026-05-01",
    "predictSales": 180,
    "suggestedQuantity": 200,
    "riskLevel": "缺货风险较高",
    "suggestion": "建议增加备餐"
  }
}
### 11.7 评分反馈接口
POST /api/feedback/add

请求示例：

{
  "studentId": "S001",
  "dishId": 12,
  "tasteScore": 4,
  "portionScore": 5,
  "priceScore": 4,
  "serviceScore": 5,
  "repurchase": true,
  "comment": "分量足，但是今天稍微有点咸"
}

返回示例：

{
  "code": 200,
  "message": "反馈提交成功",
  "data": true
}
## 12. Java 调用 Python 服务流程

部分算法由 Python 实现，Java 后端通过 HTTP 请求调用 Python 服务。

调用流程
前端页面
   ↓
Java Controller
   ↓
Java Service
   ↓
PythonApiService
   ↓
Python Flask/FastAPI 接口
   ↓
Python 算法模块
   ↓
返回 JSON 给 Java
   ↓
Java 返回给前端
示例

学生点击“今日吃什么推荐”：

frontend/pages/today-recommend.html
        ↓
frontend/js/recommendation.js
        ↓
backend-java/RecommendController.java
        ↓
backend-java/RecommendService.java
        ↓
backend-java/PythonApiService.java
        ↓
backend-python/api/recommend_api.py
        ↓
backend-python/src/recommender.py
## 13. Python 算法模块说明
### 13.1 数据预处理 data_preprocess.py

主要功能：

读取原始订单数据；
删除重复值；
处理缺失值；
处理异常价格；
标准化菜品名称；
提取消费日期、星期、时间段等字段；
输出清洗后的数据。
### 13.2 描述性分析 descriptive_analysis.py

主要功能：

统计总销售额；
统计总订单数；
统计平均客单价；
统计热门菜品；
统计热门窗口；
统计不同食堂销售额；
生成经营看板数据。
### 13.3 关联规则 association_rules.py

主要功能：

将订单转换为购物篮格式；
对菜品进行 One-Hot 编码；
使用 Apriori 或 FP-Growth 挖掘频繁项集；
生成关联规则；
输出支持度、置信度、提升度；
生成套餐搭配建议。
### 13.4 用户聚类 user_cluster.py

主要功能：

按学生聚合消费数据；
构建消费特征；
对特征标准化；
使用 K-means 聚类；
输出用户群体标签；
生成不同群体的推荐策略。
### 13.5 菜品推荐 recommender.py

主要功能：

热门菜品推荐；
基于关联规则的推荐；
基于用户画像的推荐；
基于预算、口味和时段的推荐；
输出推荐菜品和推荐理由。
### 13.6 销量预测 sales_prediction.py

主要功能：

按日期和菜品统计销量；
构建时间特征；
构建滞后特征；
训练随机森林回归模型；
预测未来销量；
输出模型评价指标。
### 13.7 备餐建议 preparation_suggestion.py

主要功能：

根据预测销量计算建议备餐量；
判断缺货风险；
判断浪费风险；
生成补货和减供建议；
输出窗口级备餐方案。
### 13.8 报告生成 report_generator.py

主要功能：

生成每日经营报告；
生成每周经营报告；
生成每月经营报告；
输出 Markdown 或 HTML 格式报告。

## 14.  前端页面说明
### 14.1 index.html

系统首页，展示系统名称、项目简介、学生端入口和管理端入口。
### 14.2 login.html

登录页面，支持学生、管理员、后勤管理人员登录。

### 14.3 student.html

学生端首页，展示：

今日推荐；
我的消费；
预算提醒；
健康建议；
菜品反馈入口。
### 14.4 admin.html

管理端首页，展示：

经营数据入口；
菜品管理入口；
销量预测入口；
备餐建议入口。
### 14.5 dashboard.html

数据看板总页面，展示系统整体经营指标。

## 15. 核心业务流程
### 15.1 学生获取今日推荐流程
学生登录
   ↓
进入今日吃什么页面
   ↓
选择预算、口味、时段
   ↓
前端调用 /api/recommend/today
   ↓
Java 后端接收请求
   ↓
Java 调用 Python 推荐服务
   ↓
Python 计算推荐结果
   ↓
返回推荐菜品、分数和理由
   ↓
前端展示结果
### 15.2 管理员查看经营看板流程
管理员登录
   ↓
进入经营数据看板
   ↓
前端调用 /api/dashboard/overview
   ↓
Java 查询订单和菜品数据
   ↓
统计销售额、订单数、客单价等指标
   ↓
前端使用 ECharts 展示图表
### 15.3 管理员查看销量预测流程
管理员选择菜品
   ↓
前端调用 /api/prediction/sales
   ↓
Java 调用 Python 预测接口
   ↓
Python 加载预测模型
   ↓
生成未来销量预测
   ↓
生成备餐建议
   ↓
返回预测结果
   ↓
前端展示预测图表和建议
## 16. 数据字段说明

示例订单数据 sample_data.csv 字段如下：

字段名	含义
student_id	匿名学生编号
order_id	订单编号
order_time	消费时间
canteen	食堂名称
window_name	窗口名称
dish_name	菜品名称
category	菜品类别
price	菜品单价
quantity	购买数量
amount	订单金额
payment	支付方式
rating	评分
## 17. 运行示例
### 17.1 首页

打开：

frontend/index.html

可看到系统首页，选择学生端或管理端。

### 17.2 学生端

学生登录后可以使用：

今日吃什么推荐；
我的消费报告；
预算与健康建议；
菜品评分反馈。
### 17.3 管理端

管理员登录后可以使用：

经营数据看板；
菜品销售分析；
消费时段分析；
关联规则分析；
学生消费画像；
销量预测；
备餐建议。
## 18. 项目特色
系统同时面向学生、食堂管理员和后勤管理人员。
前端、Java 后端和 Python 算法服务分层清晰。
既有数据可视化，也有机器学习模型。
既能展示历史数据，也能预测未来销量。
既能分析问题，也能生成备餐和经营建议。
推荐功能贴近学生真实使用场景。
使用匿名学生编号，避免直接使用敏感个人信息。
适合作为商务智能课程结课项目展示。
## 19. 商务智能分析对应关系
系统功能	商务智能类型
经营数据看板	描述性分析
菜品销售分析	描述性分析
消费时段分析	描述性分析
菜品关联规则	描述性分析 / 诊断分析
学生消费画像	描述性分析
菜品推荐	规范性分析
销量预测	预测性分析
备餐建议	规范性分析
自动经营报告	描述性分析 + 规范性分析
## 20. 隐私与合规说明

本项目仅使用匿名化学生编号进行消费行为分析，不采集学生真实姓名、身份证号、手机号、宿舍号等敏感信息。

系统中的推荐结果仅用于提升就餐体验，不用于对学生进行不合理差别定价。

评分与评论数据仅用于菜品质量改进和食堂服务优化。

## 21. 后续改进方向
接入天气数据，提升销量预测准确率。
接入考试周、节假日和校历信息，优化时段分析。
增加实时排队人数预测。
增加菜品图片识别与菜品自动录入。
增加移动端适配。
增加管理员权限管理。
增加菜品评论文本情感分析。
使用深度学习模型进行销量预测。
增加食堂窗口排班建议。
增加学生新菜投票功能。
## 22. 项目总结

校园食堂消费分析与菜品推荐系统以校园食堂消费数据为基础，综合运用数据清洗、统计分析、关联规则、聚类分析、推荐算法和销量预测等技术，实现了面向学生和食堂管理者的智能服务系统。

系统不仅可以展示食堂经营现状，还可以发现学生消费规律、挖掘菜品搭配关系、构建学生消费画像、预测未来销量，并生成备餐建议和经营优化建议。

本项目具有较强的实用价值和扩展空间，能够体现商务智能技术在校园后勤管理和智慧校园建设中的应用价值。