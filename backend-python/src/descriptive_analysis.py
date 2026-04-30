from __future__ import annotations

import pandas as pd


def _period_from_hour(hour: int) -> str:
    if 6 <= hour < 10:
        return "breakfast"
    if 10 <= hour < 14:
        return "lunch"
    if 16 <= hour < 20:
        return "dinner"
    return "late_night"


def _period_label(period: str) -> str:
    labels = {
        "breakfast": "06:30-09:30",
        "lunch": "11:00-13:30",
        "dinner": "17:00-19:30",
        "late_night": "21:00-22:30",
    }
    return labels.get(period, period)


def _period_name_cn(period: str) -> str:
    names = {
        "breakfast": "早餐",
        "lunch": "午餐",
        "dinner": "晚餐",
        "late_night": "夜宵",
    }
    return names.get(period, period)


def add_time_features(df: pd.DataFrame) -> pd.DataFrame:
    data = df.copy()
    data["order_time"] = pd.to_datetime(data["order_time"], errors="coerce")
    data["hour"] = data["order_time"].dt.hour
    data["date"] = data["order_time"].dt.date
    data["period"] = data["hour"].map(_period_from_hour)
    return data


def _latest_month_slice(df: pd.DataFrame) -> pd.DataFrame:
    if df.empty:
        return df.copy()
    data = add_time_features(df)
    latest = data["order_time"].max()
    if pd.isna(latest):
        return data
    month_start = latest.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    return data[data["order_time"] >= month_start].copy()


def _student_month_slice(df: pd.DataFrame, student_id: str) -> pd.DataFrame:
    data = add_time_features(df)
    student_df = data[data["student_id"].astype(str) == str(student_id)].copy()
    if student_df.empty:
        return student_df
    latest = student_df["order_time"].max()
    month_start = latest.replace(day=1, hour=0, minute=0, second=0, microsecond=0)
    return student_df[student_df["order_time"] >= month_start].copy()


def dashboard_overview(df: pd.DataFrame) -> dict:
    if df.empty:
        return {
            "totalSales": 0.0,
            "orderCount": 0,
            "studentCount": 0,
            "avgAmount": 0.0,
            "topDish": "",
            "peakPeriod": "",
            "satisfaction": 0.0,
        }

    data = add_time_features(df)
    order_amount = data.groupby("order_id", as_index=False)["amount"].sum()
    top = top_dishes(data, 1)
    peak_period = (
        data.groupby("period", as_index=False)["order_id"]
        .nunique()
        .sort_values("order_id", ascending=False)
        .iloc[0]["period"]
    )
    return {
        "totalSales": round(float(data["amount"].sum()), 2),
        "orderCount": int(data["order_id"].nunique()),
        "studentCount": int(data["student_id"].nunique()),
        "avgAmount": round(float(order_amount["amount"].mean()), 2),
        "topDish": str(top.iloc[0]["dish_name"]) if not top.empty else "",
        "peakPeriod": _period_label(str(peak_period)),
        "satisfaction": round(float(data["rating"].mean() / 5.0 * 100.0), 1),
    }


def top_dishes(df: pd.DataFrame, n: int = 10) -> pd.DataFrame:
    if df.empty:
        return pd.DataFrame(columns=["dish_name", "sales_qty", "avg_rating", "order_count"])
    return (
        df.groupby("dish_name", as_index=False)
        .agg(
            sales_qty=("quantity", "sum"),
            avg_rating=("rating", "mean"),
            order_count=("order_id", "nunique"),
        )
        .sort_values(["sales_qty", "avg_rating"], ascending=False)
        .head(n)
        .reset_index(drop=True)
    )


def business_dashboard(df: pd.DataFrame) -> dict:
    data = _latest_month_slice(df)
    overview = dashboard_overview(data)

    canteen_sales = (
        data.groupby("canteen", as_index=False)["amount"]
        .sum()
        .sort_values("amount", ascending=False)
        .rename(columns={"canteen": "name", "amount": "value"})
    )

    hot_windows = (
        data.groupby(["canteen", "window"], as_index=False)
        .agg(
            sales=("amount", "sum"),
            orders=("order_id", "nunique"),
            avg_rating=("rating", "mean"),
        )
        .sort_values(["sales", "orders"], ascending=False)
        .head(3)
    )

    peak_period = (
        data.groupby("period", as_index=False)["order_id"]
        .nunique()
        .sort_values("order_id", ascending=False)
        .iloc[0]["period"]
        if not data.empty else "lunch"
    )
    top_canteen = canteen_sales.iloc[0]["name"] if not canteen_sales.empty else "暂无"
    top_window = hot_windows.iloc[0]["window"] if not hot_windows.empty else "暂无"

    return {
        "metrics": [
            {"label": "总销售额", "value": round(float(overview["totalSales"]), 2), "note": "按最新月份汇总"},
            {"label": "订单总量", "value": int(overview["orderCount"]), "note": f"高峰时段 {_period_label(str(peak_period))}"},
            {"label": "学生覆盖数", "value": int(overview["studentCount"]), "note": f"热度最高食堂 {top_canteen}"},
            {"label": "平均客单价", "value": round(float(overview["avgAmount"]), 2), "note": f"满意度 {overview['satisfaction']}%"},
        ],
        "canteenSales": canteen_sales.to_dict(orient="records"),
        "hotWindows": [
            {
                "window": f"{row['canteen']}·{row['window']}",
                "sales": round(float(row["sales"]), 2),
                "orders": int(row["orders"]),
                "conversion": f"平均评分 {round(float(row['avg_rating']), 2)}",
            }
            for _, row in hot_windows.iterrows()
        ],
        "insights": [
            f"{top_canteen} 是当前销售额最高的食堂，适合优先安排核心供给和高峰排班。",
            f"{top_window} 是最热窗口，建议围绕该窗口的高销量菜品做套餐和补货策略。",
            f"{_period_label(str(peak_period))} 是全局订单峰值时段，适合增加快取商品和分流窗口。",
        ],
    }


