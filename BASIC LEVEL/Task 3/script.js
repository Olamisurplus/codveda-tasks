/* ==========================================================================
   TaskFlow — Simple Counter (Task 3)
   Codveda Frontend Internship · Basic Level · Task 3

   A deliberately small script: one piece of state, three buttons, one render
   function. Vanilla JavaScript only.

   01. Elements & state
   02. Rendering the counter
   03. Feedback message
   04. Button handlers (increment, decrement, reset)
   ========================================================================== */

(function () {
  "use strict";

  /* ======================================================================
     01. Elements & state
     ====================================================================== */

  const countEl = document.getElementById("count");
  const countHint = document.getElementById("countHint");
  const messageEl = document.getElementById("message");

  const incrementBtn = document.getElementById("incrementBtn");
  const decrementBtn = document.getElementById("decrementBtn");
  const resetBtn = document.getElementById("resetBtn");

  /* The single source of truth for the app */
  let count = 0;

  /* Used to clear the "Counter reset" message after a moment */
  let messageTimer = null;

  const MESSAGES = {
    zero: "Zero is the starting point.",
    positive: "Keep going — every step counts.",
  };

  /* ======================================================================
     02. Rendering the counter
     ====================================================================== */

  function render() {
    /* 1. Update the number on screen */
    countEl.textContent = String(count);

    /* 2. The counter can never go below zero, so the button is disabled at 0 */
    decrementBtn.disabled = count === 0;

    /* 3. Small helper line under the number */
    countHint.textContent = count === 0 ? MESSAGES.zero : MESSAGES.positive;

    /* 4. Replay the pop animation on every change */
    countEl.classList.remove("is-bumping");
    void countEl.offsetWidth; // forces the browser to restart the animation
    countEl.classList.add("is-bumping");
  }

  /* ======================================================================
     03. Feedback message (shown when the counter is reset)
     ====================================================================== */

  function showMessage(text) {
    messageEl.textContent = text;
    messageEl.classList.add("is-visible");

    window.clearTimeout(messageTimer);
    messageTimer = window.setTimeout(function () {
      messageEl.classList.remove("is-visible");

      /* Clear the text once hidden so it is not read twice */
      window.setTimeout(function () {
        messageEl.textContent = "";
      }, 300);
    }, 2200);
  }

  /* ======================================================================
     04. Button handlers
     ====================================================================== */

  incrementBtn.addEventListener("click", function () {
    count += 1;
    render();
  });

  decrementBtn.addEventListener("click", function () {
    /* Guard clause: never allow a negative number.
       It also re-disables the button, so the UI can never drift out of sync
       with the state (e.g. if the attribute is removed in dev tools). */
    if (count === 0) {
      decrementBtn.disabled = true;
      return;
    }

    count -= 1;
    render();

    if (count === 0) showMessage("Back to zero — the count cannot go lower.");
  });

  resetBtn.addEventListener("click", function () {
    if (count === 0) {
      showMessage("The counter is already at zero.");
      return;
    }

    count = 0;
    render();
    showMessage("Counter reset to zero.");
  });

  /* First render sets the starting value and disables the minus button */
  render();
})();
