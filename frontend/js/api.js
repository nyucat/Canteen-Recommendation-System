const API_BASE = "http://127.0.0.1:8080";

const demoStore = {
  overview: {
    totalSales: 23560.5,
    orderCount: 1850,
    studentCount: 620,
    avgAmount: 12.73,
    topDish: "黄焖鸡米饭",
    peakPeriod: "11:30-12:30",
    satisfaction: 92.4
  },
  businessDashboard: {
    metrics: [
      { label: "今日销售额", value: 8612, note: "较上周同期 +8.6%" },
      { label: "订单总量", value: 726, note: "午餐贡献 48%" },
      { label: "客单价", value: 11.86, note: "价格带稳定" },
      { label: "满意度", value: 92.4, note: "反馈文本正向占比高" }
    ],
    canteenSales: [
      { name: "一食堂", value: 3610 },
      { name: "二食堂", value: 2740 },
      { name: "清真餐厅", value: 1180 },
      { name: "夜宵档口", value: 1082 }
    ],
    hotWindows: [
      { window: "简餐档", sales: 1320, orders: 111, conversion: "复购率 62%" },
      { window: "面食档", sales: 1180, orders: 105, conversion: "高峰等待 7 分钟" },
      { window: "轻食档", sales: 960, orders: 88, conversion: "女生用户偏好高" }
    ],
    insights: [
      "午餐高峰集中在 11:40 至 12:20，建议一食堂加开 1 个快取窗口。",
      "低油轻食套餐近 7 天销量提升明显，健康型标签成为新增长点。",
      "夜宵档口订单量虽然不高，但饮品联购率达到 41%，适合做组合套餐。"
    ]
  },
  recommendations: [
    { dishName: "黄焖鸡米饭", price: 13, score: 0.92, scene: "午餐优先", canteen: "一食堂", windowName: "简餐档", tags: ["高复购", "饱腹感强"], reason: "符合 15 元预算，近期在午餐时段复购率高，且与你的主食型偏好匹配。" },
    { dishName: "番茄牛腩面", price: 14, score: 0.89, scene: "热度上升", canteen: "二食堂", windowName: "面食档", tags: ["暖胃", "评分高"], reason: "近 3 天评分稳定在 4.7 分以上，适合今天的午餐时段选择。" },
    { dishName: "香菇鸡腿饭", price: 12, score: 0.87, scene: "预算友好", canteen: "一食堂", windowName: "快餐档", tags: ["价格稳", "出餐快"], reason: "出餐速度快、价格稳定，适合上课间隙快速就餐。" },
    { dishName: "清炒时蔬配藜麦饭", price: 11, score: 0.84, scene: "轻负担", canteen: "轻食吧", windowName: "健康窗口", tags: ["低脂", "膳食纤维"], reason: "如果你想吃得轻一些，这是健康标签最高、热量控制最好的组合。" },
    { dishName: "麻辣香锅小份", price: 15, score: 0.83, scene: "偏辣推荐", canteen: "二食堂", windowName: "川味档", tags: ["偏辣", "组合灵活"], reason: "与你常选的微辣口味接近，而且能和饮品产生较强联购。" },
    { dishName: "红豆豆浆套餐", price: 8, score: 0.81, scene: "早餐备选", canteen: "一食堂", windowName: "早餐档", tags: ["高频联购", "早餐"], reason: "如果切换到早餐场景，这组搭配最稳定，也最符合价格敏感型学生偏好。" }
  ],
  personalReport: {
    monthlySpend: 648.5,
    monthlyOrders: 52,
    avgOrder: 12.47,
    budgetUsage: 86,
    favoriteCanteen: "一食堂",
    favoriteCategory: "米饭套餐",
    timeShare: [
      { name: "早餐", value: 18 },
      { name: "午餐", value: 46 },
      { name: "晚餐", value: 28 },
      { name: "夜宵", value: 8 }
    ],
    habits: [
      "你的消费重心在午餐，主打高效率、饱腹型选择。",
      "本月轻食和汤面的选择次数上升，说明你开始关注健康和口味平衡。",
      "夜宵消费比例控制在 10% 以内，整体消费结构比较健康。"
    ]
  },
  budgetHealth: {
    budget: 750,
    spent: 648.5,
    healthyChoiceRate: 63,
    vegRate: 28,
    sugaryDrinkRate: 14,
    suggestions: [
      "本月预算剩余充足，接下来 5 天建议把日均控制在 20 元以内。",
      "蔬菜摄入占比略低，建议每周至少增加 3 次素菜或汤类搭配。",
      "含糖饮品消费比例较低，整体健康表现不错，可继续保持。"
    ]
  },
  dishAnalysis: [
    { dishName: "黄焖鸡米饭", sales: 320, rating: 4.8, repurchase: 68, gross: 4160, tag: "招牌热销" },
    { dishName: "番茄牛腩面", sales: 266, rating: 4.7, repurchase: 61, gross: 3724, tag: "稳步增长" },
    { dishName: "麻辣香锅", sales: 189, rating: 4.4, repurchase: 49, gross: 2835, tag: "波动较大" },
    { dishName: "清炒时蔬配藜麦饭", sales: 141, rating: 4.9, repurchase: 56, gross: 1551, tag: "口碑潜力" }
  ],
  timeAnalysis: {
    periods: [
      { name: "06:30-08:30", value: 16 },
      { name: "11:00-13:00", value: 48 },
      { name: "17:00-19:00", value: 28 },
      { name: "21:00-22:30", value: 8 }
    ],
    suggestions: [
      "午餐仍然是绝对高峰，适合增配高翻台的简餐和快取商品。",
      "晚餐时段面食与轻食的需求更平衡，适合做双窗口组合分流。",
      "夜宵时段建议主推出餐快、备货轻的炒饭和饮品。"
    ]
  },
  associationRules: [
    { antecedent: "包子", consequent: "豆浆", support: 0.18, confidence: 0.72, lift: 1.45 },
    { antecedent: "米饭", consequent: "紫菜蛋花汤", support: 0.15, confidence: 0.58, lift: 1.24 },
    { antecedent: "麻辣香锅", consequent: "酸梅汤", support: 0.11, confidence: 0.51, lift: 1.34 },
    { antecedent: "鸡腿饭", consequent: "卤蛋", support: 0.09, confidence: 0.47, lift: 1.29 }
  ],
  userClusters: [
    { cluster: "高频刚需型", ratio: 31, profile: "消费次数高，客单价中等，偏好快餐与早餐组合。", strategy: "主推日常套餐和早餐联购。" },
    { cluster: "低频高消费型", ratio: 18, profile: "到店次数少，但单次金额高，更接受精品窗口。", strategy: "主推品质套餐和新品尝鲜。" },
    { cluster: "价格敏感型", ratio: 27, profile: "偏好 10 元以内单品，促销敏感度高。", strategy: "适合优惠券、满减和组合餐。" },
    { cluster: "健康偏好型", ratio: 24, profile: "轻食、素菜、汤类选择多，晚餐控制较明显。", strategy: "主推健康标签与营养建议。" }
  ],
  salesPrediction: {
    dishName: "黄焖鸡米饭",
    predictDate: "2026-05-01",
    days: [
      { date: "05-01", predictSales: 180 },
      { date: "05-02", predictSales: 192 },
      { date: "05-03", predictSales: 176 },
      { date: "05-04", predictSales: 205 },
      { date: "05-05", predictSales: 214 },
      { date: "05-06", predictSales: 208 },
      { date: "05-07", predictSales: 198 }
    ],
    riskLevel: "缺货风险较高",
    suggestion: "建议在周一至周三额外准备 10% 安全库存。"
  },
  preparationSuggestion: [
    { dishName: "黄焖鸡米饭", predictSales: 180, suggestedQuantity: 200, riskLevel: "缺货风险较高", suggestion: "增加备餐" },
    { dishName: "紫菜蛋花汤", predictSales: 90, suggestedQuantity: 100, riskLevel: "正常", suggestion: "保持供应" },
    { dishName: "炸鸡排", predictSales: 45, suggestedQuantity: 40, riskLevel: "浪费风险较高", suggestion: "减少备餐" },
    { dishName: "绿豆汤", predictSales: 120, suggestedQuantity: 130, riskLevel: "正常", suggestion: "午餐前补货" }
  ]
};

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const text = await response.text();
  let payload;
  try {
    payload = JSON.parse(text);
  } catch (error) {
    throw new Error(`接口未返回 JSON: ${text}`);
  }

  if (!response.ok) {
    throw new Error(payload.message || `HTTP ${response.status}`);
  }

  if (payload && typeof payload === "object" && "code" in payload) {
    if (payload.code !== 0 && payload.code !== 200) {
      throw new Error(payload.message || "接口调用失败");
    }
    return payload.data;
  }

  return payload;
}

