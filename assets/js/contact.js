const form = document.getElementById("contactForm");
const status = document.getElementById("form-status");

const showStatus = (message, type) => {
  if (!status) return;
  const colors = {
    success: "#0f5132",
    error: "#842029",
    info: "#084298",
  };
  const backgrounds = {
    success: "#d1e7dd",
    error: "#f8d7da",
    info: "#cfe2ff",
  };

  status.innerHTML = `<div style="padding: 14px 16px; border-radius: 12px; color: ${colors[type]}; background: ${backgrounds[type]}; border: 1px solid rgba(0,0,0,0.08);">${message}</div>`;
};

if (form) {
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    if (!submitBtn) return;

    const originalText = submitBtn.innerHTML;
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';

    const formData = new FormData(form);

    // Save to Supabase regardless of whether the email service succeeds.
    if (window.CIIA_DB) {
      window.CIIA_DB.submitLead({
        source: "contact_form",
        name: formData.get("name"),
        email: formData.get("email"),
        phone: formData.get("phone"),
        message: formData.get("message"),
      });
    }

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const result = await response.json();

      if (result.success) {
        showStatus(
          "Thank you! Your message has been sent successfully. We will contact you shortly.",
          "success",
        );
        form.reset();
      } else {
        throw new Error(result.message || "Submission failed");
      }
    } catch (error) {
      showStatus(
        "Sorry, something went wrong. Please try again or contact us directly.",
        "error",
      );
      console.error(error);
    } finally {
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
      }, 2500);
    }
  });
}
