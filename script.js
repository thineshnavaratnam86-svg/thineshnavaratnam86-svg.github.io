const projectDetailsData = {
  "memo-matrix": {
    tag: "Full-Stack Web Application",
    title: "Memo Matrix",
    body: "A full-stack browser-based memory card game engineered as a HackYourFuture Foundation Project. Designed with modular JavaScript architecture, responsive CSS grid layouts, and a persistent backend leaderboard.",
    highlights: [
      "Built RESTful endpoints in Node.js and Express connected to a PostgreSQL database.",
      "Implemented multiple difficulty tiers, custom card decks, move counters, and audio feedback.",
      "Structured code using immutable const declarations and clean separation of concerns.",
    ],
  },
  hyfbay: {
    tag: "Frontend E-Commerce UI",
    title: "hyfBay Product Explorer",
    body: "An interactive product discovery interface enabling users to browse, search, filter, and sort catalog listings instantaneously in the browser.",
    highlights: [
      "Real-time keyword search and dynamic DOM rendering without page reloads.",
      "Multi-parameter filtering by price ceiling and customer ratings.",
      "Responsive layout engineered with semantic HTML5 and modular CSS.",
    ],
  },
  "voice-assistant": {
    tag: "Browser Speech Interface",
    title: "Talk-to-Your-Computer",
    body: "A hands-free web assistant powered by browser speech recognition that listens to spoken commands and triggers dynamic actions and audio responses.",
    highlights: [
      "Integrated Artyom.js and the Web Speech API for voice command parsing.",
      "Bundled modular JavaScript assets with Parcel for fast local and production builds.",
      "Designed clear visual feedback states for listening, processing, and speaking.",
    ],
  },
  "restful-api": {
    tag: "Backend Architecture",
    title: "RESTful Webserver & API Integration",
    body: "A backend service built with Node.js and Express providing structured JSON resources, database persistence, and live frontend dashboard integration.",
    highlights: [
      "Designed clean CRUD routes with proper HTTP status codes and error handling.",
      "Validated all API endpoints thoroughly using Postman collections.",
      "Connected relational SQLite and PostgreSQL schemas for reliable data storage.",
    ],
  },
  calculators: {
    tag: "Analytical & Financial Tools",
    title: "Financial & Utility Web Calculators",
    body: "A collection of browser-based analytical calculators combining quantitative mathematics and CIMA management accounting principles with clean JavaScript logic.",
    highlights: [
      "Accurate budget tracking, cost estimation, and usage analytics calculators.",
      "Strict input validation and immediate visual summaries for end users.",
      "Zero-dependency vanilla JavaScript implementation.",
    ],
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // Set current year in footer
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Sticky header transition on scroll
  const siteHeader = document.querySelector(".site-header");
  const handleScroll = () => {
    if (!siteHeader) return;
    if (window.scrollY > 40) {
      siteHeader.classList.add("scrolled");
    } else {
      siteHeader.classList.remove("scrolled");
    }
  };
  window.addEventListener("scroll", handleScroll, { passive: true });
  handleScroll();

  // Mobile navigation toggle
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const navLinks = document.getElementById("navLinks");
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener("click", () => {
      const isOpen = navLinks.classList.toggle("open");
      mobileMenuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        mobileMenuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedFilter = btn.dataset.filter;

      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      projectCards.forEach((card) => {
        const category = card.dataset.category;
        if (selectedFilter === "all" || category === selectedFilter) {
          card.classList.remove("hidden");
        } else {
          card.classList.add("hidden");
        }
      });
    });
  });

  // Project details modal
  const modal = document.getElementById("projectModal");
  const modalCloseBtn = document.getElementById("modalCloseBtn");
  const modalTag = document.getElementById("modalTag");
  const modalTitle = document.getElementById("modalTitle");
  const modalBody = document.getElementById("modalBody");
  const modalHighlights = document.getElementById("modalHighlights");

  const openProjectModal = (projectKey) => {
    const info = projectDetailsData[projectKey];
    if (!info || !modal) return;

    modalTag.textContent = info.tag;
    modalTitle.textContent = info.title;
    modalBody.textContent = info.body;
    modalHighlights.innerHTML = info.highlights
      .map((item) => `<li>${item}</li>`)
      .join("");

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
  };

  const closeProjectModal = () => {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  };

  document.querySelectorAll(".project-detail-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.dataset.project);
    });
  });

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) {
        closeProjectModal();
      }
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
    }
  });

  // Contact form validation & mailto fallback
  const contactForm = document.getElementById("contactForm");
  const formFeedback = document.getElementById("formFeedback");

  if (contactForm && formFeedback) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const nameInput = document.getElementById("senderName");
      const emailInput = document.getElementById("senderEmail");
      const messageInput = document.getElementById("senderMessage");

      const name = nameInput.value.trim();
      const email = emailInput.value.trim();
      const message = messageInput.value.trim();

      if (!name || !email || !message) {
        formFeedback.style.color = "#c62828";
        formFeedback.textContent =
          "Please fill in your name, email, and message.";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`,
      );
      formFeedback.style.color = "#1b5e20";
      formFeedback.textContent =
        "Opening your email client to send the message...";
      window.location.href = `mailto:thineshnavaratnam86@gmail.com?subject=${subject}&body=${body}`;
      contactForm.reset();
    });
  }

  // IntersectionObserver for smooth scroll reveals
  const revealItems = document.querySelectorAll(".reveal-item");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("visible"));
  }
});
