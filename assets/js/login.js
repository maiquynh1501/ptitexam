document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("user-login-form");
  if (!form) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const username = form.username.value.trim();
    const password = form.password.value.trim();

    if (!username || !password) {
      alert("Vui lòng nhập đầy đủ Tên đăng nhập và Mật khẩu.");
      return;
    }

    // Demo: không gọi backend, chỉ kiểm tra đơn giản rồi chuyển sang trang home
    window.location.href = "user-home.html";
  });
});

