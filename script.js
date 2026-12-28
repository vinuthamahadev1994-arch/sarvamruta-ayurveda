/**
 * SARVAMRUTA AYURVEDA — Happy Artho Xplus
 * Bengaluru, Karnataka
 */
const WHATSAPP_NUMBER = "919845072318";

document.addEventListener("DOMContentLoaded", () => {
  // Footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Auto-collapse Bootstrap mobile navbar when clicking a link
  const navCollapseEl = document.getElementById("navCollapse");
  if (navCollapseEl && typeof bootstrap !== "undefined") {
    navCollapseEl.querySelectorAll("a.nav-link, a.btn").forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapseEl.classList.contains("show")) {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
          bsCollapse.hide();
        }
      });
    });
  }

  // Scroll Reveal via IntersectionObserver
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && revealEls.length) {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  }

  // Subtle 3D Tilt on Product Bottle Stage (desktop)
  const bottleStage = document.getElementById("bottleStage");
  const bottleFrame = bottleStage?.querySelector(".bottle-arch-frame");
  if (bottleStage && bottleFrame && window.matchMedia("(pointer: fine)").matches) {
    bottleStage.addEventListener("mousemove", (e) => {
      const rect = bottleStage.getBoundingClientRect();
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      bottleFrame.style.transform = `rotateY(${x * 10}deg) rotateX(${-y * 8}deg)`;
    });
    bottleStage.addEventListener("mouseleave", () => {
      bottleFrame.style.transform = "";
    });
  }

  // WhatsApp Message Builder + Live Preview
  const customerNameInput = document.getElementById("customerName");
  const packQtyInput = document.getElementById("packQty");
  const concernSelect = document.getElementById("painConcern");
  const cityInput = document.getElementById("customerCity");
  const notesInput = document.getElementById("customerNotes");
  const waPreviewText = document.getElementById("waPreviewText");
  const contactSection = document.getElementById("contact");

  const buildEnquiryMessage = () => {
    const name = (customerNameInput?.value || "").trim();
    const pack = packQtyInput?.value || "1 Bottle (60 Tablets)";
    const concern = concernSelect?.value || "Joint Pain & Arthritis";
    const city = (cityInput?.value || "").trim();
    const notes = (notesInput?.value || "").trim();

    const lines = [
      "Hello *SARVAMRUTA AYURVEDA*,",
      "I would like to enquire about *HAPPY ARTHO XPLUS*.",
      "",
      `*Name:* ${name || "Customer"}`,
      `*Pack / Quantity:* ${pack}`,
      `*Primary Concern:* ${concern}`,
    ];

    if (city) lines.push(`*City / Pincode:* ${city}`);
    if (notes) lines.push(`*Message:* ${notes}`);

    return lines.join("\n");
  };

  const refreshPreview = () => {
    if (waPreviewText) {
      waPreviewText.textContent = buildEnquiryMessage();
    }
  };

  // Pain card -> pre-select concern & scroll to Contact/WhatsApp section
  document.querySelectorAll(".pain-photo-card").forEach((card) => {
    const btn = card.querySelector(".pain-select-btn");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const concern = card.getAttribute("data-concern");
      if (concernSelect && concern) {
        concernSelect.value = concern;
        refreshPreview();
      }
      contactSection?.scrollIntoView({ behavior: "smooth" });
      setTimeout(() => customerNameInput?.focus(), 450);
    });
  });

  // Quantity Chips
  const qtyChips = document.querySelectorAll(".qty-chip");
  qtyChips.forEach((chip) => {
    chip.addEventListener("click", () => {
      qtyChips.forEach((c) => c.classList.remove("is-selected"));
      chip.classList.add("is-selected");
      if (packQtyInput) {
        packQtyInput.value = chip.getAttribute("data-qty") || "1 Bottle (60 Tablets)";
      }
      refreshPreview();
    });
  });

  // Live preview listeners
  [customerNameInput, concernSelect, cityInput, notesInput].forEach((el) => {
    if (!el) return;
    el.addEventListener("input", refreshPreview);
    el.addEventListener("change", refreshPreview);
  });
  refreshPreview();

  // Form Submission -> WhatsApp
  const form = document.getElementById("whatsappForm");
  const nameError = document.getElementById("nameError");
  const formStatus = document.getElementById("formStatus");
  const copyMsgBtn = document.getElementById("copyMsgBtn");

  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      if (nameError) nameError.textContent = "";
      if (formStatus) formStatus.textContent = "";

      const nameVal = (customerNameInput?.value || "").trim();
      if (!nameVal) {
        if (nameError) nameError.textContent = "Please enter your name before sending the enquiry.";
        customerNameInput?.focus();
        return;
      }

      const message = buildEnquiryMessage();
      const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
      window.open(waUrl, "_blank", "noopener,noreferrer");

      if (formStatus) {
        formStatus.textContent = "Opening WhatsApp with your pre-filled product enquiry...";
      }
    });
  }

  if (copyMsgBtn) {
    copyMsgBtn.addEventListener("click", async () => {
      const message = buildEnquiryMessage();
      try {
        await navigator.clipboard.writeText(message);
        if (formStatus) formStatus.textContent = "Enquiry message copied to clipboard!";
      } catch {
        if (formStatus) formStatus.textContent = "Could not copy automatically. Please use Send Enquiry on WhatsApp.";
      }
    });
  }
});