async function withFallback(remoteCall, fallbackValue) {
  try {
    return await remoteCall();
  } catch (error) {
    return typeof fallbackValue === "function" ? fallbackValue(error) : fallbackValue;
  }
}

async function loginApi(payload) {
  return withFallback(
    () => request("/api/users/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload)
    }),
    {
      userId: payload.role === "student" ? 101 : 1,
      role: payload.role,
      studentId: payload.role === "student" ? (inferStudentIdFromText(payload.username) || "S0101") : "",
      displayName: payload.username || (payload.role === "student" ? "示例同学" : "示例管理员")
    }
  );
}

async function getDashboardOverview() {
  return withFallback(async () => {
    const data = await request("/api/dashboard/overview");
    return {
      totalSales: Number(data.totalSales || 0),
      orderCount: Number(data.orderCount || 0),
      studentCount: Number(data.studentCount || 0),
      avgAmount: Number(data.avgAmount || 0),
      topDish: data.topDish || demoStore.overview.topDish,
      peakPeriod: data.peakPeriod || demoStore.overview.peakPeriod,
      satisfaction: Number(data.satisfaction || demoStore.overview.satisfaction)
    };
  }, demoStore.overview);
}

async function getBusinessDashboard() {
  return withFallback(async () => {
    return await request("/api/dashboard/business");
  }, demoStore.businessDashboard);
}

