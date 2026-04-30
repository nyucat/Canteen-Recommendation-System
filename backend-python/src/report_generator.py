from __future__ import annotations

from datetime import datetime


def generate_report_markdown(overview: dict, top_dish: str, note: str) -> str:
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    return f"""# Canteen BI Report\n\nGenerated: {ts}\n\n## Overview\n- Total Sales: {overview.get('totalSales', 0)}\n- Order Count: {overview.get('orderCount', 0)}\n- Student Count: {overview.get('studentCount', 0)}\n- Avg Amount: {overview.get('avgAmount', 0)}\n\n## Top Dish\n- {top_dish}\n\n## Notes\n- {note}\n"""
