(() => {
  "use strict";

  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];
  const workspace = $(".workspace");
  const windowElement = $("#app-window");
  const windowBody = $("#window-body");
  const emptyDesktop = $("#desktop-empty");
  const tabs = $$(".workspace-tab");
  const sections = ["about", "projects", "contact"];
  const filenames = {
    about: ["About me", "个人介绍"],
    projects: ["Projects", "个人作品"],
    contact: ["Contact", "联系我"],
  };
  const lifeBuilding = $("#life-building");
  let buildingStep = 0;
  let activeTab = "about";
  let language = "en";
  let toastTimer;
  let expanded = false;
  let expandedHeight = "";
  const mobile = window.matchMedia("(max-width: 760px)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const labels = {
    close: ["Close workspace window", "关闭工作空间窗口"],
    minimize: ["Minimize workspace window", "最小化工作空间窗口"],
    restore: ["Restore workspace window", "还原工作空间窗口"],
    expand: ["Expand workspace window", "放大工作空间窗口"],
    copy: ["Copy email address", "复制邮箱地址"],
    copied: ["Email address copied", "邮箱地址已复制"],
    copyFailed: [
      "Please select and copy the email address.",
      "请选中邮箱地址进行复制。",
    ],
    language: ["Language", "语言"],
    github: ["Visit GitHub profile", "访问 GitHub 个人主页"],
    home: ["h. Haoyu Hong PORTFOLIO · Home", "h. Haoyu Hong PORTFOLIO · 首页"],
    top: ["Rolling back the year · Back to top", "Rolling back the year · 返回顶部"],
    navigation: ["Main navigation", "主导航"],
    workspace: ["Interactive personal workspace", "可交互的个人工作空间"],
    tabs: ["Workspace sections", "工作空间栏目"],
    dock: ["Workspace shortcuts", "工作空间快捷入口"],
    dockAbout: ["Open About me", "打开个人介绍"],
    dockProjects: ["Open Projects", "打开个人作品"],
    dockContact: ["Open Contact", "打开联系我"],
    rotateLeft: ["Rotate building left", "向左旋转建筑"],
    rotateRight: ["Rotate building right", "向右旋转建筑"],
    building: ["Rotate the building", "旋转建筑"],
    cursorColor: ["Cursor preview color", "光标预览颜色"],
    ice: ["Ice blue", "冰蓝色"],
    rose: ["Rose pink", "浅粉色"],
    sage: ["Sage green", "鼠尾草绿"],
  };
  const t = (key) => labels[key][language === "zh" ? 1 : 0];

  function setLabel(element, key) {
    element.setAttribute("aria-label", t(key));
    if (element.hasAttribute("title")) element.title = t(key);
  }

  function updateControlLabels() {
    setLabel($("#window-close"), "close");
    setLabel($("#window-minimize"), windowBody.hidden ? "restore" : "minimize");
    setLabel($("#window-expand"), expanded ? "restore" : "expand");
    $$(".copy-email").forEach((button) => setLabel(button, "copy"));
  }

  function updateClock() {
    const now = new Date();
    const clock = $("#workspace-clock");
    clock.textContent = new Intl.DateTimeFormat(
      language === "zh" ? "zh-CN" : "en-GB",
      {
        timeZone: "Europe/London",
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      },
    ).format(now);
  }

  function setLanguage(next, persist = true) {
    language = next === "zh" ? "zh" : "en";
    document.documentElement.lang = language === "zh" ? "zh-CN" : "en";
    $$("[data-en][data-zh]").forEach((element) => {
      element.textContent = element.dataset[language];
    });
    $$("[data-alt-en][data-alt-zh]").forEach((image) => {
      image.alt = language === "zh" ? image.dataset.altZh : image.dataset.altEn;
    });
    $$("[data-lang]").forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.lang === language),
      ),
    );
    document.title =
      language === "zh" ? "Haoyu Hong — 个人网站" : "Haoyu Hong — Portfolio";
    $('meta[name="description"]').content =
      language === "zh"
        ? "Haoyu Hong，伯明翰大学计算机科学学生。"
        : "Haoyu Hong — Computer Science student at the University of Birmingham.";
    const targets = {
      ".site-header .brand": "home",
      ".main-nav": "navigation",
      ".language-switch": "language",
      ".dock-github": "github",
      ".back-top": "top",
      ".workspace": "workspace",
      ".workspace-tabs": "tabs",
      ".dock": "dock",
      '[data-dock="about"]': "dockAbout",
      '[data-dock="projects"]': "dockProjects",
      '[data-dock="contact"]': "dockContact",
      '[data-rotate="-1"]': "rotateLeft",
      '[data-rotate="1"]': "rotateRight",
      ".building-controls": "building",
      ".cursor-swatches": "cursorColor",
      '[data-cursor-swatch="ice"]': "ice",
      '[data-cursor-swatch="rose"]': "rose",
      '[data-cursor-swatch="sage"]': "sage",
    };
    Object.entries(targets).forEach(([selector, key]) =>
      setLabel($(selector), key),
    );
    updateControlLabels();
    updateClock();
    renderBuilding();
    $("#window-filename").textContent =
      filenames[activeTab][language === "zh" ? 1 : 0];
    if (persist) {
      try {
        localStorage.setItem("haoyu-language", language);
      } catch {
        /* Private browsing can disable storage. */
      }
    }
  }

  function showToast(message) {
    const toast = $("#toast");
    clearTimeout(toastTimer);
    toast.textContent = message;
    toast.classList.add("is-visible");
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 3200);
  }

  function restoreWindow() {
    windowElement.hidden = false;
    windowBody.hidden = false;
    emptyDesktop.hidden = true;
    workspace.classList.remove("is-minimized");
    $("#window-minimize").setAttribute("aria-expanded", "true");
    updateControlLabels();
  }

  function selectTab(name, focus = false) {
    if (!sections.includes(name)) return;
    activeTab = name;
    restoreWindow();
    tabs.forEach((tab) => {
      const selected = tab.dataset.tab === name;
      tab.setAttribute("aria-selected", String(selected));
      tab.tabIndex = selected ? 0 : -1;
      $("#" + tab.getAttribute("aria-controls")).hidden = !selected;
      if (selected && focus) tab.focus({ preventScroll: true });
    });
    $$("[data-dock]").forEach((button) => {
      button.dataset.active = String(button.dataset.dock === name);
    });
    $("#window-filename").textContent =
      filenames[name][language === "zh" ? 1 : 0];
    $("#workspace-item-count").textContent =
      `${String(sections.indexOf(name) + 1).padStart(2, "0")} / ${String(sections.length).padStart(2, "0")}`;
  }

  function setExpanded(next) {
    if (next === expanded) return;
    const wrapper = $("#workspace");
    if (next) {
      expandedHeight = wrapper.style.minHeight;
      wrapper.style.minHeight = `${wrapper.offsetHeight}px`;
      restoreWindow();
    }
    expanded = next;
    workspace.classList.toggle("is-expanded", expanded);
    document.body.classList.toggle("expanded-workspace", expanded);
    workspace.setAttribute("role", expanded ? "dialog" : "region");
    if (expanded) workspace.setAttribute("aria-modal", "true");
    else workspace.removeAttribute("aria-modal");
    // Sibling sections stay outside the expanded dialog's focus order.
    $$(
      ".skip-link, .site-header, .hero-copy, .about-section, .work-section, .research-section, .site-footer",
    ).forEach((element) => {
      element.inert = expanded;
    });
    $("#window-expand").setAttribute("aria-pressed", String(expanded));
    if (!expanded) wrapper.style.minHeight = expandedHeight;
    updateControlLabels();
  }

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => selectTab(tab.dataset.tab));
    tab.addEventListener("keydown", (event) => {
      const index = sections.indexOf(activeTab);
      const previous = mobile.matches ? "ArrowLeft" : "ArrowUp";
      const next = mobile.matches ? "ArrowRight" : "ArrowDown";
      let target;
      if (event.key === next) target = (index + 1) % sections.length;
      else if (event.key === previous)
        target = (index - 1 + sections.length) % sections.length;
      else if (event.key === "Home") target = 0;
      else if (event.key === "End") target = sections.length - 1;
      if (target !== undefined) {
        event.preventDefault();
        selectTab(sections[target], true);
      }
    });
  });
  $$("[data-dock]").forEach((button) =>
    button.addEventListener("click", () =>
      selectTab(button.dataset.dock, true),
    ),
  );
  $$("[data-open-workspace]").forEach((link) =>
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      if (location.hash !== link.hash) history.pushState(null, "", link.hash);
      selectTab(link.dataset.openWorkspace, true);
      $(link.hash).scrollIntoView({ block: "start" });
    }),
  );
  $("[data-restore]").addEventListener("click", () =>
    selectTab(activeTab, true),
  );
  $("#window-close").addEventListener("click", () => {
    setExpanded(false);
    windowElement.hidden = true;
    emptyDesktop.hidden = false;
    $$("[data-dock]").forEach((button) => {
      button.dataset.active = "false";
    });
    $("[data-restore]").focus({ preventScroll: true });
  });
  $("#window-minimize").addEventListener("click", () => {
    if (windowBody.hidden) restoreWindow();
    else {
      setExpanded(false);
      windowBody.hidden = true;
      workspace.classList.add("is-minimized");
      $("#window-minimize").setAttribute("aria-expanded", "false");
      updateControlLabels();
    }
  });
  $("#window-expand").addEventListener("click", () => setExpanded(!expanded));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && expanded) {
      setExpanded(false);
      $("#window-expand").focus({ preventScroll: true });
    }
    if (event.key === "Tab" && expanded) {
      const focusable = [
        ...workspace.querySelectorAll('button, a[href], [tabindex="0"]'),
      ].filter(
        (element) => element.tabIndex >= 0 && element.getClientRects().length,
      );
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });
  const updateOrientation = () =>
    $(".workspace-tabs").setAttribute(
      "aria-orientation",
      mobile.matches ? "horizontal" : "vertical",
    );
  mobile.addEventListener("change", updateOrientation);
  updateOrientation();
  $$("[data-lang]").forEach((button) =>
    button.addEventListener("click", () => setLanguage(button.dataset.lang)),
  );
  $$(".copy-email").forEach((button) =>
    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText("hehehong2006@gmail.com");
        showToast(t("copied"));
      } catch {
        showToast(t("copyFailed"));
        const email = button.previousElementSibling;
        const range = document.createRange();
        range.selectNodeContents(email);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    }),
  );

  function renderBuilding() {
    const face = ((buildingStep % 4) + 4) % 4;
    lifeBuilding.style.setProperty(
      "--building-turn",
      -25 - buildingStep * 90 + "deg",
    );
    lifeBuilding.dataset.activeFace = String(face);
    $$("[data-face]").forEach((button) => {
      button.setAttribute(
        "aria-pressed",
        String(Number(button.dataset.face) === face),
      );
    });
  }

  $$("[data-rotate]").forEach((button) =>
    button.addEventListener("click", () => {
      buildingStep += Number(button.dataset.rotate);
      renderBuilding();
    }),
  );
  $$("[data-face]").forEach((button) =>
    button.addEventListener("click", () => {
      const current = ((buildingStep % 4) + 4) % 4;
      const target = Number(button.dataset.face);
      buildingStep += ((target - current + 6) % 4) - 2;
      renderBuilding();
    }),
  );
  $(".building-controls").addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      event.preventDefault();
      buildingStep += event.key === "ArrowLeft" ? -1 : 1;
      renderBuilding();
    }
  });
  $$("[data-cursor-swatch]").forEach((button) =>
    button.addEventListener("click", () => {
      const color = button.dataset.cursorSwatch;
      $(".atelier-canvas").dataset.cursorColor = color;
      $$("[data-cursor-swatch]").forEach((swatch) =>
        swatch.setAttribute("aria-pressed", String(swatch === button)),
      );
    }),
  );

  let savedLanguage;
  try {
    savedLanguage = localStorage.getItem("haoyu-language");
  } catch {
    /* Use English when storage is unavailable. */
  }
  setLanguage(savedLanguage || "en", false);
  selectTab(location.hash === "#contact" ? "contact" : "about");
  window.addEventListener("hashchange", () => {
    if (location.hash === "#contact") selectTab("contact", true);
    if (location.hash === "#workspace") selectTab("about", true);
  });
  $("#copyright-year").textContent = new Date().getFullYear();
  setInterval(updateClock, 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateClock();
  });

  if ("IntersectionObserver" in window && !reducedMotion.matches) {
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      }
    });
    $$(".reveal").forEach((element) => observer.observe(element));
  }
})();
