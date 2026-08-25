/**
 * auth.js
 * Handles interactive behaviour for both auth pages, each guarded so it
 * only runs on the page that actually has the matching markup:
 *
 *  - login.html: opening the role-specific sign-in modal from a role card,
 *    field validation inside that modal, password visibility toggle, the
 *    (mocked) submit flow via api.js, and the "Continue with Google" button.
 *  - register.html: the sign-up form's field validation, password/confirm
 *    visibility toggles, role selection, and the (mocked) submit flow.
 *
 * Kept as one file (rather than a separate register.js) to match the
 * project's fixed folder structure and "reuse, don't duplicate" rule.
 */

document.addEventListener("DOMContentLoaded", () => {
  const overlay = document.getElementById("signin-modal");
  if (!overlay) return; // not on the login page, nothing to do

  const modalCard = overlay.querySelector(".modal-card");
  const closeButton = document.getElementById("modal-close");
  const roleBadge = document.getElementById("modal-role-badge");
  const modalTitle = document.getElementById("modal-title");
  const form = document.getElementById("login-form");
  const roleInput = document.getElementById("role-input");

  const emailField = document.getElementById("email-field");
  const emailInput = document.getElementById("email");
  const passwordField = document.getElementById("password-field");
  const passwordInput = document.getElementById("password");
  const passwordToggle = document.getElementById("password-toggle");
  const submitButton = document.getElementById("login-submit");
  const banner = document.getElementById("form-banner");

  const roleLabels = {
    client: "Client",
    lawyer: "Lawyer",
    admin: "Admin",
  };

  let lastFocusedTrigger = null;

  document.querySelectorAll("[data-role-trigger]").forEach((button) => {
    button.addEventListener("click", () => {
      openModal(button.dataset.roleTrigger, button);
    });
  });

  function openModal(role, triggerEl) {
    lastFocusedTrigger = triggerEl || null;
    roleInput.value = role;
    roleBadge.textContent = `Signing in as ${roleLabels[role] || role}`;
    modalTitle.textContent = `Sign in as ${roleLabels[role] || role}`;
    resetForm();
    overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";
    window.setTimeout(() => emailInput.focus(), 50);
  }

  function closeModal() {
    overlay.classList.remove("is-open");
    document.body.style.overflow = "";
    if (lastFocusedTrigger) lastFocusedTrigger.focus();
  }

  closeButton.addEventListener("click", closeModal);

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.classList.contains("is-open")) {
      closeModal();
    }
  });

  passwordToggle.addEventListener("click", () => {
    const isHidden = passwordInput.type === "password";
    passwordInput.type = isHidden ? "text" : "password";
    passwordToggle.textContent = isHidden ? "Hide" : "Show";
    passwordToggle.setAttribute("aria-pressed", String(isHidden));
  });

  emailInput.addEventListener("blur", () => validateEmail());
  passwordInput.addEventListener("blur", () => validatePassword());
  emailInput.addEventListener("input", () => {
    if (emailField.classList.contains("field--error")) validateEmail();
  });
  passwordInput.addEventListener("input", () => {
    if (passwordField.classList.contains("field--error")) validatePassword();
  });

  function validateEmail() {
    if (!Validators.required(emailInput.value)) {
      setFieldError(emailField, "Enter your email address.");
      return false;
    }
    if (!Validators.email(emailInput.value)) {
      setFieldError(emailField, "Enter a valid email address.");
      return false;
    }
    setFieldError(emailField, "");
    return true;
  }

  function validatePassword() {
    if (!Validators.required(passwordInput.value)) {
      setFieldError(passwordField, "Enter your password.");
      return false;
    }
    if (!Validators.minLength(passwordInput.value, 6)) {
      setFieldError(passwordField, "Password must be at least 6 characters.");
      return false;
    }
    setFieldError(passwordField, "");
    return true;
  }

  function hideBanner() {
    banner.classList.remove("is-visible", "form-banner--error", "form-banner--success");
  }

  function showBanner(message, type) {
    banner.textContent = message;
    banner.classList.add("is-visible", `form-banner--${type}`);
  }

  function resetForm() {
    form.reset();
    hideBanner();
    setFieldError(emailField, "");
    setFieldError(passwordField, "");
    passwordInput.type = "password";
    passwordToggle.textContent = "Show";
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideBanner();

    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();

    if (!isEmailValid || !isPasswordValid) {
      showBanner("Please fix the highlighted fields before continuing.", "error");
      return;
    }

    setLoading(true);

    try {
      const { token, user } = await window.api.loginUser({
        email: emailInput.value.trim(),
        password: passwordInput.value,
        role: roleInput.value,
      });

      window.setSession(token, user);
      showBanner(`Welcome back, ${user.name}. Sign-in verified.`, "success");
      showToast(`Signed in as ${roleLabels[user.role] || user.role}.`, "success");

      // NOTE: Dashboard pages and real session handling aren't built yet.
      // Once dashboard pages exist, redirect here based on user.role, e.g.:
      //   window.location.href = `${user.role}-dashboard.html`;
    } catch (err) {
      showBanner(err.message || "Something went wrong. Please try again.", "error");
      showToast("Sign-in failed.", "error");
    } finally {
      setLoading(false);
    }
  });

  function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle("is-loading", isLoading);
  }

  const googleButton = document.getElementById("google-signin");
  if (googleButton) {
    googleButton.addEventListener("click", () => {
      showToast("Google sign-in isn't connected yet in this demo.", "success");
    });
  }
});

