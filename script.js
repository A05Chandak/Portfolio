const menuButton = document.querySelector(".menu-button");
const navLinks = document.querySelector(".nav-links");
const navItems = [...document.querySelectorAll(".nav-link")];
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const coarsePointer = window.matchMedia("(hover: none), (pointer: coarse)").matches;

function closeMenu() {
  navLinks?.classList.remove("is-open");
  menuButton?.setAttribute("aria-expanded", "false");
  menuButton?.setAttribute("aria-label", "Open navigation");
}

menuButton?.addEventListener("click", () => {
  const isOpen = navLinks?.classList.toggle("is-open") ?? false;
  menuButton.setAttribute("aria-expanded", String(isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

navLinks?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", closeMenu);
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeMenu();
});

document.addEventListener("click", (event) => {
  if (!navLinks?.classList.contains("is-open")) return;
  if (navLinks.contains(event.target) || menuButton?.contains(event.target)) return;
  closeMenu();
});

const revealElements = document.querySelectorAll("[data-reveal]");
if (reducedMotion || !("IntersectionObserver" in window)) {
  revealElements.forEach((element) => element.classList.add("is-visible"));
} else {
  const revealObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -24px 0px" }
  );
  revealElements.forEach((element) => revealObserver.observe(element));
}

const trackedSections = ["work", "about", "skills", "contact"]
  .map((id) => document.getElementById(id))
  .filter(Boolean);

if ("IntersectionObserver" in window) {
  const sectionObserver = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!visible) return;
      navItems.forEach((link) => {
        const active = link.hash === `#${visible.target.id}`;
        link.classList.toggle("active", active);
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    },
    { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] }
  );
  trackedSections.forEach((section) => sectionObserver.observe(section));
}

const roleWords = [...document.querySelectorAll(".role-word")];
const roleRotator = document.querySelector(".role-rotator");
if (roleWords.length && roleRotator) {
  let activeRole = 0;
  const updateRole = (index) => {
    roleWords.forEach((word, wordIndex) => {
      const active = wordIndex === index;
      word.classList.toggle("is-active", active);
      word.setAttribute("aria-hidden", String(!active));
    });
    roleRotator.setAttribute("aria-label", roleWords[index].textContent.trim());
  };
  updateRole(activeRole);
  if (!reducedMotion) {
    window.setInterval(() => {
      activeRole = (activeRole + 1) % roleWords.length;
      updateRole(activeRole);
    }, 3500);
  }
}

const counters = document.querySelectorAll("[data-counter]");
if (reducedMotion || !("IntersectionObserver" in window)) {
  counters.forEach((counter) => {
    counter.textContent = `${counter.dataset.counter}${counter.dataset.suffix ?? ""}`;
  });
} else {
  const counterObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const element = entry.target;
        const target = Number(element.dataset.counter);
        const suffix = element.dataset.suffix ?? "";
        const duration = 1100;
        const start = performance.now();
        const tick = (now) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - (1 - progress) ** 4;
          element.textContent = `${Math.round(target * eased)}${suffix}`;
          if (progress < 1) window.requestAnimationFrame(tick);
        };
        window.requestAnimationFrame(tick);
        observer.unobserve(element);
      });
    },
    { threshold: 0.6 }
  );
  counters.forEach((counter) => counterObserver.observe(counter));
}

const searchDemo = document.querySelector("[data-search-demo]");
if (searchDemo) {
  const searchForm = searchDemo.querySelector(".search-controls");
  const searchInput = searchDemo.querySelector("input[type='search']");
  const searchResults = [...searchDemo.querySelectorAll(".search-result")];
  const stages = [...document.querySelectorAll(".pipeline-stage[data-stage]")];
  const searchStatus = searchDemo.querySelector(".search-status");

  const filterStages = () => {
    const query = searchInput?.value.trim().toLowerCase() ?? "";
    let visibleCount = 0;
    searchResults.forEach((result) => {
      const terms = result.dataset.searchTerms ?? "";
      const matches = !query || query.split(/\s+/).every((term) => terms.includes(term));
      result.hidden = !matches;
      if (matches) visibleCount += 1;
    });

    stages.forEach((stage) => stage.classList.remove("is-selected", "is-muted"));
    searchResults.forEach((result) => result.classList.remove("is-selected"));
    if (!searchStatus) return;
    searchStatus.textContent = visibleCount
      ? `${visibleCount} pipeline stage${visibleCount === 1 ? "" : "s"} shown.`
      : `No stages match “${query}”.`;
  };

  searchForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    filterStages();
  });
  searchInput?.addEventListener("input", filterStages);
  searchResults.forEach((result) => {
    result.addEventListener("click", () => {
      const selectedStage = result.dataset.stageResult;
      if (!selectedStage) return;
      searchResults.forEach((item) => item.classList.toggle("is-selected", item === result));
      stages.forEach((stage) => {
        const selected = stage.dataset.stage === selectedStage;
        stage.classList.toggle("is-selected", selected);
        stage.classList.toggle("is-muted", !selected);
      });
      if (searchStatus) {
        searchStatus.textContent = `${result.querySelector("b")?.textContent ?? "Pipeline"} stage highlighted.`;
      }
    });
  });
}

const heroArt = document.querySelector("#hero-art");
if (!coarsePointer && !reducedMotion) {
  document.addEventListener(
    "pointermove",
    (event) => {
      document.documentElement.style.setProperty("--cursor-x", `${event.clientX}px`);
      document.documentElement.style.setProperty("--cursor-y", `${event.clientY}px`);
      if (!heroArt) return;
      const bounds = heroArt.getBoundingClientRect();
      const offsetX = (event.clientX - (bounds.left + bounds.width / 2)) / bounds.width;
      const offsetY = (event.clientY - (bounds.top + bounds.height / 2)) / bounds.height;
      heroArt.style.setProperty("--art-x", `${offsetX * 9}px`);
      heroArt.style.setProperty("--art-y", `${offsetY * 7}px`);
    },
    { passive: true }
  );
}

if (!coarsePointer && !reducedMotion) {
  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("pointermove", (event) => {
      const bounds = button.getBoundingClientRect();
      const offsetX = event.clientX - bounds.left - bounds.width / 2;
      const offsetY = event.clientY - bounds.top - bounds.height / 2;
      button.style.transform = `translate3d(${offsetX * 0.08}px, ${offsetY * 0.12}px, 0)`;
    });
    button.addEventListener("pointerleave", () => {
      button.style.transform = "";
    });
  });
}

const copyButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector(".copy-status");
copyButton?.addEventListener("click", async () => {
  const email = copyButton.dataset.copyEmail;
  if (!email || !copyStatus) return;
  try {
    await navigator.clipboard.writeText(email);
    copyStatus.textContent = "Email copied";
    copyButton.setAttribute("aria-label", "Email address copied to clipboard");
  } catch (error) {
    copyStatus.textContent = "Copy unavailable — use the email link above.";
    copyButton.setAttribute("aria-label", "Clipboard access unavailable");
    console.error("Could not copy the contact email to the clipboard.", error);
  }
});
