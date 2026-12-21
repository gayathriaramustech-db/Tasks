/* ==========================================================================
   FoodieHub - Authentication Logic (Sign Up, Login, Forgot Password)
   File: js/auth.js
   ========================================================================== */

(function () {
  "use strict";

  const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /**
   * Show or clear an inline error message for a specific input field.
   */
  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (input) {
      if (message) {
        input.classList.add("is-invalid");
      } else {
        input.classList.remove("is-invalid");
      }
    }
    if (errorEl) {
      errorEl.textContent = message || "";
    }
  }

  /**
   * Display a top-level success or error alert banner inside an auth form.
   */
  function showFormAlert(alertId, message, type) {
    const alertBox = document.getElementById(alertId);
    if (!alertBox) {
      return;
    }
    if (!message) {
      alertBox.className = "alert hidden";
      alertBox.textContent = "";
      return;
    }
    alertBox.className = "alert alert-" + (type === "success" ? "success" : "error");
    alertBox.textContent = message;
  }

  /**
   * Attach Show / Hide toggle behavior to all password visibility buttons.
   */
  function initPasswordToggles() {
    const toggleButtons = document.querySelectorAll("[data-toggle-password]");
    toggleButtons.forEach(function (button) {
      button.addEventListener("click", function () {
        const targetId = button.getAttribute("data-toggle-password");
        const input = document.getElementById(targetId);
        if (!input) {
          return;
        }
        const isPassword = input.type === "password";
        input.type = isPassword ? "text" : "password";
        button.textContent = isPassword ? "Hide" : "Show";
      });
    });
  }

  /**
   * Normalize and validate a phone number (requires 10 to 13 digits).
   */
  function isValidPhoneNumber(rawPhone) {
    const digitsOnly = rawPhone.replace(/[\s\-()+]/g, "");
    return /^\d{10,13}$/.test(digitsOnly);
  }

  /**
   * Initialize Sign Up form validation, duplicate checks, and registration storage.
   */
  function initSignupPage() {
    const signupForm = document.getElementById("signup-form");
    if (!signupForm) {
      return;
    }

    signupForm.addEventListener("submit", function (event) {
      event.preventDefault();
      showFormAlert("signup-alert", "", "");

      const fullName = document.getElementById("signup-name").value.trim();
      const email = document.getElementById("signup-email").value.trim();
      const phone = document.getElementById("signup-phone").value.trim();
      const password = document.getElementById("signup-password").value;
      const confirmPassword = document.getElementById("signup-confirm-password").value;

      let hasError = false;

      // Full Name check
      if (!fullName) {
        setFieldError("signup-name", "error-signup-name", "Full name is required.");
        hasError = true;
      } else if (fullName.length < 2) {
        setFieldError("signup-name", "error-signup-name", "Enter at least 2 characters.");
        hasError = true;
      } else {
        setFieldError("signup-name", "error-signup-name", "");
      }

      // Email check
      if (!email) {
        setFieldError("signup-email", "error-signup-email", "Email address is required.");
        hasError = true;
      } else if (!EMAIL_REGEX.test(email)) {
        setFieldError("signup-email", "error-signup-email", "Please enter a valid email address.");
        hasError = true;
      } else {
        setFieldError("signup-email", "error-signup-email", "");
      }

      // Phone check
      if (!phone) {
        setFieldError("signup-phone", "error-signup-phone", "Phone number is required.");
        hasError = true;
      } else if (!isValidPhoneNumber(phone)) {
        setFieldError("signup-phone", "error-signup-phone", "Enter a valid 10-digit phone number.");
        hasError = true;
      } else {
        setFieldError("signup-phone", "error-signup-phone", "");
      }

      // Password check (minimum 8 characters)
      if (!password) {
        setFieldError("signup-password", "error-signup-password", "Password is required.");
        hasError = true;
      } else if (password.length < 8) {
        setFieldError(
          "signup-password",
          "error-signup-password",
          "Password must be at least 8 characters long."
        );
        hasError = true;
      } else {
        setFieldError("signup-password", "error-signup-password", "");
      }

      // Confirm Password check
      if (!confirmPassword) {
        setFieldError(
          "signup-confirm-password",
          "error-signup-confirm-password",
          "Please confirm your password."
        );
        hasError = true;
      } else if (password !== confirmPassword) {
        setFieldError(
          "signup-confirm-password",
          "error-signup-confirm-password",
          "Passwords do not match."
        );
        hasError = true;
      } else {
        setFieldError("signup-confirm-password", "error-signup-confirm-password", "");
      }

      if (hasError) {
        showFormAlert("signup-alert", "Please fix the highlighted errors below.", "error");
        return;
      }

      // Prevent duplicate email registrations
      const users = window.FoodieHub.getUsers();
      const duplicateUser = users.find(function (user) {
        return user.email.toLowerCase() === email.toLowerCase();
      });

      if (duplicateUser) {
        setFieldError(
          "signup-email",
          "error-signup-email",
          "An account with this email already exists."
        );
        showFormAlert(
          "signup-alert",
          "This email is already registered. Please log in instead.",
          "error"
        );
        return;
      }

      // Create and store the new user
      const newUser = {
        id: "USER-" + Date.now(),
        fullName: fullName,
        email: email.toLowerCase(),
        phone: phone,
        password: password,
        address: "",
        createdAt: new Date().toISOString()
      };

      users.push(newUser);
      window.FoodieHub.saveUsers(users);

      showFormAlert(
        "signup-alert",
        "Account created successfully! Redirecting to the Login page...",
        "success"
      );
      signupForm.reset();

      setTimeout(function () {
        window.location.href = "login.html?registered=true";
      }, 1200);
    });
  }

  /**
   * Initialize Login form, session persistence, and Forgot Password reset flow.
   */
  function initLoginPage() {
    const loginForm = document.getElementById("login-form");
    if (!loginForm) {
      return;
    }

    // Show welcome notice when redirected from Sign Up
    const urlParams = new URLSearchParams(window.location.search);
    if (urlParams.get("registered") === "true") {
      showFormAlert(
        "login-alert",
        "Registration successful! Please log in with your email and password.",
        "success"
      );
    }

    loginForm.addEventListener("submit", function (event) {
      event.preventDefault();
      showFormAlert("login-alert", "", "");

      const email = document.getElementById("login-email").value.trim();
      const password = document.getElementById("login-password").value;
      const rememberMe = document.getElementById("remember-me").checked;

      let hasError = false;

      if (!email) {
        setFieldError("login-email", "error-login-email", "Email address is required.");
        hasError = true;
      } else if (!EMAIL_REGEX.test(email)) {
        setFieldError("login-email", "error-login-email", "Enter a valid email address.");
        hasError = true;
      } else {
        setFieldError("login-email", "error-login-email", "");
      }

      if (!password) {
        setFieldError("login-password", "error-login-password", "Password is required.");
        hasError = true;
      } else {
        setFieldError("login-password", "error-login-password", "");
      }

      if (hasError) {
        return;
      }

      const users = window.FoodieHub.getUsers();
      const matchedUser = users.find(function (user) {
        return user.email.toLowerCase() === email.toLowerCase();
      });

      if (!matchedUser) {
        showFormAlert(
          "login-alert",
          "No account found with this email address. Please sign up first.",
          "error"
        );
        return;
      }

      if (matchedUser.password !== password) {
        showFormAlert("login-alert", "Incorrect password. Please try again.", "error");
        setFieldError("login-password", "error-login-password", "Password does not match.");
        return;
      }

      // Persist session in localStorage or sessionStorage
      window.FoodieHub.setCurrentUser(matchedUser, rememberMe);
      window.FoodieHub.updateNavbarAuth();

      showFormAlert("login-alert", "Login successful! Redirecting to FoodieHub...", "success");

      const redirectPage = urlParams.get("redirect");
      const destination = redirectPage === "cart" ? "cart.html" : "index.html";

      setTimeout(function () {
        window.location.href = destination;
      }, 800);
    });

    initForgotPasswordModal();
  }

  /**
   * Handle the interactive Forgot Password modal so users can reset credentials locally.
   */
  function initForgotPasswordModal() {
    const forgotLink = document.getElementById("forgot-password-link");
    const forgotModal = document.getElementById("forgot-modal-overlay");
    const closeForgotBtn = document.getElementById("close-forgot-modal");
    const forgotForm = document.getElementById("forgot-password-form");

    if (!forgotLink || !forgotModal || !forgotForm) {
      return;
    }

    forgotLink.addEventListener("click", function (event) {
      event.preventDefault();
      showFormAlert("forgot-alert", "", "");
      forgotForm.reset();
      forgotModal.classList.remove("hidden");
    });

    if (closeForgotBtn) {
      closeForgotBtn.addEventListener("click", function () {
        forgotModal.classList.add("hidden");
      });
    }

    forgotModal.addEventListener("click", function (event) {
      if (event.target === forgotModal) {
        forgotModal.classList.add("hidden");
      }
    });

    forgotForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const email = document.getElementById("forgot-email").value.trim();
      const newPassword = document.getElementById("forgot-new-password").value;

      if (!EMAIL_REGEX.test(email)) {
        showFormAlert("forgot-alert", "Please enter a valid registered email.", "error");
        return;
      }

      if (newPassword.length < 8) {
        showFormAlert("forgot-alert", "New password must be at least 8 characters.", "error");
        return;
      }

      const users = window.FoodieHub.getUsers();
      const userIndex = users.findIndex(function (user) {
        return user.email.toLowerCase() === email.toLowerCase();
      });

      if (userIndex === -1) {
        showFormAlert("forgot-alert", "No account found with that email address.", "error");
        return;
      }

      users[userIndex].password = newPassword;
      window.FoodieHub.saveUsers(users);

      showFormAlert(
        "forgot-alert",
        "Password updated! You can now log in with your new password.",
        "success"
      );

      setTimeout(function () {
        forgotModal.classList.add("hidden");
      }, 1300);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    initPasswordToggles();
    initSignupPage();
    initLoginPage();
  });
})();
