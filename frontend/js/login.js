async function login() {
  const username = byId("username").value.trim();
  const password = byId("password").value.trim();
  const role = byId("role").value;

  if (!username) {
    setStatus("loginStatus", "请输入账号。", "error");
    return;
  }

  try {
    setStatus("loginStatus", "正在登录...");
    const user = await loginApi({ username, password, role });
    const session = {
      username,
      role: user.role || role,
      userId: user.userId || "",
      studentId: user.studentId || "",
      displayName: user.displayName || username
    };
    saveSession(session);
    setStatus("loginStatus", "登录成功，正在进入系统。", "success");

    const roleToPage = {
      student: "./student.html",
      admin: "./admin.html",
      manager: "./dashboard.html"
    };
    window.setTimeout(() => {
      window.location.href = roleToPage[role] || "./index.html";
    }, 350);
  } catch (error) {
    setStatus("loginStatus", `登录失败：${error.message}`, "error");
  }
}

function fillDemoAccount(role) {
  const mapping = {
    student: { username: "student0101", password: "123456" },
    admin: { username: "admin001", password: "123456" },
    manager: { username: "manager001", password: "123456" }
  };
  const current = mapping[role];
  byId("username").value = current.username;
  byId("password").value = current.password;
}

document.addEventListener("DOMContentLoaded", () => {
  fillDemoAccount(byId("role").value);
  byId("role").addEventListener("change", (event) => fillDemoAccount(event.target.value));
  byId("loginButton").addEventListener("click", login);
});
