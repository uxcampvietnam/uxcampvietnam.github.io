(() => {
  'use strict';

  const sections = Array.from(document.querySelectorAll('[data-toc-section]')).filter(
    (el) => !el.hidden
  );
  const desktopLinks = Array.from(document.querySelectorAll('#desktopTocNav .toc-link'));
  const mobileLinks = Array.from(document.querySelectorAll('#mobileToc .toc-link'));
  const allTocLinks = [...desktopLinks, ...mobileLinks];
  const mobileToc = document.getElementById('mobileToc');
  const mobileTocCurrent = document.getElementById('mobileTocCurrent');

  const sectionLabels = new Map();
  desktopLinks.forEach((link) => {
    const id = link.getAttribute('href')?.slice(1);
    if (id) {
      sectionLabels.set(id, link.textContent.trim());
    }
  });

  let activeId = null;

  function setActiveSection(id) {
    if (!id || id === activeId) return;
    activeId = id;

    allTocLinks.forEach((link) => {
      const isMatch = link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-active', isMatch);
      if (isMatch) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });

    if (mobileTocCurrent && sectionLabels.has(id)) {
      mobileTocCurrent.textContent = sectionLabels.get(id);
    }
  }

  function updateActiveOnScroll() {
    if (sections.length === 0) return;

    // Offset below sticky header (+ mobile TOC bar on <= 1024px)
    const offset = window.innerWidth <= 1024 ? 136 : 96;

    // If user reached the bottom of the page, highlight the last visible section
    const atBottom =
      window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 24;
    if (atBottom) {
      setActiveSection(sections[sections.length - 1].id);
      return;
    }

    let currentId = sections[0].id;
    for (let i = 0; i < sections.length; i++) {
      const rect = sections[i].getBoundingClientRect();
      if (rect.top <= offset) {
        currentId = sections[i].id;
      } else {
        break;
      }
    }

    setActiveSection(currentId);
  }

  let ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(() => {
      updateActiveOnScroll();
      ticking = false;
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll, { passive: true });
  updateActiveOnScroll();

  mobileLinks.forEach((link) => {
    link.addEventListener('click', () => {
      const id = link.getAttribute('href')?.slice(1);
      if (id) setActiveSection(id);
      if (mobileToc && mobileToc.open) {
        mobileToc.open = false;
      }
    });
  });
})();
