const chartPalette = ["#0d7a72", "#ee6c4d", "#e9b44c", "#457b9d", "#7a9e7e", "#9d4f6c"];

function renderBarChart(targetId, items, valueKey, labelKey = "name", formatter = (value) => value) {
  const target = byId(targetId);
  if (!target) return;
  const maxValue = Math.max(...items.map((item) => Number(item[valueKey] || 0)), 1);
  target.className = "bar-chart";
  target.innerHTML = items.map((item) => {
    const width = (Number(item[valueKey] || 0) / maxValue) * 100;
    return `
      <div class="bar-row">
        <div>${item[labelKey]}</div>
        <div class="bar-track"><div class="bar-fill" style="width:${width}%"></div></div>
        <div>${formatter(item[valueKey])}</div>
      </div>
    `;
  }).join("");
}

function renderLegendList(targetId, items, labelKey = "name", valueKey = "value", formatter = (value) => value) {
  const target = byId(targetId);
  if (!target) return;
  target.className = "donut-legend";
  target.innerHTML = items.map((item, index) => `
    <div class="legend-item">
      <div class="legend-left">
        <span class="legend-dot" style="background:${chartPalette[index % chartPalette.length]}"></span>
        <span>${item[labelKey]}</span>
      </div>
      <strong>${formatter(item[valueKey])}</strong>
    </div>
  `).join("");
}