async function getTodayRecommend(filters = {}) {
  const params = new URLSearchParams({
    studentId: filters.studentId || "S0101",
    topN: String(filters.topN || 6)
  });
  return withFallback(async () => {
    const data = await request(`/api/recommend?${params.toString()}`);
    const recommendations = Array.isArray(data.recommendations) ? data.recommendations : [];
    return recommendations.map((item, index) => ({
      dishName: item.dish_name || item.dishName || `推荐菜品 ${index + 1}`,
      price: Number(item.price || 0),
      score: Number(item.score || 0),
      scene: filters.mealTime || "智能推荐",
      canteen: filters.canteen || "待后端补充",
      windowName: item.window_name || item.windowName || "待后端补充",
      tags: [filters.taste || "口味匹配", `Top ${index + 1}`],
      reason: item.reason || "符合当前推荐规则"
    }));
  }, demoStore.recommendations);
}

async function getPersonalReport(studentId = "S0101") {
  return withFallback(() => request(`/api/analysis/personal-report?studentId=${encodeURIComponent(studentId)}`), demoStore.personalReport);
}

async function getBudgetHealth(studentId = "S0101") {
  return withFallback(() => request(`/api/analysis/budget-health?studentId=${encodeURIComponent(studentId)}`), demoStore.budgetHealth);
}

async function getDishAnalysis() {
  return withFallback(() => request("/api/analysis/dish-analysis"), demoStore.dishAnalysis);
}

async function getTimeAnalysis() {
  return withFallback(() => request("/api/analysis/time-analysis"), demoStore.timeAnalysis);
}

