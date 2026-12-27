/* ==========================================================================
   TaskFlow — Account Registration (Task 2)
   Codveda Frontend Internship · Basic Level · Task 2

   Vanilla JavaScript only. Organised in small, readable sections:

   01. Element references & state
   02. Validation rules (one function per field)
   03. Password strength meter
   04. Showing / hiding errors
   05. Field events (input, focus, blur)
   06. Show / hide password buttons
   07. Form submission
   08. Success modal
   09. Reset
   ========================================================================== */

(function () {
  "use strict";

  /* ======================================================================
     01. Element references & state
     ====================================================================== */

  const form = document.getElementById("signupForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");

  const strengthBox = document.getElementById("passwordStrength");
  const strengthLabel = document.getElementById("strengthLabel");

  const modal = document.getElementById("successModal");
  const modalName = document.getElementById("modalName");
  const modalEmail = document.getElementById("modalEmail");
  const modalReset = document.getElementById("modalReset");

  /* Each entry links the input, its wrapper and its error paragraph */
  const fields = {};

  ["fullName", "email", "phone", "password", "confirmPassword"].forEach(
    function (name) {
      const input = document.getElementById(name);

      fields[name] = {
        input: input,
        wrapper: input.closest(".field"),
        error: document.getElementById(input.getAttribute("aria-describedby").split(" ")[0]),
        touched: false, // has the user finished with this field yet?
      };
    }
  );

  /* ======================================================================
     02. Validation rules
     ----------------------------------------------------------------------
     Each rule returns an error message string, or "" when the value is valid.
     ====================================================================== */

  function validateFullName(value) {
    const name = value.trim();

    if (!name) return "Please enter your full name.";
    if (name.length < 2) return "Your name must be at least 2 characters.";
    return "";
  }

  function validateEmail(value) {
    const email = value.trim();

    if (!email) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      return "Enter a valid email address, e.g. you@example.com.";
    }
    return "";
  }

  function validatePhone(value) {
    const phone = value.trim();

    if (!phone) return "Please enter your phone number.";

    /* Allow spaces, dashes, dots, brackets and one optional leading + */
    const digitsOnly = phone.replace(/[\s().-]/g, "");

    if (!/^\+?\d+$/.test(digitsOnly)) {
      return "Use digits only, with an optional country code (e.g. +234 801 234 5678).";
    }

    const digitCount = digitsOnly.replace("+", "").length;
    if (digitCount < 7 || digitCount > 15) {
      return "Enter a valid phone number (7 to 15 digits).";
    }

    return "";
  }

  function validatePassword(value) {
    if (!value) return "Please choose a password.";
    if (value.length < 8) return "Password must be at least 8 characters.";
    if (!/[A-Z]/.test(value)) return "Add at least one uppercase letter.";
    if (!/[a-z]/.test(value)) return "Add at least one lowercase letter.";
    if (!/[0-9]/.test(value)) return "Add at least one number.";
    return "";
  }

  function validateConfirmPassword(value) {
    if (!value) return "Please confirm your password.";
    if (value !== fields.password.input.value) return "Passwords do not match.";
    return "";
  }

  const validators = {
    fullName: validateFullName,
    email: validateEmail,
    phone: validatePhone,
    password: validatePassword,
    confirmPassword: validateConfirmPassword,
  };

  /* ======================================================================
     03. Password strength meter
     ====================================================================== */

  function getPasswordStrength(value) {
    if (!value) return { level: 0, text: "Use 8+ characters with uppercase, lowercase and a number." };

    let score = 0;
    if (value.length >= 8) score++;
    if (value.length >= 12) score++;
    if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score++;
    if (/[0-9]/.test(value)) score++;
    if (/[^A-Za-z0-9]/.test(value)) score++;

    /* Fold 5 possible points into 4 display levels */
    const level = Math.min(4, Math.max(1, score));

    const labels = {
      1: "Weak password — add more characters.",
      2: "Fair password — mix in numbers or symbols.",
      3: "Good password.",
      4: "Strong password. Nice work.",
    };

    return { level: level, text: labels[level] };
  }

  function updateStrength() {
    const result = getPasswordStrength(fields.password.input.value);

    if (result.level === 0) {
      strengthBox.removeAttribute("data-level");
    } else {
      strengthBox.setAttribute("data-level", String(result.level));
    }

    strengthLabel.textContent = result.text;
  }

  /* ======================================================================
     04. Showing / hiding errors
     ====================================================================== */

  function setFieldError(name, message) {
    const field = fields[name];

    field.error.textContent = message;

    if (message) {
      field.wrapper.classList.add("is-invalid");
      field.wrapper.classList.remove("is-valid");
      field.input.setAttribute("aria-invalid", "true");
    } else if (field.input.value.trim() !== "") {
      field.wrapper.classList.remove("is-invalid");
      field.wrapper.classList.add("is-valid");
      field.input.removeAttribute("aria-invalid");
    } else {
      /* Empty and untouched: no visual state at all */
      field.wrapper.classList.remove("is-invalid", "is-valid");
      field.input.removeAttribute("aria-invalid");
    }
  }

  /**
   * Validate one field and update the UI.
   * @param {string} name  field key
   * @param {boolean} force show the error even before the field was blurred
   * @returns {boolean} true when valid
   */
  function validateField(name, force) {
    const field = fields[name];
    const message = validators[name](field.input.value);

    if (force || field.touched) {
      setFieldError(name, message);
    }

    return message === "";
  }

  function validateAll() {
    let firstInvalid = null;

    Object.keys(fields).forEach(function (name) {
      const isValid = validateField(name, true);
      if (!isValid && !firstInvalid) firstInvalid = fields[name].input;
    });

    return firstInvalid;
  }

  /* ======================================================================
     05. Field events — input, focus and blur
     ====================================================================== */

  Object.keys(fields).forEach(function (name) {
    const field = fields[name];

    /* Focus: re-check so the message always matches the current value.
       (It must NOT clear the message — submit() focuses the first invalid
       field, and wiping the error there would hide why it failed.) */
    field.input.addEventListener("focus", function () {
      if (field.touched) validateField(name, false);
    });

    /* Typing: validate live once the field has been used at least once */
    field.input.addEventListener("input", function () {
      if (name === "password") updateStrength();
      if (field.touched) validateField(name, false);

      /* Keep the confirmation in sync while the password is edited */
      if (name === "password" && fields.confirmPassword.touched) {
        validateField("confirmPassword", false);
      }
    });

    /* Blur: always validate and mark the field as touched */
    field.input.addEventListener("blur", function () {
      field.touched = true;
      validateField(name, true);
    });
  });

  /* ======================================================================
     06. Show / hide password buttons
     ====================================================================== */

  document.querySelectorAll("[data-toggle-password]").forEach(function (button) {
    button.addEventListener("click", function () {
      const input = document.getElementById(button.dataset.togglePassword);
      const isHidden = input.type === "password";

      input.type = isHidden ? "text" : "password";
      button.setAttribute("aria-pressed", String(isHidden));
      button.setAttribute(
        "aria-label",
        (isHidden ? "Hide" : "Show") +
          (input.id === "password" ? " password" : " password confirmation")
      );

      /* Keep the caret where the user left it */
      input.focus();
    });
  });

  /* ======================================================================
     07. Form submission
     ====================================================================== */

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // never reload the page

    /* Treat every field as touched so all errors can appear */
    Object.keys(fields).forEach(function (name) {
      fields[name].touched = true;
    });

    const firstInvalid = validateAll();

    if (firstInvalid) {
      formStatus.textContent = "Please fix the highlighted fields and try again.";
      formStatus.classList.remove("is-success");
      firstInvalid.focus();
      return;
    }

    /* All good: show a brief "creating" state, then the success modal */
    formStatus.textContent = "";
    submitBtn.disabled = true;
    submitBtn.textContent = "Creating your account…";

    window.setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Create Account";

      modalName.textContent = fields.fullName.input.value.trim().split(" ")[0];
      modalEmail.textContent = fields.email.input.value.trim();

      openModal();
    }, 700);
  });

  /* ======================================================================
     08. Success modal
     ====================================================================== */

  let lastFocusedElement = null;

  function openModal() {
    lastFocusedElement = document.activeElement;

    modal.hidden = false;
    document.body.style.overflow = "hidden";

    /* Move focus into the dialog for keyboard and screen-reader users */
    modalReset.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  /* Close with the backdrop, the reset button, or Escape */
  modal.addEventListener("click", function (event) {
    if (event.target.hasAttribute("data-close-modal")) closeModal();
  });

  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

    /* Simple focus trap: keep Tab inside the dialog */
    if (event.key === "Tab") {
      const focusables = modal.querySelectorAll("button, a[href]");
      const first = focusables[0];
      const last = focusables[focusables.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* "Create another account" → close the dialog and start fresh */
  modalReset.addEventListener("click", function () {
    closeModal();
    resetForm();
    fields.fullName.input.focus();
  });

  /* ======================================================================
     09. Reset
     ====================================================================== */

  function resetForm() {
    form.reset();
    formStatus.textContent = "";
    formStatus.classList.remove("is-success");

    Object.keys(fields).forEach(function (name) {
      const field = fields[name];

      field.touched = false;
      field.error.textContent = "";
      field.wrapper.classList.remove("is-invalid", "is-valid");
      field.input.removeAttribute("aria-invalid");

      /* Put password inputs back to hidden text */
      if (field.input.type === "text") {
        field.input.type = "password";
        const toggle = field.wrapper.querySelector("[data-toggle-password]");
        if (toggle) {
          toggle.setAttribute("aria-pressed", "false");
          toggle.setAttribute(
            "aria-label",
            name === "password" ? "Show password" : "Show password confirmation"
          );
        }
      }
    });

    updateStrength();
  }

  /* Set the meter to its neutral state on first load */
  updateStrength();
})();
