// Simple auth helper
const STORAGE_KEY = "skinbuild_auth";

export function saveLogin(token) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, ts: Date.now() }));
}

export function getToken() {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  return data?.token || null;
}

export function isLoggedInToday() {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || "null");
  if (!data?.ts) return false;
  const last = new Date(data.ts);
  const now = new Date();
  return (
    last.getFullYear() === now.getFullYear() &&
    last.getMonth() === now.getMonth() &&
    last.getDate() === now.getDate()
  );
}

export function requireLogin() {
  const token = getToken();
  if (!token || !isLoggedInToday()) {
    window.location.href = "./pages/login.html";
  }
}

/**
 * ✅ Fetch the logged-in user's profile
 */
export async function loadUserProfile() {
  const token = getToken();
  if (!token) {
    window.location.href = "./pages/login.html";
    return;
  }

  try {
    const res = await fetch("http://localhost:5000/api/users/profile", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (!res.ok) throw new Error("Unauthorized");
    const user = await res.json();

    // Inject user info dynamically
    document.getElementById("username").textContent = user.name || "User";
    document.getElementById("email").textContent = user.email || "—";
    if (document.getElementById("skinType"))
      document.getElementById("skinType").textContent = user.skinType || "Not set";
    if (document.getElementById("totalPurchases"))
      document.getElementById("totalPurchases").textContent = user.totalPurchases || 0;

  } catch (err) {
    console.error("Failed to load user:", err);
    window.location.href = "./pages/login.html";
  }
}

/**
 * ✅ Log out
 */
export function logout() {
  localStorage.removeItem(STORAGE_KEY);
  window.location.href = "./pages/login.html";
}
