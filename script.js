
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const mainNav = document.getElementById("mainNav");
  const enquiryForm = document.getElementById("enquiryForm");
  const formMessage = document.getElementById("formMessage");

  // Automatically update the copyright year.
  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

  // Mobile navigation.
  menuToggle.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation" : "Open navigation"
    );
  });

  // Close the mobile menu after selecting a navigation link.
  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.setAttribute("aria-label", "Open navigation");
    });
  });

  // Capture marketing campaign parameters from the landing-page URL.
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

    if (field) {
      field.value = value;
    }
  });

  // Demonstration-only enquiry form.
  // No personal information is transmitted or stored.
  enquiryForm.addEventListener("submit", event => {
    event.preventDefault();

    formMessage.className = "form-message";
    formMessage.textContent = "";

    if (!enquiryForm.checkValidity()) {
      enquiryForm.reportValidity();
      return;
    }

    const enquiryReference =
      "NL-" + Math.random().toString(36).substring(2, 8).toUpperCase();

    const source = document.getElementById("trackingSource").value;
    const campaign = document.getElementById("trackingCampaign").value;

    console.info("Northline demonstration enquiry:", {
      reference: enquiryReference,
      marketingSource: source,
      marketingCampaign: campaign
    });

    formMessage.classList.add("visible", "success");
    formMessage.textContent =
      "Demonstration successful! Your form passed validation. " +
      "Reference: " + enquiryReference +
      ". No personal information has been sent or stored. " +
      "HubSpot integration will be added in the next project stage.";

    enquiryForm.reset();

    // Restore the campaign tracking fields after resetting the form.
    document.getElementById("trackingSource").value =
      trackingFields.trackingSource;
    document.getElementById("trackingMedium").value =
      trackingFields.trackingMedium;
    document.getElementById("trackingCampaign").value =
      trackingFields.trackingCampaign;
    document.getElementById("trackingContent").value =
      trackingFields.trackingContent;
    document.getElementById("trackingTerm").value =
      trackingFields.trackingTerm;
  });
});