/* ===========================================================================
   Register page (register.html)
   =========================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  const registerForm = document.getElementById("register-form");
  if (!registerForm) return; // not on the register page, nothing to do

  const nameField = document.getElementById("name-field");
  const nameInput = document.getElementById("name");
  const emailField = document.getElementById("reg-email-field");
  const emailInput = document.getElementById("reg-email");
  const passwordField = document.getElementById("reg-password-field");
  const passwordInput = document.getElementById("reg-password");
  const passwordToggle = document.getElementById("reg-password-toggle");
  const confirmField = document.getElementById("confirm-field");
  const confirmInput = document.getElementById("confirm-password");
  const confirmToggle = document.getElementById("confirm-password-toggle");
  const termsCheckbox = document.getElementById("terms-checkbox");
  const submitButton = document.getElementById("register-submit");
  const banner = document.getElementById("register-banner");
  const googleButton = document.getElementById("google-register");

  function wireToggle(toggleBtn, input) {
    toggleBtn.addEventListener("click", () => {
      const isHidden = input.type === "password";
      input.type = isHidden ? "text" : "password";
      toggleBtn.textContent = isHidden ? "Hide" : "Show";
      toggleBtn.setAttribute("aria-pressed", String(isHidden));
    });
  }
  wireToggle(passwordToggle, passwordInput);
  wireToggle(confirmToggle, confirmInput);

  function validateName() {
    if (!Validators.required(nameInput.value)) {
      setFieldError(nameField, "Enter your full name.");
      return false;
    }
    setFieldError(nameField, "");
    return true;
  }

  function validateEmail() {
    if (!Validators.required(emailInput.value)) {
      setFieldError(emailField, "Enter your email address.");
      return false;
    }
    if (!Validators.email(emailInput.value)) {
      setFieldError(emailField, "Enter a valid email address.");
      return false;
    }
    setFieldError(emailField, "");
    return true;
  }

  function validatePassword() {
    if (!Validators.required(passwordInput.value)) {
      setFieldError(passwordField, "Enter a password.");
      return false;
    }
    if (!Validators.minLength(passwordInput.value, 6)) {
      setFieldError(passwordField, "Password must be at least 6 characters.");
      return false;
    }
    setFieldError(passwordField, "");
    return true;
  }

  function validateConfirm() {
    if (!Validators.required(confirmInput.value)) {
      setFieldError(confirmField, "Confirm your password.");
      return false;
    }
    if (!Validators.match(confirmInput.value, passwordInput.value)) {
      setFieldError(confirmField, "Passwords don't match.");
      return false;
    }
    setFieldError(confirmField, "");
    return true;
  }

  nameInput.addEventListener("blur", validateName);
  emailInput.addEventListener("blur", validateEmail);
  passwordInput.addEventListener("blur", validatePassword);
  confirmInput.addEventListener("blur", validateConfirm);

  nameInput.addEventListener("input", () => {
    if (nameField.classList.contains("field--error")) validateName();
  });
  emailInput.addEventListener("input", () => {
    if (emailField.classList.contains("field--error")) validateEmail();
  });
  passwordInput.addEventListener("input", () => {
    if (passwordField.classList.contains("field--error")) validatePassword();
    if (confirmInput.value && confirmField.classList.contains("field--error")) validateConfirm();
  });
  confirmInput.addEventListener("input", () => {
    if (confirmField.classList.contains("field--error")) validateConfirm();
  });

  function getSelectedRole() {
    const checked = registerForm.querySelector('input[name="role"]:checked');
    return checked ? checked.value : null;
  }

  function hideBanner() {
    banner.classList.remove("is-visible", "form-banner--error", "form-banner--success");
  }

  function showBanner(message, type) {
    banner.textContent = message;
    banner.classList.add("is-visible", `form-banner--${type}`);
  }

  function setLoading(isLoading) {
    submitButton.disabled = isLoading;
    submitButton.classList.toggle("is-loading", isLoading);
  }

  registerForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    hideBanner();

    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isPasswordValid = validatePassword();
    const isConfirmValid = validateConfirm();
    const role = getSelectedRole();

    if (!role) {
      showBanner("Select the account type you're signing up as.", "error");
      return;
    }

    if (!termsCheckbox.checked) {
      showBanner("Please agree to the Terms & Conditions and Privacy Policy to continue.", "error");
      return;
    }

    if (!isNameValid || !isEmailValid || !isPasswordValid || !isConfirmValid) {
      showBanner("Please fix the highlighted fields before continuing.", "error");
      return;
    }

    setLoading(true);

    try {
      const { user } = await window.api.registerUser({
        name: nameInput.value.trim(),
        email: emailInput.value.trim(),
        password: passwordInput.value,
        role,
      });

      showBanner(`Account created for ${user.name}. Redirecting to sign in…`, "success");
      showToast("Account created successfully.", "success");

      window.setTimeout(() => {
        window.location.href = "login.html";
      }, 1400);
    } catch (err) {
      showBanner(err.message || "Something went wrong. Please try again.", "error");
      showToast("Registration failed.", "error");
    } finally {
      setLoading(false);
    }
  });

  if (googleButton) {
    googleButton.addEventListener("click", () => {
      showToast("Google sign-up isn't connected yet in this demo.", "success");
    });
  }
});