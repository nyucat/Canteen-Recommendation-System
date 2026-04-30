document.addEventListener("DOMContentLoaded", async () => {
  mountUserGreeting("adminGreeting", "欢迎来到管理端");

  const [overview, business, prediction] = await Promise.all([
    getDashboardOverview(),
    getBusinessDashboard(),
    getSalesPrediction("黄焖鸡米饭", 7)
  ]);

  renderMetricGrid("adminMetrics", [
    { label: "总销售额", value: formatCurrency(overview.totalSales), note: `热门菜品 ${overview.topDish}` },
    { label: "总订单量", value: overview.orderCount, note: `高峰 ${overview.peakPeriod}` },
    { label: "学生覆盖数", value: overview.studentCount, note: "数据来自当前样例" },
    { label: "满意度", value: formatPercent(overview.satisfaction), note: prediction.riskLevel }
  ]);

  renderInfoCards("adminModules", [
    { title: "经营数据看板", description: "汇总销售额、客单价、热门档口、满意度和运营结论。", extra: `<div class="button-row"><a class="button-primary" href="./pages/business-dashboard.html">进入看板</a></div>` },
    { title: "菜品销售分析", description: "查看热销菜、口碑菜和潜力菜的销量与复购情况。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/dish-analysis.html">分析菜品</a></div>` },
    { title: "时段与高峰分析", description: "识别午餐、晚餐和夜宵高峰，为排班与补货做依据。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/time-analysis.html">查看时段</a></div>` },
    { title: "用户画像与聚类", description: "理解价格敏感型、健康偏好型等学生群体结构。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/user-cluster.html">查看画像</a></div>` },
    { title: "销量预测", description: "预测未来 7 天核心菜品销量变化。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/sales-prediction.html">去预测</a></div>` },
    { title: "备餐建议", description: "根据预测销量和安全系数给出备餐与风险提醒。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/preparation-suggestion.html">查看建议</a></div>` }
  ]);

  renderBulletList("adminInsights", business.insights);
});
