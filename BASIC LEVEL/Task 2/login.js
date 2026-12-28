/* ==========================================================================
   TaskFlow — Sign In page
   Codveda Frontend Internship · Basic Level · Task 2 (sign-in companion)

   There is no backend, so the form is checked in the browser against a
   hard-coded DEMO ACCOUNT:

       email:    demo@taskflow.io
       password: Taskflow123

   Sections:
   01. Element references & demo account
   02. Validation rules
   03. Showing / hiding errors
   04. Field events (input, focus, blur)
   05. Show / hide password
   06. Demo auto-fill & forgot password
   07. Submit (sign in)
   08. Success modal
   ========================================================================== */

(function () {
  "use strict";

  /* ======================================================================
     01. Element references & demo account
     ====================================================================== */

  const DEMO_ACCOUNT = {
    email: "demo@taskflow.io",
    password: "Taskflow123",
    name: "Ada",
  };

  const form = document.getElementById("loginForm");
  const submitBtn = document.getElementById("submitBtn");
  const formStatus = document.getElementById("formStatus");
  const card = document.querySelector(".card");

  const fillDemoBtn = document.getElementById("fillDemo");
  const forgotBtn = document.getElementById("forgotBtn");

  const modal = document.getElementById("successModal");
  const modalName = document.getElementById("modalName");
  const modalClose = document.getElementById("modalClose");

  const fields = {};

  ["email", "password"].forEach(function (name) {
    const input = document.getElementById(name);

    fields[name] = {
      input: input,
      wrapper: input.closest(".field"),
      error: document.getElementById(input.getAttribute("aria-describedby")),
      touched: false,
    };
  });

  /* ======================================================================
     02. Validation rules
     ====================================================================== */

  function validateEmail(value) {
    const email = value.trim();

    if (!email) return "Please enter your email address.";
    if (!/^[^\s@]+@[^\s@]+\.[a-zA-Z]{2,}$/.test(email)) {
      return "Enter a valid email address, e.g. you@example.com.";
    }
    return "";
  }

  function validatePassword(value) {
    if (!value) return "Please enter your password.";
    return "";
  }

  const validators = { email: validateEmail, password: validatePassword };

  /* ======================================================================
     03. Showing / hiding errors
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
      field.wrapper.classList.remove("is-invalid", "is-valid");
      field.input.removeAttribute("aria-invalid");
    }
  }

  function validateField(name, force) {
    const field = fields[name];
    const message = validators[name](field.input.value);

    if (force || field.touched) setFieldError(name, message);

    return message === "";
  }

  function validateAll() {
    let firstInvalid = null;

    Object.keys(fields).forEach(function (name) {
      if (!validateField(name, true) && !firstInvalid) {
        firstInvalid = fields[name].input;
      }
    });

    return firstInvalid;
  }

  /* ======================================================================
     04. Field events — input, focus and blur
     ====================================================================== */

  Object.keys(fields).forEach(function (name) {
    const field = fields[name];

    /* Focus only clears the shake feedback — it must not re-run validation,
       because submit() focuses the field right after setting the
       "Incorrect email or password" message and would wipe it. */
    field.input.addEventListener("focus", function () {
      if (card) card.classList.remove("is-shaking");
    });

    field.input.addEventListener("input", function () {
      if (field.touched) validateField(name, false);

      /* Clear the form-level message as soon as the user edits anything */
      formStatus.textContent = "";
    });

    field.input.addEventListener("blur", function () {
      field.touched = true;
      validateField(name, true);
    });
  });

  /* ======================================================================
     05. Show / hide password
     ====================================================================== */

  document.querySelectorAll("[data-toggle-password]").forEach(function (button) {
    button.addEventListener("click", function () {
      const input = document.getElementById(button.dataset.togglePassword);
      const isHidden = input.type === "password";

      input.type = isHidden ? "text" : "password";
      button.setAttribute("aria-pressed", String(isHidden));
      button.setAttribute("aria-label", isHidden ? "Hide password" : "Show password");
      input.focus();
    });
  });

  /* ======================================================================
     06. Demo auto-fill & forgot password
     ====================================================================== */

  if (fillDemoBtn) {
    fillDemoBtn.addEventListener("click", function () {
      fields.email.input.value = DEMO_ACCOUNT.email;
      fields.password.input.value = DEMO_ACCOUNT.password;

      /* Mark as touched and clear any previous errors */
      Object.keys(fields).forEach(function (name) {
        fields[name].touched = true;
        validateField(name, true);
      });

      formStatus.textContent = "Demo credentials filled in — press Sign In.";
      formStatus.classList.add("is-success");

      submitBtn.focus();
    });
  }

  if (forgotBtn) {
    forgotBtn.addEventListener("click", function () {
      formStatus.classList.remove("is-success");
      formStatus.textContent =
        "Password reset is unavailable here — sign in with the account shown above.";
    });
  }

  /* ======================================================================
     07. Submit (sign in)
     ====================================================================== */

  form.addEventListener("submit", function (event) {
    event.preventDefault(); // never reload

    Object.keys(fields).forEach(function (name) {
      fields[name].touched = true;
    });

    const firstInvalid = validateAll();

    if (firstInvalid) {
      formStatus.classList.remove("is-success");
      formStatus.textContent = "Please fill in both fields to continue.";
      firstInvalid.focus();
      return;
    }

    /* Compare against the demo account (emails are case-insensitive) */
    const emailMatches =
      fields.email.input.value.trim().toLowerCase() === DEMO_ACCOUNT.email;
    const passwordMatches =
      fields.password.input.value === DEMO_ACCOUNT.password;

    if (!emailMatches || !passwordMatches) {
      formStatus.classList.remove("is-success");
      formStatus.textContent =
        "Those details do not match the demo account. Try demo@taskflow.io / Taskflow123.";

      /* Focus first: the focus handler clears the shake, so the animation
         must start afterwards or it would be cancelled instantly. */
      fields.password.input.focus();
      setFieldError("password", "Incorrect email or password.");

      /* Small shake for feedback (skipped automatically if motion is reduced) */
      card.classList.remove("is-shaking");
      void card.offsetWidth; // restart the animation
      card.classList.add("is-shaking");
      return;
    }

    /* Correct credentials: brief loading state, then the success modal */
    formStatus.textContent = "";
    formStatus.classList.add("is-success");
    submitBtn.disabled = true;
    submitBtn.textContent = "Signing you in…";

    window.setTimeout(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Sign In";
      openModal();
    }, 600);
  });

  /* ======================================================================
     08. Success modal
     ====================================================================== */

  let lastFocusedElement = null;

  function openModal() {
    lastFocusedElement = document.activeElement;
    modalName.textContent = DEMO_ACCOUNT.name;

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";

    if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
      lastFocusedElement.focus();
    }
  }

  modal.addEventListener("click", function (event) {
    if (event.target.hasAttribute("data-close-modal")) closeModal();
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);

  document.addEventListener("keydown", function (event) {
    if (modal.hidden) return;

    if (event.key === "Escape") {
      closeModal();
      return;
    }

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
})();
