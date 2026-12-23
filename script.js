/* ==========================================================================
   Sanjai R — Portfolio Interactivity
   Zero-dependency vanilla JS for theme, filters, modal, copy, and nav.
   ========================================================================== */

(function () {
  "use strict";

  // Project case-study data (edit githubUrl with exact repo links when published)
  const PROJECTS = {
    "tourist-assistant": {
      category: "AI Web App",
      title: "Personal Tourist Assistant",
      overview:
        "A Google Gemini AI-powered travel web application built to help travelers plan personalized itineraries, track trip expenses, and explore real-time recommendations in one responsive workspace.",
      highlights: [
        "Engineered a Google Gemini AI-powered travel web app that generates personalized itineraries, tracks expenses, and delivers real-time recommendations.",
        "Built a responsive dashboard featuring interactive data visualizations and clean, reusable layout patterns.",
        "Structured the frontend using modular TypeScript components and utility-first Tailwind CSS styling for maintainability."
      ],
      stack: ["React", "TypeScript", "Tailwind CSS", "Google Gemini AI"],
      githubUrl: "https://github.com/sanjair1"
    },
    "virtual-mouse": {
      category: "Computer Vision",
      title: "Eye-Controlled Virtual Mouse",
      overview:
        "A real-time computer vision project designed for hands-free cursor control using webcam-based eye tracking, prioritizing smooth motion and responsive interaction.",
      highlights: [
        "Developed a real-time computer vision system enabling hands-free cursor movement through webcam eye tracking.",
        "Tuned frame processing pipelines with OpenCV and NumPy to maintain responsive tracking performance.",
        "Implemented cursor smoothing to reduce jitter and improve overall pointing precision."
      ],
      stack: ["Python", "OpenCV", "NumPy"],
      githubUrl: "https://github.com/sanjair1"
    },
    "sports-management": {
      category: "Full-Stack Web Platform",
      title: "Sports Activities Management System",
      overview:
        "A full-stack management platform built with Flask and MySQL to organize players, teams, schedules, and sporting events with real-time notifications.",
      highlights: [
        "Built an end-to-end platform to manage players, teams, schedules, and events with real-time notifications.",
        "Designed relational MySQL schemas and structured Flask routes to streamline administrative tracking.",
        "Connected responsive HTML5, CSS3, and JavaScript interfaces with backend data workflows."
      ],
      stack: ["Python", "Flask", "HTML5", "CSS3", "JavaScript", "MySQL"],
      githubUrl: "https://github.com/sanjair1"
    }
  };

  // Current year in footer
  const yearEl = document.getElementById("current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Theme toggle
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  function setTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("sr-theme", theme);
    } catch (e) {
      // Ignore storage errors in restricted contexts
    }
    if (themeToggle) {
      const nextLabel = theme === "dark" ? "Switch to light mode" : "Switch to dark mode";
      themeToggle.setAttribute("aria-label", nextLabel);
      themeToggle.setAttribute("title", nextLabel);
    }
  }

  setTheme(root.getAttribute("data-theme") === "dark" ? "dark" : "light");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme");
      setTheme(current === "dark" ? "light" : "dark");
    });
  }

  // Sticky header scroll state
  const header = document.getElementById("site-header");
  function updateHeaderState() {
    if (!header) return;
    header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeaderState();
  window.addEventListener("scroll", updateHeaderState, { passive: true });

  // Mobile navigation drawer
  const mobileBtn = document.getElementById("mobile-menu-toggle");
  const mobileNav = document.getElementById("mobile-nav");

  function closeMobileNav() {
    if (!mobileBtn || !mobileNav) return;
    mobileBtn.setAttribute("aria-expanded", "false");
    mobileBtn.setAttribute("aria-label", "Open navigation menu");
    mobileNav.hidden = true;
  }

  if (mobileBtn && mobileNav) {
    mobileBtn.addEventListener("click", () => {
      const isOpen = mobileBtn.getAttribute("aria-expanded") === "true";
      mobileBtn.setAttribute("aria-expanded", String(!isOpen));
      mobileBtn.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
      mobileNav.hidden = isOpen;
    });

    mobileNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMobileNav);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 820) closeMobileNav();
    });
  }

  // Active nav link highlight on scroll
  const navLinks = Array.from(document.querySelectorAll(".nav-links a"));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  // Scroll reveal animations
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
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
    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add("is-visible"));
  }

  // Project category filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const categories = (card.getAttribute("data-category") || "").split(/\s+/);
        const matches = filter === "all" || categories.includes(filter);
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Accessible project case-study modal
  const modal = document.getElementById("project-modal");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalOverview = document.getElementById("modal-overview");
  const modalHighlights = document.getElementById("modal-highlights");
  const modalTags = document.getElementById("modal-tags");
  const modalGithubLink = document.getElementById("modal-github-link");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCloseSecondary = document.getElementById("modal-close-secondary");
  let lastTrigger = null;

  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS[projectId];
    if (!project || !modal) return;

    lastTrigger = triggerEl || document.activeElement;

    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalOverview.textContent = project.overview;

    modalHighlights.innerHTML = "";
    project.highlights.forEach((point) => {
      const li = document.createElement("li");
      li.textContent = point;
      modalHighlights.appendChild(li);
    });

    modalTags.innerHTML = "";
    project.stack.forEach((tech) => {
      const span = document.createElement("span");
      span.className = "tag";
      span.textContent = tech;
      modalTags.appendChild(span);
    });

    modalGithubLink.setAttribute("href", project.githubUrl);

    modal.hidden = false;
    document.body.style.overflow = "hidden";
    if (modalCloseBtn) modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  document.querySelectorAll(".project-detail-trigger").forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project-id"), btn);
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalCloseSecondary) modalCloseSecondary.addEventListener("click", closeProjectModal);

  if (modal) {
    modal.addEventListener("click", (event) => {
      if (event.target === modal) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeProjectModal();
      closeMobileNav();
    }
  });

  // Toast notifications
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2600);
  }

  // Copy email buttons
  document.querySelectorAll(".copy-email-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const email = btn.getAttribute("data-email") || "sanjair285@gmail.com";
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast(`Copied ${email} to clipboard`);
      } catch (e) {
        showToast(`Email: ${email}`);
      }
    });
  });

  // Contact form -> pre-filled mailto draft (100% static friendly for GitHub Pages)
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !message) {
        showToast("Please fill in all fields.");
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
      const body = encodeURIComponent(
        `Hi Sanjai,\n\n${message}\n\nBest regards,\n${name}\n(${email})`
      );

      window.location.href = `mailto:sanjair285@gmail.com?subject=${subject}&body=${body}`;
      showToast("Opening your email client...");
    });
  }
})();