def personal_report(df: pd.DataFrame, student_id: str) -> dict:
    data = _student_month_slice(df, student_id)
    if data.empty:
        return {
            "studentId": student_id,
            "monthlySpend": 0.0,
            "monthlyOrders": 0,
            "avgOrder": 0.0,
            "budgetUsage": 0,
            "favoriteCanteen": "暂无",
            "favoriteCategory": "暂无",
            "timeShare": [],
            "habits": ["暂无该学生的消费数据。"],
        }

    order_amount = data.groupby("order_id", as_index=False)["amount"].sum()
    total_spend = float(order_amount["amount"].sum())
    monthly_orders = int(data["order_id"].nunique())
    avg_order = float(order_amount["amount"].mean()) if monthly_orders else 0.0
    estimated_budget = max(total_spend * 1.15, 300.0)

    favorite_canteen = (
        data.groupby("canteen", as_index=False)["order_id"]
        .nunique()
        .sort_values("order_id", ascending=False)
        .iloc[0]["canteen"]
    )
    favorite_category = (
        data.groupby("category", as_index=False)["quantity"]
        .sum()
        .sort_values("quantity", ascending=False)
        .iloc[0]["category"]
    )
    period_share = data.groupby("period", as_index=False)["order_id"].nunique().rename(columns={"order_id": "count"})
    period_share["value"] = (period_share["count"] / max(period_share["count"].sum(), 1) * 100).round(1)

    habits = [
        f"你本月共消费 {monthly_orders} 次，平均客单价约 {round(avg_order, 2)} 元。",
        f"最常去的是 {favorite_canteen}，偏好品类集中在 {favorite_category}。",
        _top_period_sentence(period_share),
    ]

    return {
        "studentId": student_id,
        "monthlySpend": round(total_spend, 2),
        "monthlyOrders": monthly_orders,
        "avgOrder": round(avg_order, 2),
        "budgetUsage": int(round(total_spend / estimated_budget * 100)),
        "favoriteCanteen": str(favorite_canteen),
        "favoriteCategory": str(favorite_category),
        "timeShare": [
            {"name": _period_name_cn(str(row["period"])), "value": float(row["value"])}
            for _, row in period_share.iterrows()
        ],
        "habits": habits,
    }


def budget_health(df: pd.DataFrame, student_id: str) -> dict:
    data = _student_month_slice(df, student_id)
    if data.empty:
        return {
            "studentId": student_id,
            "budget": 300.0,
            "spent": 0.0,
            "healthyChoiceRate": 0.0,
            "vegRate": 0.0,
            "sugaryDrinkRate": 0.0,
            "suggestions": ["暂无预算与健康分析数据。"],
        }

    order_amount = data.groupby("order_id", as_index=False)["amount"].sum()
    spent = float(order_amount["amount"].sum())
    budget = max(spent * 1.15, 300.0)

    healthy_mask = data["category"].astype(str).str.contains("素|汤|轻食|粥|沙拉", regex=True)
    veg_mask = data["dish_name"].astype(str).str.contains("青菜|生菜|白菜|西兰花|番茄|黄瓜|豆腐|时蔬", regex=True)
    sugary_mask = data["dish_name"].astype(str).str.contains("奶茶|可乐|雪碧|果汁|饮料|柠檬茶", regex=True)

    healthy_choice_rate = round(float(healthy_mask.mean() * 100), 1)
    veg_rate = round(float(veg_mask.mean() * 100), 1)
    sugary_drink_rate = round(float(sugary_mask.mean() * 100), 1)
    remaining = budget - spent

    suggestions = [
        f"本月预算约 {round(budget, 2)} 元，当前已消费 {round(spent, 2)} 元，剩余 {round(remaining, 2)} 元。",
        "蔬菜与轻食占比偏低，建议在午餐或晚餐中增加一份蔬菜或汤类搭配。"
        if veg_rate < 25 else
        "蔬菜摄入表现较好，可以继续保持当前搭配结构。",
        "含糖饮品占比偏高，建议减少奶茶和甜饮，优先选择豆浆或无糖饮品。"
        if sugary_drink_rate > 20 else
        "含糖饮品比例控制较好，整体饮品结构比较健康。",
    ]

    return {
        "studentId": student_id,
        "budget": round(budget, 2),
        "spent": round(spent, 2),
        "healthyChoiceRate": healthy_choice_rate,
        "vegRate": veg_rate,
        "sugaryDrinkRate": sugary_drink_rate,
        "suggestions": suggestions,
    }


