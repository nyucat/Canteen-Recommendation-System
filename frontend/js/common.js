function byId(id) {
  return document.getElementById(id);
}

function qs(selector, root = document) {
  return root.querySelector(selector);
}

function qsa(selector, root = document) {
  return Array.from(root.querySelectorAll(selector));
}

function formatCurrency(value) {
  return `¥${Number(value || 0).toFixed(2)}`;
}

function formatPercent(value) {
  return `${Number(value || 0).toFixed(1)}%`;
}

function formatScore(value) {
  return Number(value || 0).toFixed(2);
}

function saveSession(data) {
  localStorage.setItem("canteen-user", JSON.stringify(data));
}

function loadSession() {
  try {
    return JSON.parse(localStorage.getItem("canteen-user") || "null");
  } catch (error) {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem("canteen-user");
}

function setStatus(targetId, message, type = "default") {
  const el = byId(targetId);
  if (!el) return;
  el.textContent = message || "";
  el.className = "status";
  if (type === "error") el.classList.add("is-error");
  if (type === "success") el.classList.add("is-success");
}

function renderMetricGrid(targetId, items) {
  const target = byId(targetId);
  if (!target) return;
  target.className = "metric-grid";
  target.innerHTML = items.map((item) => `
    <article class="metric-card">
      <div class="metric-label">${item.label}</div>
      <div class="metric-value">${item.value}</div>
      <div class="metric-note">${item.note || ""}</div>
    </article>
  `).join("");
}

function renderTagList(targetId, items) {
  const target = byId(targetId);
  if (!target) return;
  target.className = "tag-list";
  target.innerHTML = items.map((item) => `<span class="tag">${item}</span>`).join("");
}

function renderDishCards(targetId, items) {
  const target = byId(targetId);
  if (!target) return;
  if (!items || !items.length) {
    target.innerHTML = `<div class="empty-state">当前没有可展示的推荐结果。</div>`;
    return;
  }

  target.className = "list-card-grid";
  target.innerHTML = items.map((item) => `
    <article class="dish-card">
      <div class="button-row">
        <span class="status-pill">${item.scene || item.category || "推荐"}</span>
        <span class="price-pill">${formatCurrency(item.price)}</span>
      </div>
      <h3>${item.dishName}</h3>
      <div class="dish-meta">${item.canteen} · ${item.windowName}</div>
      <div class="dish-meta">推荐分 ${formatScore(item.score)} · ${item.tags.join(" / ")}</div>
      <p class="dish-reason">${item.reason}</p>
    </article>
  `).join("");
}

function renderInfoCards(targetId, items) {
  const target = byId(targetId);
  if (!target) return;
  target.className = "list-card-grid";
  target.innerHTML = items.map((item) => `
    <article class="info-card">
      <h3>${item.title}</h3>
      <p class="panel-subtitle">${item.description || ""}</p>
      ${item.extra || ""}
    </article>
  `).join("");
}

function renderBulletList(targetId, items) {
  const target = byId(targetId);
  if (!target) return;
  target.innerHTML = `<ul class="bullet-list">${items.map((item) => `<li>${item}</li>`).join("")}</ul>`;
}

function renderTable(targetId, columns, rows) {
  const target = byId(targetId);
  if (!target) return;
  const head = columns.map((column) => `<th>${column.label}</th>`).join("");
  const body = rows.map((row) => `
    <tr>
      ${columns.map((column) => `<td>${column.render ? column.render(row[column.key], row) : row[column.key]}</td>`).join("")}
    </tr>
  `).join("");
  target.innerHTML = `
    <div class="table-wrap">
      <table>
        <thead><tr>${head}</tr></thead>
        <tbody>${body}</tbody>
      </table>
    </div>
  `;
}

function renderTimeline(targetId, items) {
  const target = byId(targetId);
  if (!target) return;
  target.innerHTML = `<ol class="timeline">${items.map((item) => `<li>${item}</li>`).join("")}</ol>`;
}

function mountUserGreeting(targetId, fallbackText) {
  const target = byId(targetId);
  if (!target) return;
  const session = loadSession();
  target.textContent = session ? `${session.displayName}，欢迎回来` : fallbackText;
}

function logout() {
  clearSession();
  window.location.href = "./login.html";
}
