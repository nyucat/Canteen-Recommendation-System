async function initTodayRecommendPage() {
  fillStudentIdInput("studentId");
  byId("recommendButton").addEventListener("click", async () => {
    try {
      setStatus("recommendStatus", "正在生成今日推荐...");
      const filters = {
        studentId: byId("studentId").value.trim() || getCurrentStudentId(),
        budget: byId("budget").value,
        taste: byId("taste").value,
        mealTime: byId("mealTime").value,
        canteen: byId("canteen").value
      };
      const data = await getTodayRecommend(filters);
      renderDishCards("recommendCards", data);
      renderTagList("recommendTags", [
        `预算 ${filters.budget || 15} 元`,
        `${filters.mealTime || "午餐"} 场景`,
        `${filters.taste || "口味不限"}`,
        `${filters.canteen || "全部食堂"}`
      ]);
      setStatus("recommendStatus", "推荐结果已更新。", "success");
    } catch (error) {
      setStatus("recommendStatus", `推荐加载失败：${error.message}`, "error");
    }
  });

  byId("recommendButton").click();
}
