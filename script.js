
document.addEventListener("DOMContentLoaded", () => {
  const WORKER_URL =
    "https://northline-enquiry-relay.cindy-swig26.workers.dev";

  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const enquiryForm = document.getElementById("enquiryForm");
  const formMessage = document.getElementById("formMessage");
  const submitButton = enquiryForm.querySelector('button[type="submit"]');

  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

  // Mobile navigation
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Capture marketing campaign information
  const params = new URLSearchParams(window.location.search);

  const trackingFields = {
    trackingSource: params.get("utm_source") || "direct",
    trackingMedium: params.get("utm_medium") || "none",
    trackingCampaign: params.get("utm_campaign") || "none",
    trackingContent: params.get("utm_content") || "none",
    trackingTerm: params.get("utm_term") || "none"
  };

  Object.entries(trackingFields).forEach(([fieldId, value]) => {
    const field = document.getElementById(fieldId);
    if (field) field.value = value;
  });

  // Submit enquiry to the secure Cloudflare relay
  enquiryForm.addEventListener("submit", async event => {
    event.preventDefault();

    formMessage.className = "form-message";
    formMessage.textContent = "";

    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }

    const fullName = document.getElementById("fullName").value.trim();
    const nameParts = fullName.split(/\s+/);

    const firstName = nameParts.shift() || "";
    const lastName = nameParts.join(" ");

    const enquiryReference =
      "NL-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    const enquiry = {
      enquiryReference,
      firstname: firstName,
      lastname: lastName,
      email: document.getElementById("email").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      company: document.getElementById("company").value.trim(),
      service: document.getElementById("service").value,
      message: document.getElementById("message").value.trim(),
      marketingSource: document.getElementById("trackingSource").value,
      marketingMedium: document.getElementById("trackingMedium").value,
      marketingCampaign: document.getElementById("trackingCampaign").value,
      marketingContent: document.getElementById("trackingContent").value,
      marketingTerm: document.getElementById("trackingTerm").value,
      submittedAt: new Date().toISOString()
    };

    submitButton.disabled = true;
    submitButton.textContent = "Submitting enquiry...";

    formMessage.classList.add("visible");
    formMessage.textContent = "Sending your enquiry securely...";

    try {
      const response = await fetch(WORKER_URL, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(enquiry)
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.error || "Enquiry submission failed.");
      }

      formMessage.className = "form-message visible success";
      formMessage.textContent =
        "Demonstration successful! Your enquiry has been sent to the " +
        "Northline integration workflow. Reference: " +
        enquiryReference +
        ". This is a portfolio demonstration.";

      enquiryForm.reset();

      // Restore campaign tracking after resetting the form
      Object.entries(trackingFields).forEach(([fieldId, value]) => {
        const field = document.getElementById(fieldId);
        if (field) field.value = value;
      });

    } catch (error) {
      console.error("Northline enquiry submission error:", error);

      formMessage.className = "form-message visible";
      formMessage.textContent =
        "We couldn't submit your enquiry. Please try again. " +
        "Your form details have not been cleared.";
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = 'Submit Enquiry <span>→</span>';
    }
  });
});
