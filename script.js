/* ==========================================================================
   QuickBite AI — script.js (shared across all pages)
   ========================================================================== */

/* ---------------- Theme toggle ---------------- */
(function initTheme() {
  const saved = localStorage.getItem("qb_theme") || "dark";
  document.documentElement.setAttribute("data-theme", saved);

  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.getElementById("themeToggle");
    if (!toggle) return;
    updateToggleIcon(saved);
    toggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme");
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("qb_theme", next);
      updateToggleIcon(next);
    });
  });

  function updateToggleIcon(theme) {
    const knob = document.querySelector("#themeToggle .knob");
    if (knob) knob.textContent = theme === "dark" ? "🌙" : "☀️";
  }
})();

/* ---------------- Mobile nav ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");
  if (hamburger && navLinks) {
    hamburger.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });
  }
});

/* ---------------- Loader overlay ---------------- */
document.addEventListener("DOMContentLoaded", () => {
  const loader = document.getElementById("loaderOverlay");
  if (loader) {
    setTimeout(() => loader.classList.add("hidden"), 700);
  }
});

/* ---------------- Toast notifications ---------------- */
function showToast(message, icon = "✅") {
  let container = document.querySelector(".toast-container");
  if (!container) {
    container = document.createElement("div");
    container.className = "toast-container";
    document.body.appendChild(container);
  }
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = `<span>${icon}</span><span>${message}</span>`;
  container.appendChild(toast);
  setTimeout(() => toast.remove(), 3000);
}

/* ---------------- LocalStorage helpers ---------------- */
const QB_STORE_KEY = "qb_meals_today";
const QB_HISTORY_KEY = "qb_history";
const QB_USER_KEY = "qb_user";

function qbGetTodayMeals() {
  try {
    return JSON.parse(localStorage.getItem(QB_STORE_KEY)) || [];
  } catch (e) {
    return [];
  }
}

function qbSaveTodayMeals(meals) {
  localStorage.setItem(QB_STORE_KEY, JSON.stringify(meals));
}

function qbGetHistory() {
  try {
    return JSON.parse(localStorage.getItem(QB_HISTORY_KEY)) || {};
  } catch (e) {
    return {};
  }
}

function qbSaveHistory(history) {
  localStorage.setItem(QB_HISTORY_KEY, JSON.stringify(history));
}

function qbTodayKey() {
  const d = new Date();
  return d.toISOString().split("T")[0];
}

/* Sync today's meals into history object under today's date */
function qbSyncHistory() {
  const meals = qbGetTodayMeals();
  const history = qbGetHistory();
  const totalCalories = meals.reduce((sum, m) => sum + m.calories, 0);
  history[qbTodayKey()] = {
    date: qbTodayKey(),
    meals: meals.map((m) => m.name),
    totalCalories,
  };
  qbSaveHistory(history);
}