async function initFeedbackPage() {
  fillStudentIdInput("fbStudentId");
  byId("feedbackButton").addEventListener("click", async () => {
    const payload = {
      studentId: byId("fbStudentId").value.trim() || getCurrentStudentId(),
      dishId: 12,
      dishName: byId("fbDishName").value.trim() || "黄焖鸡米饭",
      tasteScore: Number(byId("fbTaste").value || 5),
      portionScore: Number(byId("fbPortion").value || 5),
      priceScore: Number(byId("fbPrice").value || 5),
      serviceScore: Number(byId("fbService").value || 5),
      repurchase: byId("fbRepurchase").value === "true",
      comment: byId("fbComment").value.trim()
    };

    try {
      setStatus("feedbackStatus", "正在提交反馈...");
      const result = await submitFeedback(payload);
      renderTable("feedbackResult", [
        { key: "field", label: "项目" },
        { key: "value", label: "内容" }
      ], [
        { field: "学生编号", value: payload.studentId },
        { field: "菜品", value: payload.dishName },
        { field: "口味评分", value: payload.tasteScore },
        { field: "分量评分", value: payload.portionScore },
        { field: "价格评分", value: payload.priceScore },
        { field: "服务评分", value: payload.serviceScore },
        { field: "是否愿意复购", value: payload.repurchase ? "愿意" : "一般" },
        { field: "提交结果", value: result.success === false ? "接口返回失败" : "提交成功" }
      ]);
      setStatus("feedbackStatus", "反馈已提交。", "success");
    } catch (error) {
      setStatus("feedbackStatus", `提交失败：${error.message}`, "error");
    }
  });
}
