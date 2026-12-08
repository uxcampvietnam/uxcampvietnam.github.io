/* ==========================================================================
   Tab&Task v3.0 — Shared Client Behavior
   - Adaptive 2-state color-scheme toggle (System <-> Override)
   - Responsive single-tree navbar with native Popover API + polyfill guard
   - Interactive Hero Dashboard Preview (Workspaces, Open Tabs/Bookmarks, Tasks)
   - Lazy video viewport play/pause + prefers-reduced-motion compliance
   - Zero-PII web analytics wrapper (UXCamp 3-tier event naming)
   ========================================================================== */

(() => {
  const STORAGE_KEY = "color-scheme";
  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');

  /* ------------------------------------------------------------------------
     1. Zero-PII Web Analytics Helper
     ------------------------------------------------------------------------ */
  function trackEvent(eventName, props = {}) {
    try {
      if (window.mixpanel && typeof window.mixpanel.track === "function") {
        window.mixpanel.track(eventName, {
          product: "tabandtask",
          version: "3.0",
          ...props,
        });
      }
      if (typeof window.gtag === "function") {
        window.gtag("event", eventName, props);
      }
    } catch {
      // Never block UI if analytics is blocked
    }
  }

  window.TabTaskWeb = { trackEvent };

  /* ------------------------------------------------------------------------
     2. Two-State Dark Mode Toggle (Modern Web Guidance)
     - Default: system preference (no stored value, meta="light dark")
     - Toggle: switch to opposite of currently rendered scheme; if that matches
       the OS preference, clear storage to return to System default.
     ------------------------------------------------------------------------ */
  const systemDarkQuery = window.matchMedia("(prefers-color-scheme: dark)");

  function getStoredScheme() {
    try {
      const value = localStorage.getItem(STORAGE_KEY);
      return value === "light" || value === "dark" ? value : null;
    } catch {
      return null;
    }
  }

  function getRenderedScheme() {
    const stored = getStoredScheme();
    if (stored) return stored;
    return systemDarkQuery.matches ? "dark" : "light";
  }

  function applyColorScheme(value) {
    if (!colorSchemeMeta) return;
    colorSchemeMeta.content = value || "light dark";
  }

  function initThemeToggle() {
    const toggleBtn = document.getElementById("themeToggleBtn");
    if (!toggleBtn) return;

    toggleBtn.addEventListener("click", () => {
      const current = getRenderedScheme();
      const target = current === "dark" ? "light" : "dark";
      const system = systemDarkQuery.matches ? "dark" : "light";

      try {
        if (target === system) {
          localStorage.removeItem(STORAGE_KEY);
          applyColorScheme(null);
        } else {
          localStorage.setItem(STORAGE_KEY, target);
          applyColorScheme(target);
        }
      } catch {
        applyColorScheme(target);
      }

      trackEvent("web/landing/toggle_theme_preview", {
        theme: target,
        source: "navbar",
      });
    });

    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        const next = event.newValue === "light" || event.newValue === "dark" ? event.newValue : null;
        applyColorScheme(next);
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Responsive Single-Tree Navbar (Native Popover + ResizeObserver)
     ------------------------------------------------------------------------ */
  function initResponsiveNav() {
    const header = document.querySelector(".site-header");
    const inner = header?.querySelector(".header-inner");
    const menu = document.getElementById("site-menu");
    if (!header || !inner || !menu) return;

    // Feature-detect native Popover API; load polyfill only when missing
    if (!Object.hasOwn(HTMLElement.prototype, "popover")) {
      const script = document.createElement("script");
      script.src = "https://unpkg.com/@oddbird/popover-polyfill@latest/dist/popover.min.js";
      script.async = true;
      document.head.appendChild(script);
    }

    let lastCollapsedWidth = 0;

    function measureNav() {
      const wasWide = header.classList.contains("is-wide");
      const currentWidth = header.clientWidth;

      // Avoid thrashing while already collapsed unless header grew
      if (!wasWide && lastCollapsedWidth > 0 && currentWidth <= lastCollapsedWidth) {
        return;
      }

      const wasOpen = !wasWide && menu.matches(":popover-open");
      header.classList.add("is-measuring");
      header.classList.add("is-wide");
      menu.removeAttribute("popover");

      const fits = inner.scrollWidth <= inner.clientWidth + 1;

      if (fits) {
        lastCollapsedWidth = 0;
      } else {
        header.classList.remove("is-wide");
        menu.setAttribute("popover", "auto");
        lastCollapsedWidth = currentWidth;
        if (wasOpen && typeof menu.showPopover === "function") {
          try {
            menu.showPopover();
          } catch {
            // Ignore if already open
          }
        }
      }

      requestAnimationFrame(() => {
        header.classList.remove("is-measuring");
      });
    }

    // Close mobile popover when clicking an anchor link inside it
    menu.addEventListener("click", (event) => {
      if (event.target.closest("a") && !header.classList.contains("is-wide")) {
        if (typeof menu.hidePopover === "function") {
          try {
            menu.hidePopover();
          } catch {
            // Ignore
          }
        }
      }
    });

    const resizeObserver = new ResizeObserver(() => measureNav());
    resizeObserver.observe(header);
    resizeObserver.observe(menu);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(measureNav);
    }
    measureNav();
  }

  /* ------------------------------------------------------------------------
     4. Interactive Hero Dashboard Preview (Tab&Task v3 Live Demo)
     ------------------------------------------------------------------------ */
  function initHeroPreview() {
    const frame = document.getElementById("heroPreviewFrame");
    if (!frame) return;

    // Preview-only Light / Dark switch
    const modeButtons = document.querySelectorAll("[data-preview-mode]");
    const initialMode = getRenderedScheme();

    function setPreviewMode(mode, shouldTrack = false) {
      frame.setAttribute("data-preview-theme", mode);
      modeButtons.forEach((btn) => {
        btn.setAttribute("aria-pressed", String(btn.dataset.previewMode === mode));
      });
      if (shouldTrack) {
        trackEvent("web/landing/toggle_theme_preview", {
          theme: mode,
          source: "hero_preview",
        });
      }
    }

    setPreviewMode(initialMode, false);
    modeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        setPreviewMode(btn.dataset.previewMode, true);
      });
    });

    // Left Sidebar Switcher: Open Tab | Bookmark
    const sidebarTabs = frame.querySelectorAll("[data-mock-sidebar]");
    const sidebarPanels = frame.querySelectorAll("[data-mock-sidebar-panel]");
    sidebarTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.mockSidebar;
        sidebarTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        sidebarPanels.forEach((panel) => {
          panel.classList.toggle("hidden", panel.dataset.mockSidebarPanel !== target);
        });
      });
    });

    // Workspace Tabs Switcher
    const wsTabs = frame.querySelectorAll("[data-mock-ws]");
    const wsPanels = frame.querySelectorAll("[data-mock-ws-panel]");
    const wsTitle = frame.querySelector("#mockWorkspaceTitle");
    wsTabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.mockWs;
        wsTabs.forEach((t) => {
          const active = t === tab;
          t.classList.toggle("is-active", active);
          t.setAttribute("aria-selected", String(active));
        });
        wsPanels.forEach((panel) => {
          panel.classList.toggle("hidden", panel.dataset.mockWsPanel !== target);
        });
        if (wsTitle) wsTitle.textContent = tab.textContent.trim();
      });
    });

    // Interactive Search Filter across Saved Tab cards inside active workspace
    const searchInput = frame.querySelector("#mockSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", () => {
        const q = searchInput.value.trim().toLowerCase();
        frame.querySelectorAll(".mock-saved-card").forEach((card) => {
          const match = !q || card.textContent.toLowerCase().includes(q);
          card.style.opacity = match ? "1" : "0.28";
        });
      });
    }

    // Grouped Tasks: Check off -> Auto-sink to bottom of its Task Group
    frame.querySelectorAll(".mock-task-item input[type='checkbox']").forEach((checkbox) => {
      checkbox.addEventListener("change", () => {
        const item = checkbox.closest(".mock-task-item");
        const list = item?.parentElement;
        if (!item || !list) return;
        item.classList.toggle("is-done", checkbox.checked);
        if (checkbox.checked) {
          list.appendChild(item);
        } else {
          const firstDone = list.querySelector(".mock-task-item.is-done");
          if (firstDone) {
            list.insertBefore(item, firstDone);
          } else {
            list.prepend(item);
          }
        }
      });
    });

    // Collapsible Tasks Sidebar toggle
    const collapseBtn = frame.querySelector("#mockCollapseTasksBtn");
    const workspace = frame.querySelector(".mock-workspace");
    if (collapseBtn && workspace) {
      collapseBtn.addEventListener("click", () => {
        const collapsed = workspace.classList.toggle("is-tasks-collapsed");
        collapseBtn.setAttribute("aria-expanded", String(!collapsed));
        collapseBtn.setAttribute("title", collapsed ? "Expand Tasks sidebar" : "Collapse Tasks sidebar");
        collapseBtn.textContent = collapsed ? "‹" : "›";
      });
    }
  }

  /* ------------------------------------------------------------------------
     5. Interactive Feature Tabs & Lazy Feature Videos
     ------------------------------------------------------------------------ */
  function initFeatureTabs() {
    const stage = document.getElementById("featureTabsStage");
    if (!stage) return;

    const tabs = Array.from(stage.querySelectorAll("[data-feature-tab]"));
    const panels = Array.from(stage.querySelectorAll("[data-feature-panel]"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function activateTab(key) {
      tabs.forEach((btn) => {
        const active = btn.dataset.featureTab === key;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      panels.forEach((panel) => {
        const active = panel.dataset.featurePanel === key;
        panel.classList.toggle("hidden", !active);
        const video = panel.querySelector("video");
        if (video) {
          if (active && !reducedMotion) {
            const p = video.play();
            if (p && typeof p.catch === "function") p.catch(() => {});
          } else {
            video.pause();
          }
        }
      });
    }

    tabs.forEach((btn) => {
      btn.addEventListener("click", () => activateTab(btn.dataset.featureTab));
    });
  }

  function initFeatureVideos() {
    const videos = Array.from(document.querySelectorAll("video[data-feature-video]"));
    if (videos.length === 0) return;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function syncReducedMotion(prefersReduced) {
      for (const video of videos) {
        if (prefersReduced) {
          video.removeAttribute("autoplay");
          video.pause();
          video.controls = true;
        }
      }
    }

    syncReducedMotion(reducedMotionQuery.matches);
    reducedMotionQuery.addEventListener("change", (e) => syncReducedMotion(e.matches));

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const video = entry.target;
          if (entry.isIntersecting) {
            if (video.dataset.loaded !== "true") {
              for (const source of video.querySelectorAll("source[data-src]")) {
                source.src = source.dataset.src;
                delete source.dataset.src;
              }
              video.load();
              video.dataset.loaded = "true";
            }
            if (!reducedMotionQuery.matches) {
              const p = video.play();
              if (p && typeof p.catch === "function") p.catch(() => {});
            }
          } else {
            video.pause();
          }
        }
      },
      { rootMargin: "120px 0px", threshold: 0.15 }
    );

    videos.forEach((video) => observer.observe(video));
  }

  /* ------------------------------------------------------------------------
     6. Legal Page Sticky Table of Contents Scroll-Spy
     ------------------------------------------------------------------------ */
  function initLegalToc() {
    const tocLinks = Array.from(document.querySelectorAll(".legal-toc a[href^='#']"));
    if (tocLinks.length === 0) return;

    const sections = tocLinks
      .map((link) => {
        const id = link.getAttribute("href").slice(1);
        const el = document.getElementById(id);
        return el ? { link, el } : null;
      })
      .filter(Boolean);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((e) => e.isIntersecting);
        if (!visible) return;
        tocLinks.forEach((l) => l.classList.remove("is-active"));
        const active = sections.find((s) => s.el === visible.target);
        if (active) active.link.classList.add("is-active");
      },
      { rootMargin: "-15% 0px -70% 0px" }
    );

    sections.forEach(({ el }) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     7. CTA & Link Tracking
     ------------------------------------------------------------------------ */
  function initTracking() {
    const pageType = document.body.dataset.pageType;
    if (pageType) {
      trackEvent(`web/${pageType}/view_page`);
    }

    document.querySelectorAll("[data-track-cta]").forEach((el) => {
      el.addEventListener("click", () => {
        trackEvent("web/landing/click_install_cta", {
          cta_position: el.dataset.trackCta,
        });
      });
    });

    document.querySelectorAll("[data-track-privacy]").forEach((el) => {
      el.addEventListener("click", () => {
        trackEvent("web/landing/click_privacy_link", {
          location: el.dataset.trackPrivacy,
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initThemeToggle();
    initResponsiveNav();
    initHeroPreview();
    initFeatureTabs();
    initFeatureVideos();
    initLegalToc();
    initTracking();
  });
})();
