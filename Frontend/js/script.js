/**
 * script.js
 * Common utilities shared by every page in the project.
 * Keep this file framework-agnostic (no page-specific logic) so it stays
 * safe to include everywhere, per the project's "reuse, don't duplicate"
 * rule.
 */

/**
 * Show a small toast notification in the top-right corner of the screen.
 * Any page can call window.showToast('Message', 'success' | 'error').
 * @param {string} message
 * @param {'success'|'error'} [type='success']
 * @param {number} [duration=3200] milliseconds before auto-dismiss
 */
function showToast(message, type = "success", duration = 3200) {
  let stack = document.querySelector(".toast-stack");
  if (!stack) {
    stack = document.createElement("div");
    stack.className = "toast-stack";
    document.body.appendChild(stack);
  }

  const toast = document.createElement("div");
  toast.className = `toast toast--${type} animate-toast-in`;
  toast.setAttribute("role", "status");
  toast.textContent = message;

  stack.appendChild(toast);

  window.setTimeout(() => {
    toast.style.transition = "opacity 0.25s ease";
    toast.style.opacity = "0";
    window.setTimeout(() => toast.remove(), 250);
  }, duration);
}
window.showToast = showToast;

/**
 * Fill any element with [data-current-year] with the current year.
 * Used in page footers across the site.
 */
function stampCurrentYear() {
  const targets = document.querySelectorAll("[data-current-year]");
  const year = new Date().getFullYear();
  targets.forEach((el) => {
    el.textContent = String(year);
  });
}

/**
 * Generic handler for links/buttons that point at pages which don't exist
 * yet (Privacy Policy, Terms & Conditions, Contact Support, etc). Any
 * element with [data-coming-soon] gets a toast instead of a dead link,
 * across every page, without each page re-implementing it.
 */
function wireComingSoonLinks() {
  document.addEventListener("click", (event) => {
    const trigger = event.target.closest("[data-coming-soon]");
    if (!trigger) return;
    event.preventDefault();
    const label = trigger.dataset.comingSoon || trigger.textContent.trim();
    showToast(`${label} isn't available yet — coming soon.`, "success");
  });
}

document.addEventListener("DOMContentLoaded", () => {
  stampCurrentYear();
  wireComingSoonLinks();
});

/**
 * Session helpers — store/read/clear the logged-in user's token, now that
 * login/register talk to a real backend and return a real JWT. Kept here
 * (rather than duplicated in auth.js and, later, dashboard.js) since any
 * page may need to check "is someone logged in?".
 */
const SESSION_TOKEN_KEY = "legalapp_token";
const SESSION_USER_KEY = "legalapp_user";

function setSession(token, user) {
  localStorage.setItem(SESSION_TOKEN_KEY, token);
  localStorage.setItem(SESSION_USER_KEY, JSON.stringify(user));
}

function getSession() {
  const token = localStorage.getItem(SESSION_TOKEN_KEY);
  const userRaw = localStorage.getItem(SESSION_USER_KEY);
  if (!token || !userRaw) return null;
  try {
    return { token, user: JSON.parse(userRaw) };
  } catch {
    return null;
  }
}

function clearSession() {
  localStorage.removeItem(SESSION_TOKEN_KEY);
  localStorage.removeItem(SESSION_USER_KEY);
}

window.setSession = setSession;
window.getSession = getSession;
window.clearSession = clearSession;