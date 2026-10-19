(() => {
  const root = document.documentElement;
  const header = document.getElementById("siteHeader");
  const themeToggle = document.getElementById("themeToggle");
  const menuButton = document.getElementById("menuButton");
  const mobileMenu = document.getElementById("mobileMenu");
  const dialog = document.getElementById("projectDialog");
  const dialogContent = document.getElementById("dialogContent");
  const dialogClose = document.getElementById("dialogClose");
  const toast = document.getElementById("toast");
  const projectGrid = document.getElementById("projectGrid");
  const projectFilters = document.getElementById("projectFilters");
  let lastDialogTrigger = null;

  function updateThemeButton() {
    const dark = root.dataset.theme === "dark";
    themeToggle.setAttribute("aria-pressed", String(dark));
    themeToggle.setAttribute("aria-label", dark ? "Switch to light theme" : "Switch to dark theme");
    document.querySelector('meta[name="theme-color"]').content = dark ? "#0B0D0E" : "#F5F5F0";
  }

  themeToggle.addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    localStorage.setItem("rozel-theme", root.dataset.theme);
    updateThemeButton();
  });
  updateThemeButton();

  function setMenu(open) {
    menuButton.classList.toggle("open", open);
    mobileMenu.classList.toggle("open", open);
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileMenu.setAttribute("aria-hidden", String(!open));
    document.body.classList.toggle("menu-open", open);
  }

  menuButton.addEventListener("click", () => setMenu(!mobileMenu.classList.contains("open")));
  mobileMenu.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMenu(false)));

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");
    window.setTimeout(() => toast.classList.remove("show"), 3000);
  }

  function createElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text) element.textContent = text;
    return element;
  }

  function openProject(project, trigger) {
    lastDialogTrigger = trigger;
    const inner = createElement("div", "dialog-inner");
    inner.append(createElement("p", "section-number", project.categoryLabel));
    const title = createElement("h2", "", project.title);
    title.id = "dialogTitle";
    inner.append(title);

    const meta = createElement("div", "dialog-meta");
    [project.year, project.role, ...project.technologies].forEach((item) => meta.append(createElement("span", "", item)));
    inner.append(meta);
    [["Overview", project.caseStudy.overview], ["Context", project.caseStudy.problem], ["Approach", project.caseStudy.solution]].forEach(([heading, copy]) => {
      inner.append(createElement("h3", "", heading), createElement("p", "", copy));
    });
    inner.append(createElement("p", "truth-note", project.caseStudy.status));
    dialogContent.replaceChildren(inner);
    dialog.showModal();
  }

  function createProjectCard(project) {
    const article = createElement("article", "project-card");
    const visual = createElement("div", `project-visual ${project.visual}`);
    visual.append(createElement("span", "project-monogram", project.monogram));
    const body = createElement("div", "project-body");
    const meta = createElement("div", "project-meta");
    meta.append(createElement("span", "", project.categoryLabel), createElement("span", "", project.year));
    body.append(meta, createElement("h3", "", project.title), createElement("p", "", project.description));
    const footer = createElement("div", "project-footer");
    const tags = createElement("div", "project-tags");
    project.technologies.slice(0, 3).forEach((tag) => tags.append(createElement("span", "", tag)));
    const button = createElement("button", "text-button", "View details ↗");
    button.type = "button";
    button.addEventListener("click", () => openProject(project, button));
    footer.append(tags, button);
    body.append(footer);
    article.append(visual, body);
    return article;
  }

  function renderProjects(filter = "all") {
    const projects = window.ROZEL_PROJECTS.filter((project) => filter === "all" || project.categories.includes(filter));
    if (!projects.length) {
      const empty = createElement("div", "empty-state");
      empty.append(createElement("strong", "", "Ready for verified work"), createElement("p", "", "No confirmed project has been added to this category yet."));
      projectGrid.replaceChildren(empty);
      return;
    }
    projectGrid.replaceChildren(...projects.map(createProjectCard));
  }

  window.ROZEL_PROJECT_FILTERS.forEach((filter, index) => {
    const button = createElement("button", `filter-button${index === 0 ? " active" : ""}`, filter.label);
    button.type = "button";
    button.setAttribute("aria-pressed", String(index === 0));
    button.addEventListener("click", () => {
      projectFilters.querySelectorAll("button").forEach((item) => {
        item.classList.remove("active");
        item.setAttribute("aria-pressed", "false");
      });
      button.classList.add("active");
      button.setAttribute("aria-pressed", "true");
      renderProjects(filter.id);
    });
    projectFilters.append(button);
  });
  renderProjects();

  dialogClose.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    const bounds = dialog.getBoundingClientRect();
    const outside = event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
    if (outside) dialog.close();
  });
  dialog.addEventListener("close", () => lastDialogTrigger?.focus());

  const contactForm = document.getElementById("contactForm");
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const fields = {
      name: contactForm.elements.name,
      email: contactForm.elements.email,
      message: contactForm.elements.message
    };
    const messages = {
      name: fields.name.value.trim() ? "" : "Please enter your name.",
      email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.value) ? "" : "Please enter a valid email address.",
      message: fields.message.value.trim().length >= 10 ? "" : "Please add at least 10 characters."
    };

    Object.entries(fields).forEach(([key, field]) => {
      field.setAttribute("aria-invalid", String(Boolean(messages[key])));
      document.getElementById(`${key}Error`).textContent = messages[key];
    });
    const firstInvalid = Object.keys(messages).find((key) => messages[key]);
    if (firstInvalid) {
      fields[firstInvalid].focus();
      return;
    }

    const subject = `[Portfolio] ${contactForm.elements.subject.value}`;
    const body = `Hello Rozel,\n\n${fields.message.value.trim()}\n\nFrom: ${fields.name.value.trim()} (${fields.email.value.trim()})`;
    showToast("Opening your email app — no message has been sent yet.");
    window.location.href = `mailto:${window.ROZEL_CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealItems = document.querySelectorAll(".reveal");
  if (reducedMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("visible"));
  } else {
    const revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: .12 });
    revealItems.forEach((item) => revealObserver.observe(item));
  }

  const sections = [...document.querySelectorAll("main section[id]")];
  const navLinks = [...document.querySelectorAll(".desktop-nav a")];
  if ("IntersectionObserver" in window) {
    const sectionObserver = new IntersectionObserver((entries) => {
      const current = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (!current) return;
      navLinks.forEach((link) => link.setAttribute("aria-current", String(link.hash === `#${current.target.id}`)));
    }, { rootMargin: "-30% 0px -60%", threshold: [0, .2, .5] });
    sections.forEach((section) => sectionObserver.observe(section));
  }

  function updateChrome() {
    header.classList.toggle("scrolled", window.scrollY > 20);
  }
  window.addEventListener("scroll", updateChrome, { passive: true });
  updateChrome();

  document.getElementById("currentYear").textContent = new Date().getFullYear();
  const localTime = document.getElementById("localTime");
  function updateLocalTime() {
    const time = new Intl.DateTimeFormat("en", { timeZone: "Asia/Bangkok", hour: "2-digit", minute: "2-digit", hour12: false }).format(new Date());
    localTime.textContent = `Phnom Penh · ${time} GMT+7`;
  }
  updateLocalTime();
  window.setInterval(updateLocalTime, 60000);
})();