def dish_analysis(df: pd.DataFrame, n: int = 10) -> list[dict]:
    data = _latest_month_slice(df)
    if data.empty:
        return []

    top = (
        data.groupby("dish_name", as_index=False)
        .agg(
            sales=("quantity", "sum"),
            rating=("rating", "mean"),
            gross=("amount", "sum"),
            order_count=("order_id", "nunique"),
        )
        .sort_values(["sales", "gross"], ascending=False)
        .head(n)
    )
    top["repurchase"] = ((top["order_count"] / max(data["order_id"].nunique(), 1)) * 100).round(1)
    top["tag"] = top.apply(_dish_tag, axis=1)
    top["rating"] = top["rating"].round(2)
    top["gross"] = top["gross"].round(2)
    return top[["dish_name", "sales", "rating", "repurchase", "gross", "tag"]].rename(
        columns={"dish_name": "dishName"}
    ).to_dict(orient="records")


def time_analysis(df: pd.DataFrame) -> dict:
    data = _latest_month_slice(df)
    if data.empty:
        return {"periods": [], "suggestions": ["暂无时段分析数据。"]}

    period_orders = (
        data.groupby("period", as_index=False)["order_id"]
        .nunique()
        .rename(columns={"order_id": "count"})
        .sort_values("count", ascending=False)
    )
    total = max(period_orders["count"].sum(), 1)
    periods = [
        {"name": _period_label(str(row["period"])), "value": round(float(row["count"] / total * 100), 1)}
        for _, row in period_orders.iterrows()
    ]
    peak_period = period_orders.iloc[0]["period"]
    return {
        "periods": periods,
        "suggestions": [
            f"{_period_label(str(peak_period))} 是当前订单最高峰，建议增加快取窗口和高翻台主食供给。",
            "早餐时段适合主推豆浆、包点、粥类等高频联购商品。",
            "夜宵时段建议优先备货出餐快、浪费风险低的炒饭和饮品。",
        ],
    }


def student_directory(df: pd.DataFrame, n: int = 200) -> list[dict]:
    data = add_time_features(df)
    if data.empty:
        return []

    order_amount = (
        data.groupby(["student_id", "order_id"], as_index=False)["amount"]
        .sum()
        .groupby("student_id", as_index=False)
        .agg(totalSpend=("amount", "sum"), orderCount=("order_id", "count"))
    )
    preference = (
        data.groupby(["student_id", "canteen"], as_index=False)["order_id"]
        .nunique()
        .sort_values(["student_id", "order_id"], ascending=[True, False])
        .drop_duplicates("student_id")
        .rename(columns={"canteen": "favoriteCanteen"})
    )
    category = (
        data.groupby(["student_id", "category"], as_index=False)["quantity"]
        .sum()
        .sort_values(["student_id", "quantity"], ascending=[True, False])
        .drop_duplicates("student_id")
        .rename(columns={"category": "favoriteCategory"})
    )
    latest = (
        data.groupby("student_id", as_index=False)["order_time"]
        .max()
        .rename(columns={"order_time": "lastOrderTime"})
    )
    rating = (
        data.groupby("student_id", as_index=False)["rating"]
        .mean()
        .rename(columns={"rating": "avgRating"})
    )

    merged = (
        order_amount
        .merge(preference[["student_id", "favoriteCanteen"]], on="student_id", how="left")
        .merge(category[["student_id", "favoriteCategory"]], on="student_id", how="left")
        .merge(latest, on="student_id", how="left")
        .merge(rating, on="student_id", how="left")
        .sort_values(["totalSpend", "orderCount"], ascending=False)
        .head(n)
        .copy()
    )
    merged["avgOrder"] = (merged["totalSpend"] / merged["orderCount"].replace(0, 1)).round(2)
    merged["avgRating"] = merged["avgRating"].round(2)
    merged["lastOrderTime"] = pd.to_datetime(merged["lastOrderTime"], errors="coerce").dt.strftime("%Y-%m-%d %H:%M")
    return merged.rename(columns={"student_id": "studentId"}).to_dict(orient="records")


def _top_period_sentence(period_share: pd.DataFrame) -> str:
    if period_share.empty:
        return "暂无明显时段偏好。"
    row = period_share.sort_values("count", ascending=False).iloc[0]
    return f"你的消费高峰集中在{_period_name_cn(str(row['period']))}，占本月主要消费时段。"


def _dish_tag(row: pd.Series) -> str:
    if float(row["rating"]) >= 4.5 and float(row["sales"]) >= 100:
        return "招牌热销"
    if float(row["rating"]) >= 4.5:
        return "口碑潜力"
    if float(row["sales"]) >= 100:
        return "稳步增长"
    return "持续观察"
