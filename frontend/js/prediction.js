async function initSalesPredictionPage() {
  byId("predictionButton").addEventListener("click", async () => {
    try {
      setStatus("predictionStatus", "正在生成销量预测...");
      const dishName = byId("dishName").value.trim() || "黄焖鸡米饭";
      const days = Number(byId("days").value || 7);
      const result = await getSalesPrediction(dishName, days);
      renderMetricGrid("predictionMetrics", [
        { label: "预测菜品", value: result.dishName, note: `起始日 ${result.predictDate}` },
        { label: "最高销量", value: Math.max(...result.days.map((item) => item.predictSales)), note: result.riskLevel },
        { label: "最低销量", value: Math.min(...result.days.map((item) => item.predictSales)), note: "波动在可控区间" },
        { label: "运营建议", value: "安全备货", note: result.suggestion }
      ]);
      renderBarChart("predictionChart", result.days, "predictSales", "date", (value) => `${value} 份`);
      setStatus("predictionStatus", "预测完成。", "success");
    } catch (error) {
      setStatus("predictionStatus", `预测失败：${error.message}`, "error");
    }
  });

  byId("predictionButton").click();
}

async function initPreparationPage() {
  try {
    setStatus("preparationStatus", "正在加载备餐建议...");
    const rows = await getPreparationSuggestion();
    renderTable("preparationTable", [
      { key: "dishName", label: "菜品" },
      { key: "predictSales", label: "预测销量" },
      { key: "suggestedQuantity", label: "建议备餐量" },
      { key: "riskLevel", label: "风险等级" },
      { key: "suggestion", label: "建议动作" }
    ], rows);
    setStatus("preparationStatus", "备餐建议已生成。", "success");
  } catch (error) {
    setStatus("preparationStatus", `加载失败：${error.message}`, "error");
  }
}
