document.addEventListener("DOMContentLoaded", async () => {
  if (!enforceRouteAccess()) return;
  applyRoleNavigation();
  mountUserGreeting("adminGreeting", "欢迎来到管理端");

  const [overview, business, prediction, students] = await Promise.all([
    getDashboardOverview(),
    getBusinessDashboard(),
    getSalesPrediction("黄焖鸡米饭", 7),
    getAllStudents()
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

  renderMetricGrid("studentAdminMetrics", [
    { label: "学生总数", value: students.length, note: "管理员可查看全体学生概览" },
    { label: "最高消费", value: formatCurrency(Math.max(...students.map((item) => Number(item.totalSpend || 0)), 0)), note: "用于识别高价值群体" },
    { label: "平均评分", value: Number((students.reduce((sum, item) => sum + Number(item.avgRating || 0), 0) / Math.max(students.length, 1)).toFixed(2)), note: "全体学生平均打分" },
    { label: "最近活跃", value: students[0]?.studentId || "-", note: "按消费额排序展示" }
  ]);

  setupStudentFilters(students);
  bindStudentDetailModal();
});

function studentTableColumns() {
  return [
    { key: "studentId", label: "学生编号", render: (value) => `<button class="text-button" type="button" data-student-detail="${value}">${value}</button>` },
    { key: "totalSpend", label: "累计消费", render: (value) => formatCurrency(value) },
    { key: "orderCount", label: "消费次数" },
    { key: "avgOrder", label: "平均客单价", render: (value) => formatCurrency(value) },
    { key: "favoriteCanteen", label: "常去食堂" },
    { key: "favoriteCategory", label: "偏好品类" },
    { key: "avgRating", label: "平均评分" },
    { key: "lastOrderTime", label: "最近消费时间" }
  ];
}

function setupStudentFilters(students) {
  fillSelectOptions("studentCanteenFilter", uniqueValues(students, "favoriteCanteen"), "全部食堂");
  fillSelectOptions("studentCategoryFilter", uniqueValues(students, "favoriteCategory"), "全部品类");

  const apply = () => {
    const keyword = byId("studentSearchInput")?.value.trim().toUpperCase() || "";
    const canteen = byId("studentCanteenFilter")?.value || "";
    const category = byId("studentCategoryFilter")?.value || "";

    const filtered = students.filter((item) => {
      const matchesKeyword = !keyword || String(item.studentId || "").toUpperCase().includes(keyword);
      const matchesCanteen = !canteen || item.favoriteCanteen === canteen;
      const matchesCategory = !category || item.favoriteCategory === category;
      return matchesKeyword && matchesCanteen && matchesCategory;
    });

    renderStudentTable(filtered);
    setStatus(
      "studentFilterStatus",
      `当前展示 ${Math.min(filtered.length, 20)} / ${filtered.length} 名学生${keyword || canteen || category ? "（已筛选）" : ""}。`,
      filtered.length ? "success" : "error"
    );
  };

  byId("studentSearchInput")?.addEventListener("input", apply);
  byId("studentCanteenFilter")?.addEventListener("change", apply);
  byId("studentCategoryFilter")?.addEventListener("change", apply);
  apply();
}

function renderStudentTable(rows) {
  renderTable("studentAdminTable", studentTableColumns(), rows.slice(0, 20));
  bindStudentDetailButtons();
}

function bindStudentDetailButtons() {
  qsa("[data-student-detail]").forEach((button) => {
    button.addEventListener("click", () => {
      const studentId = button.getAttribute("data-student-detail");
      openStudentDetail(studentId);
    });
  });
}

function bindStudentDetailModal() {
  byId("studentDetailClose")?.addEventListener("click", closeStudentDetail);
  byId("studentDetailModal")?.addEventListener("click", (event) => {
    if (event.target.id === "studentDetailModal") {
      closeStudentDetail();
    }
  });
}

function uniqueValues(rows, key) {
  return [...new Set(rows.map((item) => item[key]).filter(Boolean))].sort((a, b) => String(a).localeCompare(String(b), "zh-CN"));
}

function fillSelectOptions(selectId, values, defaultLabel) {
  const select = byId(selectId);
  if (!select) return;
  select.innerHTML = [`<option value="">${defaultLabel}</option>`]
    .concat(values.map((value) => `<option value="${value}">${value}</option>`))
    .join("");
}

function closeStudentDetail() {
  byId("studentDetailModal")?.classList.remove("is-open");
  byId("studentDetailModal")?.setAttribute("aria-hidden", "true");
}

async function openStudentDetail(studentId) {
  byId("studentDetailModal")?.classList.add("is-open");
  byId("studentDetailModal")?.setAttribute("aria-hidden", "false");
  byId("studentDetailTitle").textContent = `${studentId} 学生详情`;
  byId("studentDetailSubtitle").textContent = "正在加载该学生的消费报告、预算健康和聚类画像。";
  setStatus("studentDetailStatus", "正在加载详情...");

  try {
    const [report, budget, clusterResult] = await Promise.all([
      getPersonalReport(studentId),
      getBudgetHealth(studentId),
      getUserClusters(studentId)
    ]);

    renderMetricGrid("studentDetailMetrics", [
      { label: "本月消费", value: formatCurrency(report.monthlySpend), note: `下单 ${report.monthlyOrders} 次` },
      { label: "平均客单价", value: formatCurrency(report.avgOrder), note: `常去 ${report.favoriteCanteen}` },
      { label: "预算使用率", value: formatPercent(report.budgetUsage), note: `偏好 ${report.favoriteCategory}` },
      { label: "健康选择率", value: formatPercent(budget.healthyChoiceRate), note: `含糖饮品 ${formatPercent(budget.sugaryDrinkRate)}` }
    ]);

    renderInfoCards("studentReportInfo", [
      {
        title: "消费习惯",
        description: report.habits?.join(" ") || "暂无消费报告摘要。",
        extra: `<div class="tag-list">${(report.timeShare || []).map((item) => `<span class="tag">${item.name} ${item.value}%</span>`).join("")}</div>`
      }
    ]);

    renderInfoCards("studentBudgetInfo", [
      {
        title: "预算与健康建议",
        description: (budget.suggestions || []).join(" "),
        extra: `<div class="tag-list">
          <span class="tag">预算 ${formatCurrency(budget.budget)}</span>
          <span class="tag">已消费 ${formatCurrency(budget.spent)}</span>
          <span class="tag">蔬菜占比 ${formatPercent(budget.vegRate)}</span>
        </div>`
      }
    ]);

    const clusters = clusterResult.clusters || [];
    renderInfoCards("studentClusterCards", clusters.map((item) => ({
      title: `${item.cluster}${item.clusterCode === clusterResult.currentCluster ? " · 当前所属群体" : ""}`,
      description: item.profile,
      extra: `
        <div class="tag-list">
          <span class="tag">占比 ${item.ratio}%</span>
          <span class="tag">主时段 ${item.dominantPeriod || "暂无"}</span>
          <span class="tag">客单价 ${item.avgTicket || 0} 元</span>
        </div>
        <p class="panel-subtitle">策略：${item.strategy}</p>
      `
    })));

    setStatus("studentDetailStatus", "详情加载完成。", "success");
    byId("studentDetailSubtitle").textContent = "管理员可在此快速查看单个学生的报告、预算和群体画像。";
  } catch (error) {
    setStatus("studentDetailStatus", `加载失败：${error.message}`, "error");
  }
}
