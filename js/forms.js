/* =========================================================
   ACCESSIBLE FORM VALIDATION & SUBMISSION FEEDBACK (GIGW)
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".gov-form[data-form-kind]").forEach((form) => {
    const statusBox = form.querySelector(".gov-form-status");
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (!form.checkValidity()) {
        form.classList.add("was-validated");
        const firstInvalid = form.querySelector(":invalid");
        firstInvalid?.focus();
        if (statusBox) {
          statusBox.className = "gov-form-status alert alert-danger mt-3";
          statusBox.textContent = "Please complete all required fields highlighted below before submitting.";
        }
        return;
      }

      form.classList.remove("was-validated");
      const kind = form.dataset.formKind || "form";
      if (statusBox) {
        statusBox.className = "gov-form-status alert alert-success mt-3";
        statusBox.textContent =
          kind === "grievance"
            ? "Your grievance details have been validated in this portal preview. Please connect the backend endpoint for official registration."
            : "Thank you for your feedback. Form validation succeeded in this portal preview.";
      }
      form.reset();
    });
  });
});
