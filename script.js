document.addEventListener("DOMContentLoaded", () => {
  // Mobile nav toggle
  const navbar = document.querySelector(".navbar");
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  if (mobileMenuBtn && navbar) {
    mobileMenuBtn.addEventListener("click", () => {
      const expanded = navbar.classList.toggle("menu-open");
      mobileMenuBtn.setAttribute("aria-expanded", String(expanded));
    });
  }

  // FAQ Accordions
  const faqQuestions = document.querySelectorAll(".faq-question");
  faqQuestions.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const isOpen = item.classList.toggle("is-open");
      btn.setAttribute("aria-expanded", String(isOpen));
    });
  });

  // Testimonials Carousel (2 pages of 3 cards)
  const prevBtn = document.getElementById("prevTestimonial");
  const nextBtn = document.getElementById("nextTestimonial");
  const cards = document.querySelectorAll(".testimonial-card");
  let currentSlide = 0;
  const totalSlides = 2;

  function renderSlide(slideIndex) {
    currentSlide = slideIndex;
    cards.forEach((card) => {
      const cardSlide = Number(card.getAttribute("data-slide"));
      card.classList.toggle("is-hidden", cardSlide !== currentSlide);
    });
    if (prevBtn && nextBtn) {
      prevBtn.disabled = currentSlide === 0;
      nextBtn.disabled = currentSlide === totalSlides - 1;
      prevBtn.classList.toggle("active", currentSlide > 0);
      nextBtn.classList.toggle("active", currentSlide < totalSlides - 1);
    }
  }

  if (prevBtn && nextBtn) {
    prevBtn.addEventListener("click", () => {
      if (currentSlide > 0) renderSlide(currentSlide - 1);
    });
    nextBtn.addEventListener("click", () => {
      if (currentSlide < totalSlides - 1) renderSlide(currentSlide + 1);
    });
  }

  // Consultation / Availability / Plan Modal
  const modal = document.getElementById("actionModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalSubtitle = document.getElementById("modalSubtitle");
  const modalClose = document.getElementById("modalClose");
  const modalForm = document.getElementById("modalForm");
  const modalZip = document.getElementById("modalZip");
  const modalEmail = document.getElementById("modalEmail");
  const modalFeedback = document.getElementById("modalFeedback");

  function openModal(title, subtitle) {
    if (!modal) return;
    modalTitle.textContent = title;
    modalSubtitle.textContent = subtitle;
    modalFeedback.hidden = true;
    if (modalZip) modalZip.value = "";
    if (modalEmail) modalEmail.value = "";
    modal.hidden = false;
    if (modalZip) modalZip.focus();
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  const modalCopy = {
    call: [
      "Call Now — Instant Callback",
      "Enter your ZIP code and email and a specialist will connect you with the best Spectrum, AT&T, Optimum, WOW!, or Kinetic offer."
    ],
    availability: [
      "Check Provider Availability",
      "Enter your ZIP code and email to see Spectrum, AT&T, Optimum, WOW!, and Kinetic plans in your area."
    ],
    consultation: [
      "Book Your Free Consultation",
      "Share your ZIP code and email—our advisors will compare top home internet, Wi-Fi, and Cable TV bundles for you."
    ],
    "service-internet": [
      "Home Internet & Wi-Fi Plans",
      "Enter your ZIP code and email to view fiber and cable speeds available at your home."
    ],
    "service-tv": [
      "Cable TV & Bundle Deals",
      "Enter your ZIP code and email to explore HD/4K Cable TV channel lineups and bundle savings."
    ]
  };

  document.querySelectorAll("[data-modal]").forEach((trigger) => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const type = trigger.getAttribute("data-modal");
      const [title, subtitle] = modalCopy[type] || modalCopy.consultation;
      openModal(title, subtitle);
    });
  });

  document.querySelectorAll("[data-plan]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const plan = btn.getAttribute("data-plan");
      openModal(
        `Select ${plan}`,
        "Enter your ZIP code and email to check provider eligibility and lock in this rate."
      );
    });
  });

  if (modalClose) modalClose.addEventListener("click", closeModal);
  if (modal) {
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal();
    });
  }
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeModal();
  });

  if (modalForm) {
    modalForm.addEventListener("submit", (e) => {
      e.preventDefault();
      modalFeedback.textContent = `Thanks! We found available provider plans for ${modalZip.value} and sent details to ${modalEmail.value}.`;
      modalFeedback.hidden = false;
    });
  }
});
