async function adminLogin() {
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value.trim();
  const errorBox = document.getElementById("error");

  errorBox.textContent = "";

  try {
    const res = await fetch("http://localhost:5000/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });

    const data = await res.json();

    if (!res.ok) {
      errorBox.textContent = data.message || "Login failed";
      return;
    }

    // Save token
    localStorage.setItem("adminToken", data.token);

    // Redirect to admin dashboard
    window.location.href = "./admin-dashboard.html";

  } catch (err) {
    console.error(err);
    errorBox.textContent = "Something went wrong";
  }
}
