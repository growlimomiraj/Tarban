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
    move: [
      "Start Your Move with Turbonet",
      "Enter your new ZIP code and email to transfer your service or compare same-day Spectrum, AT&T, Optimum, WOW!, and Kinetic installation."
    ],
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

  // Inline ZIP Code Availability Checker
  const zipCheckerForm = document.getElementById("zipCheckerForm");
  const zipCheckerInput = document.getElementById("zipCheckerInput");
  const zipCheckerResult = document.getElementById("zipCheckerResult");

  if (zipCheckerForm && zipCheckerInput && zipCheckerResult) {
    zipCheckerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const zip = zipCheckerInput.value.trim();
      if (!zip) return;

      const safeZip = zip.replace(/[<>&"']/g, "");
      zipCheckerResult.innerHTML = `
        <p>Great news! Top Home Internet, Wi-Fi &amp; Cable TV providers are available in <strong>${safeZip}</strong>:</p>
        <div class="zip-provider-tags">
          <span class="zip-provider-tag">Spectrum</span>
          <span class="zip-provider-tag">AT&amp;T</span>
          <span class="zip-provider-tag">Optimum</span>
          <span class="zip-provider-tag">WOW!</span>
          <span class="zip-provider-tag">Kinetic</span>
        </div>
        <button type="button" class="btn btn-primary btn-sm" id="zipCallNowBtn">Call Now for Best Deal</button>
      `;
      zipCheckerResult.hidden = false;

      const zipCallNowBtn = document.getElementById("zipCallNowBtn");
      if (zipCallNowBtn) {
        zipCallNowBtn.addEventListener("click", () => {
          openModal(
            `Best Plans for ZIP ${safeZip}`,
            "Enter your email to get an instant callback comparing Spectrum, AT&T, Optimum, WOW!, and Kinetic."
          );
          if (modalZip) modalZip.value = zip;
          if (modalEmail) modalEmail.focus();
        });
      }
    });
  }

  // ================= SCROLL ANIMATIONS & PROGRESS BAR =================
  const progressBar = document.createElement("div");
  progressBar.className = "scroll-progress-bar";
  document.body.prepend(progressBar);

  function updateScrollUI() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
    progressBar.style.width = `${pct}%`;
    if (navbar) {
      navbar.classList.toggle("is-scrolled", scrollTop > 18);
    }
  }

  window.addEventListener("scroll", updateScrollUI, { passive: true });
  updateScrollUI();

  // Assign scroll reveal classes + staggered delays across sections
  const revealGroups = [
    { selector: ".hero-content", variant: "reveal-left", stagger: 0 },
    { selector: ".hero-visual", variant: "reveal-right", stagger: 0 },
    { selector: ".zip-checker-box", variant: "reveal-scale", stagger: 0 },
    { selector: ".move-banner-card", variant: "reveal-scale", stagger: 0 },
    { selector: ".why-visual", variant: "reveal-left", stagger: 0 },
    { selector: ".why-content .section-title, .why-feature", variant: "", stagger: 100 },
    { selector: ".specialty-section .section-title", variant: "", stagger: 0 },
    { selector: ".specialty-card", variant: "", stagger: 120 },
    { selector: ".integrate-content", variant: "reveal-left", stagger: 0 },
    { selector: ".integrate-visual", variant: "reveal-right", stagger: 0 },
    { selector: ".stats-intro", variant: "reveal-left", stagger: 0 },
    { selector: ".stat-item", variant: "reveal-scale", stagger: 120 },
    { selector: ".pricing-table-wrapper, .pricing-mobile-view .section-title", variant: "", stagger: 0 },
    { selector: ".pricing-mobile-card", variant: "", stagger: 110 },
    { selector: ".testimonials-header", variant: "", stagger: 0 },
    { selector: ".testimonial-card:not(.is-hidden)", variant: "", stagger: 120 },
    { selector: ".faq-section .section-title", variant: "", stagger: 0 },
    { selector: ".faq-item", variant: "", stagger: 75 },
    { selector: ".footer-brand, .footer-col", variant: "", stagger: 80 }
  ];

  const allRevealEls = [];
  revealGroups.forEach(({ selector, variant, stagger }) => {
    const els = document.querySelectorAll(selector);
    els.forEach((el, idx) => {
      el.classList.add("reveal");
      if (variant) el.classList.add(variant);
      if (stagger > 0) el.style.setProperty("--reveal-delay", `${idx * stagger}ms`);
      allRevealEls.push(el);
    });
  });

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!prefersReduced && "IntersectionObserver" in window) {
    document.documentElement.classList.add("js-reveal-ready");

    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    allRevealEls.forEach((el) => revealObserver.observe(el));
  }

  // Animated Stat Counter on Scroll (50+, 10k, 1M+)
  const statValues = document.querySelectorAll(".stat-value");
  if (!prefersReduced && "IntersectionObserver" in window && statValues.length) {
    const statObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const el = entry.target;
          const raw = el.textContent.trim();
          const match = raw.match(/^(\d+)(.*)$/);
          if (match) {
            const target = parseInt(match[1], 10);
            const suffix = match[2];
            const duration = 1100;
            const start = performance.now();
            function tick(now) {
              const progress = Math.min((now - start) / duration, 1);
              const eased = 1 - Math.pow(1 - progress, 3);
              const val = Math.max(1, Math.round(target * eased));
              el.textContent = `${val}${suffix}`;
              if (progress < 1) requestAnimationFrame(tick);
              else el.textContent = raw;
            }
            requestAnimationFrame(tick);
          }
          observer.unobserve(el);
        });
      },
      { threshold: 0.4 }
    );
    statValues.forEach((el) => statObserver.observe(el));
  }
});
