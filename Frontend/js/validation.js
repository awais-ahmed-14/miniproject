/**
 * validation.js
 * Reusable, framework-free form validators shared by every form in the
 * project (login now; register and settings later). Keeping validators
 * here means auth.js and future dashboard forms never re-implement the
 * same regex/rules twice.
 */

const Validators = {
  /** @param {string} value */
  required(value) {
    return String(value ?? "").trim().length > 0;
  },

  /** @param {string} value */
  email(value) {
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return pattern.test(String(value ?? "").trim());
  },

  /**
   * @param {string} value
   * @param {number} min
   */
  minLength(value, min) {
    return String(value ?? "").trim().length >= min;
  },

  /**
   * Checks two values are identical — used for "confirm password" fields.
   * @param {string} value
   * @param {string} other
   */
  match(value, other) {
    return String(value ?? "") === String(other ?? "");
  },
};

/**
 * Attach a live error state to a .field wrapper element.
 * @param {HTMLElement} fieldEl - element with class "field"
 * @param {string} message - error copy to display; empty string clears it
 */
function setFieldError(fieldEl, message) {
  const errorEl = fieldEl.querySelector(".field__error");
  if (message) {
    fieldEl.classList.add("field--error");
    if (errorEl) errorEl.textContent = message;
  } else {
    fieldEl.classList.remove("field--error");
    if (errorEl) errorEl.textContent = "";
  }
}

window.Validators = Validators;
window.setFieldError = setFieldError;