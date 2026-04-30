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

function inferStudentIdFromText(value) {
  const text = String(value || "").trim();
  if (!text) return "";
  const direct = text.match(/^S\d{4}$/i);
  if (direct) {
    return direct[0].toUpperCase();
  }
  const suffix = text.match(/(\d{4})$/);
  if (suffix) {
    return `S${suffix[1]}`;
  }
  return "";
}

function getCurrentStudentId(fallback = "S0101") {
  const session = loadSession();
  const fromSession = inferStudentIdFromText(session?.studentId || session?.username || "");
  return fromSession || fallback;
}

function fillStudentIdInput(inputId, fallback = "S0101") {
  const el = byId(inputId);
  if (!el) return;
  if (!el.value || /^S0*1$/i.test(el.value.trim())) {
    el.value = getCurrentStudentId(fallback);
  }
}

function getCurrentRole() {
  return loadSession()?.role || "";
}

function isPrivilegedRole(role = getCurrentRole()) {
  return role === "admin" || role === "manager";
}

function getRouteScope(pathname = window.location.pathname) {
  const page = pathname.split("/").pop() || "index.html";
  const studentOnly = new Set([
    "student.html",
    "today-recommend.html",
    "personal-report.html",
    "budget-health.html",
    "dish-feedback.html",
  ]);
  const adminOnly = new Set([
    "admin.html",
    "dashboard.html",
    "business-dashboard.html",
    "dish-analysis.html",
    "time-analysis.html",
    "association-analysis.html",
    "user-cluster.html",
    "sales-prediction.html",
    "preparation-suggestion.html",
  ]);
  if (studentOnly.has(page)) return "student";
  if (adminOnly.has(page)) return "admin";
  return "public";
}

function enforceRouteAccess() {
  const scope = getRouteScope();
  const role = getCurrentRole();
  const prefix = pageBasePrefix();
  if (scope === "public") return true;

  if (!role) {
    window.location.href = `${prefix}login.html`;
    return false;
  }

  if (scope === "student" && role !== "student") {
    window.location.href = isPrivilegedRole(role) ? `${prefix}admin.html` : `${prefix}login.html`;
    return false;
  }

  if (scope === "admin" && !isPrivilegedRole(role)) {
    window.location.href = `${prefix}student.html`;
    return false;
  }
  return true;
}

function pageBasePrefix(pathname = window.location.pathname) {
  return pathname.includes("/pages/") ? "../" : "./";
}

function applyRoleNavigation() {
  const role = getCurrentRole();
  const prefix = pageBasePrefix();
  qsa("a.nav-link, a.chip-link").forEach((link) => {
    const href = link.getAttribute("href") || "";
    if (!href) return;
    const target = href.split("/").pop();
    const targetScope = getRouteScope(target);
    if (role === "student" && targetScope === "admin") {
      link.style.display = "none";
    }
    if (isPrivilegedRole(role) && targetScope === "student") {
      link.style.display = "none";
    }
  });

  const logoutLinks = qsa("[data-action='logout']");
  logoutLinks.forEach((link) => link.addEventListener("click", (event) => {
    event.preventDefault();
    logout();
  }));

  const switchLinks = qsa("[data-action='home-by-role']");
  switchLinks.forEach((link) => {
    if (role === "student") link.setAttribute("href", `${prefix}student.html`);
    if (isPrivilegedRole(role)) link.setAttribute("href", `${prefix}admin.html`);
  });
}

if (typeof window !== "undefined") {
  const accessAllowed = enforceRouteAccess();
  if (accessAllowed) {
    applyRoleNavigation();
  }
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
