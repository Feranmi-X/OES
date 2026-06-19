
      /* ---------- WhatsApp business number ---------- */
      const WHATSAPP_NUMBER = "2348000000000"; // <-- replace with your number, no + or spaces

      /* ---------- Footer year ---------- */
      document.getElementById("footer-year").textContent =
        new Date().getFullYear();

      /* ---------- Scroll progress bar ---------- */
      const progressBar = document.getElementById("scroll-progress");
      function updateProgress() {
        const h = document.documentElement;
        const scrolled = h.scrollTop;
        const height = h.scrollHeight - h.clientHeight;
        const pct = height > 0 ? (scrolled / height) * 100 : 0;
        progressBar.style.width = pct + "%";
      }
      document.addEventListener("scroll", updateProgress, { passive: true });

      /* ---------- Back to top ---------- */
      const backTop = document.getElementById("back-top");
      function toggleBackTop() {
        if (window.scrollY > 500) {
          backTop.classList.add("opacity-100", "pointer-events-auto");
          backTop.classList.remove("opacity-0", "pointer-events-none");
        } else {
          backTop.classList.remove("opacity-100", "pointer-events-auto");
          backTop.classList.add("opacity-0", "pointer-events-none");
        }
      }
      document.addEventListener("scroll", toggleBackTop, { passive: true });
      backTop.addEventListener("click", () =>
        window.scrollTo({ top: 0, behavior: "smooth" }),
      );

      /* ---------- Hamburger / mobile nav (works across phone, tablet, laptop) ---------- */
      const hamburger = document.getElementById("hamburger");
      const mobileNav = document.getElementById("mobile-nav");
      const hamLines = hamburger.querySelectorAll(".ham-line");

      function openMobileNav() {
        mobileNav.classList.remove(
          "-translate-y-2.5",
          "opacity-0",
          "pointer-events-none",
        );
        mobileNav.classList.add(
          "translate-y-0",
          "opacity-100",
          "pointer-events-auto",
        );
        hamburger.setAttribute("aria-expanded", "true");
        hamLines[0].style.transform = "rotate(45deg) translate(4px, 5px)";
        hamLines[1].style.opacity = "0";
        hamLines[2].style.transform = "rotate(-45deg) translate(4px, -5px)";
        document.body.style.overflow = "hidden";
      }
      function closeMobileNav() {
        mobileNav.classList.add(
          "-translate-y-2.5",
          "opacity-0",
          "pointer-events-none",
        );
        mobileNav.classList.remove(
          "translate-y-0",
          "opacity-100",
          "pointer-events-auto",
        );
        hamburger.setAttribute("aria-expanded", "false");
        hamLines[0].style.transform = "";
        hamLines[1].style.opacity = "";
        hamLines[2].style.transform = "";
        document.body.style.overflow = "";
      }
      function isMobileNavOpen() {
        return mobileNav.classList.contains("opacity-100");
      }
      hamburger.addEventListener("click", () => {
        isMobileNavOpen() ? closeMobileNav() : openMobileNav();
      });
      // close when a link inside is tapped
      mobileNav
        .querySelectorAll("a")
        .forEach((a) => a.addEventListener("click", closeMobileNav));
      // close if user resizes into desktop breakpoint (rotating tablet, laptop window resize)
      window.addEventListener("resize", () => {
        if (window.innerWidth >= 1024 && isMobileNavOpen()) closeMobileNav();
      });
      // close on outside click / tap
      document.addEventListener("click", (e) => {
        if (
          isMobileNavOpen() &&
          !mobileNav.contains(e.target) &&
          !hamburger.contains(e.target)
        ) {
          closeMobileNav();
        }
      });
      // close on Escape
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && isMobileNavOpen()) closeMobileNav();
      });

      /* ---------- Active nav link on scroll ---------- */
      const sections = [
        "hero",
        "services",
        "projects",
        "process",
        "about",
        "contact",
      ]
        .map((id) => document.getElementById(id))
        .filter(Boolean);
      const navLinks = document.querySelectorAll(".nav-link");
      function setActiveLink() {
        let current = sections[0]?.id;
        const offset = 120;
        sections.forEach((sec) => {
          if (window.scrollY + offset >= sec.offsetTop) current = sec.id;
        });
        navLinks.forEach((link) => {
          const match = link.getAttribute("href") === `#${current}`;
          link.classList.toggle("text-purple-light", match);
        });
      }
      document.addEventListener("scroll", setActiveLink, { passive: true });
      setActiveLink();

      /* ---------- Typewriter hero text ---------- */
      const typedEl = document.getElementById("typed-text");
      const phrases = ["Experiences.", "Platforms.", "Products.", "Solutions."];
      let phraseIdx = 0,
        charIdx = 0,
        deleting = false;
      function typeLoop() {
        const current = phrases[phraseIdx];
        if (!deleting) {
          charIdx++;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === current.length) {
            deleting = true;
            setTimeout(typeLoop, 1400);
            return;
          }
        } else {
          charIdx--;
          typedEl.textContent = current.slice(0, charIdx);
          if (charIdx === 0) {
            deleting = false;
            phraseIdx = (phraseIdx + 1) % phrases.length;
          }
        }
        setTimeout(typeLoop, deleting ? 45 : 90);
      }
      typeLoop();

      /* ---------- Hero entrance animation ---------- */
      window.addEventListener("DOMContentLoaded", () => {
        const seq = [
          [".hero-eyebrow", 0],
          [".hero-title", 150],
          ["#hero-sub", 300],
          ["#hero-actions", 450],
          ["#hero-stats", 600],
          ["#hero-art", 300],
        ];
        seq.forEach(([sel, delay]) => {
          const el = document.querySelector(sel);
          if (!el) return;
          setTimeout(() => {
            el.style.transition = "opacity .8s ease, transform .8s ease";
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }, delay);
        });
      });

      /* ---------- Animated stat counters ---------- */
      const statEls = document.querySelectorAll(".stat-num");
      let statsAnimated = false;
      function animateStats() {
        if (statsAnimated) return;
        const heroStats = document.getElementById("hero-stats");
        const rect = heroStats.getBoundingClientRect();
        if (rect.top > window.innerHeight) return;
        statsAnimated = true;
        statEls.forEach((el) => {
          const target = parseInt(el.dataset.target, 10);
          let cur = 0;
          const step = Math.max(1, Math.ceil(target / 40));
          const tick = () => {
            cur += step;
            if (cur >= target) {
              el.textContent = target;
            } else {
              el.textContent = cur;
              requestAnimationFrame(tick);
            }
          };
          tick();
        });
      }
      document.addEventListener("scroll", animateStats, { passive: true });
      animateStats();

      /* ---------- Scroll reveal (IntersectionObserver) ---------- */
      const revealEls = document.querySelectorAll(".reveal");
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.style.transition =
                "opacity .7s cubic-bezier(.4,0,.2,1), transform .7s cubic-bezier(.4,0,.2,1)";
              entry.target.style.opacity = "1";
              entry.target.style.transform = "translateY(0)";
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15 },
      );
      revealEls.forEach((el) => revealObserver.observe(el));

      /* ---------- Skill bar fill on view ---------- */
      const skillFills = document.querySelectorAll(".skill-fill");
      const skillObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.style.width = entry.target.dataset.width + "%";
              skillObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.3 },
      );
      skillFills.forEach((el) => skillObserver.observe(el));

      /* ---------- Project filter ---------- */
      const filterBtns = document.querySelectorAll(".filter-btn");
      const projectCards = document.querySelectorAll(".project-card");
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          filterBtns.forEach((b) => {
            b.classList.remove(
              "active",
              "border-purple",
              "text-purple-light",
              "bg-purple/35",
            );
            b.classList.add("border-bord", "text-muted");
          });
          btn.classList.add(
            "active",
            "border-purple",
            "text-purple-light",
            "bg-purple/35",
          );
          btn.classList.remove("border-bord", "text-muted");

          const filter = btn.dataset.filter;
          projectCards.forEach((card) => {
            const show = filter === "all" || card.dataset.category === filter;
            card.style.display = show ? "" : "none";
          });
        });
      });

      /* ---------- Project preview modal ---------- */
      const modal = document.getElementById("modal");
      const modalBox = document.getElementById("modal-box");
      const modalIframe = document.getElementById("modal-iframe");
      const modalTitle = document.getElementById("modal-title");
      const modalUrl = document.getElementById("modal-url");
      const modalExt = document.getElementById("modal-ext");
      const modalClose = document.getElementById("modal-close");

      function openModal(url, title) {
        if (!url) {
          alert(
            "Add a live URL to this project's data-url attribute to enable the preview.",
          );
          return;
        }
        modalTitle.textContent = title || "Project Preview";
        modalUrl.textContent = url;
        modalUrl.href = url;
        modalExt.href = url;
        modalIframe.src = url;
        modal.classList.remove("opacity-0", "pointer-events-none");
        modal.classList.add("opacity-100", "pointer-events-auto");
        modalBox.classList.remove("scale-95");
        modalBox.classList.add("scale-100");
        document.body.style.overflow = "hidden";
      }
      function closeModal() {
        modal.classList.add("opacity-0", "pointer-events-none");
        modal.classList.remove("opacity-100", "pointer-events-auto");
        modalBox.classList.add("scale-95");
        modalBox.classList.remove("scale-100");
        modalIframe.src = "about:blank";
        document.body.style.overflow = "";
      }
      document.querySelectorAll(".project-card").forEach((card) => {
        const url = card.dataset.url;
        const title = card.dataset.title;
        const modalBtn = card.querySelector(".preview-btn-modal");
        const extLink = card.querySelector(".preview-btn-ext");
        if (extLink) extLink.href = url || "#";
        if (modalBtn) {
          modalBtn.addEventListener("click", (e) => {
            e.stopPropagation();
            openModal(url, title);
          });
        }
        card.addEventListener("click", () => openModal(url, title));
      });
      modalClose.addEventListener("click", closeModal);
      modal.addEventListener("click", (e) => {
        if (e.target === modal) closeModal();
      });
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
      });

      /* ---------- Toast ---------- */
      const toast = document.getElementById("toast");
      const toastMsg = document.getElementById("toast-msg");
      function showToast(msg) {
        toastMsg.textContent = msg;
        toast.classList.add("translate-y-0", "opacity-100");
        toast.classList.remove("translate-y-[120px]", "opacity-0");
        setTimeout(() => {
          toast.classList.remove("translate-y-0", "opacity-100");
          toast.classList.add("translate-y-[120px]", "opacity-0");
        }, 3500);
      }

      /* ---------- Contact form -> WhatsApp ---------- */
      const form = document.getElementById("contact-form");
      form.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("f-name").value.trim();
        const email = document.getElementById("f-email").value.trim();
        const phone = document.getElementById("f-phone").value.trim();
        const type = document.getElementById("f-type").value;
        const budget = document.getElementById("f-budget").value;
        const timeline = document.getElementById("f-timeline").value;
        const message = document.getElementById("f-message").value.trim();

        if (!name || !email || !message) {
          showToast("⚠️ Please fill in all required fields.");
          return;
        }

        const lines = [
          `*New Project Inquiry*`,
          `Name: ${name}`,
          `Email: ${email}`,
          phone ? `Phone: ${phone}` : null,
          type ? `Project Type: ${type}` : null,
          budget ? `Budget: ${budget}` : null,
          timeline ? `Timeline: ${timeline}` : null,
          ``,
          `Project details:`,
          message,
        ].filter(Boolean);

        const text = encodeURIComponent(lines.join("\n"));
        const waUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${text}`;
        showToast("✅ Opening WhatsApp...");
        window.open(waUrl, "_blank");
        form.reset();
      });

      /* ---------- Floating particles (ambient background) ---------- */
      (function initParticles() {
        const container = document.getElementById("particles");
        if (!container || window.matchMedia("(max-width: 767px)").matches)
          return;
        const count = 18;
        for (let i = 0; i < count; i++) {
          const p = document.createElement("span");
          const size = Math.random() * 3 + 1;
          p.className = "absolute rounded-full bg-purple-light animate-floatUp";
          p.style.width = size + "px";
          p.style.height = size + "px";
          p.style.left = Math.random() * 100 + "%";
          p.style.animationDuration = 8 + Math.random() * 10 + "s";
          p.style.animationDelay = Math.random() * 10 + "s";
          container.appendChild(p);
        }
      })();
    