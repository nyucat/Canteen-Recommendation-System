document.addEventListener("DOMContentLoaded", async () => {
  if (!enforceRouteAccess()) return;
  applyRoleNavigation();
  mountUserGreeting("studentGreeting", "欢迎来到学生端");
  const studentId = getCurrentStudentId();

  const [recommendations, report, budget] = await Promise.all([
    getTodayRecommend({ studentId, mealTime: "午餐", budget: 15 }),
    getPersonalReport(studentId),
    getBudgetHealth(studentId)
  ]);

  renderMetricGrid("studentMetrics", [
    { label: "本月消费", value: formatCurrency(report.monthlySpend), note: `下单 ${report.monthlyOrders} 次` },
    { label: "平均客单价", value: formatCurrency(report.avgOrder), note: `偏好 ${report.favoriteCategory}` },
    { label: "预算使用率", value: formatPercent(report.budgetUsage), note: `常去 ${report.favoriteCanteen}` },
    { label: "健康选择率", value: formatPercent(budget.healthyChoiceRate), note: "轻食与汤类占比提升" }
  ]);

  renderDishCards("studentRecommendCards", recommendations.slice(0, 3));
  renderInfoCards("studentModules", [
    { title: "今日吃什么", description: "结合预算、口味、时段和历史消费给出个性化推荐。", extra: `<div class="button-row"><a class="button-primary" href="./pages/today-recommend.html">查看推荐</a></div>` },
    { title: "我的消费报告", description: "按月统计消费结构、常去食堂、偏好菜系和时段分布。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/personal-report.html">生成报告</a></div>` },
    { title: "预算与健康", description: "监测预算执行情况，并给出蔬菜摄入、饮品选择等建议。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/budget-health.html">查看建议</a></div>` },
    { title: "菜品评分反馈", description: "提交口味、分量、价格和服务评价，帮助优化食堂供给。", extra: `<div class="button-row"><a class="button-secondary" href="./pages/dish-feedback.html">去反馈</a></div>` }
  ]);

  renderBulletList("studentTips", budget.suggestions);
});