async function getAssociationAnalysis() {
  return withFallback(async () => {
    const data = await request("/api/analysis/association");
    return Array.isArray(data.rules) ? data.rules.map((item) => ({
      antecedent: item.antecedent,
      consequent: item.consequent,
      support: Number(item.support || 0),
      confidence: Number(item.confidence || 0),
      lift: Number(item.lift || 0)
    })) : [];
  }, demoStore.associationRules);
}

async function getUserClusters(studentId = "S0101", nClusters = 4) {
  return withFallback(async () => {
    const data = await request(`/api/analysis/user-cluster?studentId=${encodeURIComponent(studentId)}&nClusters=${encodeURIComponent(nClusters)}`);
    if (Array.isArray(data)) {
      return { studentId, currentCluster: null, clusters: data };
    }
    return {
      studentId: data.student_id || studentId,
      currentCluster: data.current_cluster,
      clusters: Array.isArray(data.clusters) ? data.clusters : []
    };
  }, { studentId, currentCluster: null, clusters: demoStore.userClusters });
}

async function getAllStudents() {
  return withFallback(async () => {
    return await request("/api/users");
  }, [
    {
      studentId: "S0101",
      totalSpend: 648.5,
      orderCount: 52,
      avgOrder: 12.47,
      favoriteCanteen: "二食堂",
      favoriteCategory: "主食",
      lastOrderTime: "2026-04-06 18:26",
      avgRating: 4.35
    }
  ]);
}

async function getSalesPrediction(dishName = "黄焖鸡米饭", days = 7) {
  return withFallback(
    async () => {
      const data = await request(`/api/prediction/sales?dishName=${encodeURIComponent(dishName)}&days=${encodeURIComponent(days)}`);
      const series = Array.isArray(data.series) ? data.series : [];
      const normalizedSeries = series.map((item) => ({
        date: item.date,
        dishName: item.dish_name || item.dishName || dishName,
        predictSales: Number(item.predict_sales || item.predictSales || 0),
        suggestedQuantity: Number(item.suggested_quantity || item.suggestedQuantity || 0),
        riskLevel: item.risk_level || item.riskLevel || "normal",
        suggestion: item.suggestion || "keep stable"
      }));
      const salesValues = normalizedSeries.map((item) => item.predictSales);
      return {
        dishName: data.dish_name || dishName,
        predictDate: normalizedSeries[0]?.date || "",
        days: normalizedSeries,
        riskLevel: normalizedSeries.find((item) => item.riskLevel === "high") ? "high" : (normalizedSeries[0]?.riskLevel || "normal"),
        suggestion: normalizedSeries[0]?.suggestion || "keep stable",
        maxSales: salesValues.length ? Math.max(...salesValues) : 0,
        minSales: salesValues.length ? Math.min(...salesValues) : 0
      };
    },
    {
      ...demoStore.salesPrediction,
      dishName,
      days: demoStore.salesPrediction.days.slice(0, days),
      maxSales: Math.max(...demoStore.salesPrediction.days.slice(0, days).map((item) => item.predictSales)),
      minSales: Math.min(...demoStore.salesPrediction.days.slice(0, days).map((item) => item.predictSales))
    }
  );
}

async function getPreparationSuggestion(dishName = "黄焖鸡米饭", days = 7) {
  return withFallback(async () => {
    return await request(`/api/prediction/preparation-suggestion?dishName=${encodeURIComponent(dishName)}&days=${encodeURIComponent(days)}`);
  }, demoStore.preparationSuggestion);
}

async function submitFeedback(payload) {
  const javaPayload = {
    studentId: payload.studentId,
    dishName: payload.dishName,
    score: Number(payload.score || payload.tasteScore || 5),
    comment: payload.comment || ""
  };
  return withFallback(
    () => request("/api/feedback", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(javaPayload)
    }),
    {
      success: true,
      submittedAt: new Date().toLocaleString("zh-CN"),
      echo: javaPayload
    }
  );
}
