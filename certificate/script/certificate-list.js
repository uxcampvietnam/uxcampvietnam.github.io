/**
 * Certificate list page: fetch all certificates for an email and render selectable cards.
 */
(async function initCertificateListPage() {
  const loadingEl = document.getElementById("certificate-list-loading");
  const errorEl = document.getElementById("certificate-list-error");
  const mainSection = document.getElementById("certificate-list-main");
  const headingEl = document.getElementById("certificate-list-heading");
  const summaryEl = document.getElementById("certificate-list-summary");
  const gridEl = document.getElementById("certificate-list-grid");
  const pendingNoteEl = document.getElementById("certificate-list-pending-note");
  const emptySection = document.getElementById("certificate-list-empty");
  const emptyHeadingEl = document.getElementById("certificate-list-empty-heading");
  const emptyMessageEl = document.getElementById("certificate-list-empty-message");
  const emptyCtaEl = document.getElementById("certificate-list-empty-cta");

  function setLoading(isLoading) {
    if (loadingEl) {
      loadingEl.hidden = !isLoading;
    }
  }

  function showError(message) {
    if (errorEl) {
      errorEl.hidden = false;
      errorEl.textContent = message;
    }
  }

  function hideError() {
    if (errorEl) {
      errorEl.hidden = true;
      errorEl.textContent = "";
    }
  }

  function showEmptyState({ heading, message, ctaLabel }) {
    if (mainSection) {
      mainSection.hidden = true;
    }
    if (emptySection) {
      emptySection.hidden = false;
    }
    if (emptyHeadingEl && heading) {
      emptyHeadingEl.textContent = heading;
    }
    if (emptyMessageEl && message) {
      emptyMessageEl.textContent = message;
    }
    if (emptyCtaEl && ctaLabel) {
      emptyCtaEl.textContent = ctaLabel;
    }
  }

  function showMainSection() {
    if (mainSection) {
      mainSection.hidden = false;
    }
    if (emptySection) {
      emptySection.hidden = true;
    }
    hideError();
  }

  function syncUrlWithEmail(email) {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("email") !== email) {
        url.searchParams.set("email", email);
        window.history.replaceState(null, "", url.href);
      }
    } catch (error) {
      console.warn("Could not sync email in URL", error);
    }
  }

  function getColumnClassForCount(count) {
    if (count === 1) {
      return "col-12 col-sm-10 col-md-8 col-lg-5 d-flex";
    }
    if (count === 2) {
      return "col-12 col-md-6 col-lg-5 d-flex";
    }
    return "col-12 col-md-6 col-lg-4 d-flex";
  }

  function createThumbFallback(courseTitle) {
    const fallback = document.createElement("div");
    fallback.className = "certificate-list-thumb-fallback";
    fallback.setAttribute("aria-hidden", "true");

    const brand = document.createElement("span");
    brand.className = "mono-small secondary-text";
    brand.textContent = "UXCAMP VIETNAM";

    const label = document.createElement("span");
    label.className = "font-serif-h5 italic";
    label.textContent = courseTitle || "Proof of Completion";

    fallback.appendChild(brand);
    fallback.appendChild(label);
    return fallback;
  }

  function createCertificateCardItem(certificate, colClassName) {
    const listItem = document.createElement("li");
    listItem.className = colClassName;

    const certId = String(certificate.certificate_id || "").trim();
    const courseTitle = certificate.bootcamp_name || "UXCamp Bootcamp";
    const cohortName = String(certificate.bootcamp_cohort_name || "").trim();
    const formattedDate = formatCertificateDate(certificate.bootcamp_cohort_end_date);
    const learnerName = String(certificate.individual_name || "").trim();
    const finalProject = String(certificate.final_project || "").trim();
    const imageUrl = resolveCertificateImageUrl(certificate);
    const detailUrl = buildIndividualCertificateUrl(certId);

    const cardLink = document.createElement("a");
    cardLink.className = "card-container certificate-list-card w-100";
    cardLink.href = detailUrl;

    const ariaParts = [courseTitle];
    if (cohortName) ariaParts.push(cohortName);
    if (formattedDate) ariaParts.push(formattedDate);
    cardLink.setAttribute("aria-label", `${ariaParts.join(" — ")}. View certificate`);

    cardLink.addEventListener("click", () => {
      if (certId) {
        persistCertificateId(certId);
      }
      if (typeof mixpanel !== "undefined") {
        mixpanel.track("select_certificate_from_list", {
          email: certificate.individual_email || "",
          certificate_id: certId,
          bootcamp_name: courseTitle,
          bootcamp_cohort_name: cohortName,
        });
      }
    });

    // 1. Certificate preview image
    const thumbWrap = document.createElement("div");
    thumbWrap.className = "certificate-list-thumb";

    if (imageUrl) {
      const img = document.createElement("img");
      img.className = "certificate-list-thumb-image";
      img.src = imageUrl;
      img.alt = learnerName
        ? `${courseTitle} certificate for ${learnerName}`
        : `${courseTitle} certificate`;
      img.loading = "lazy";
      img.decoding = "async";
      img.addEventListener("error", () => {
        img.remove();
        thumbWrap.appendChild(createThumbFallback(courseTitle));
      });
      thumbWrap.appendChild(img);
    } else {
      thumbWrap.appendChild(createThumbFallback(courseTitle));
    }
    cardLink.appendChild(thumbWrap);

    // 2. Card body: course title & metadata
    const body = document.createElement("div");
    body.className = "certificate-card-body";

    const metaRow = document.createElement("div");
    metaRow.className = "certificate-card-meta";

    if (cohortName) {
      const cohortEl = document.createElement("span");
      cohortEl.className = "font-sans-small secondary-text certificate-card-cohort";
      cohortEl.textContent = cohortName;
      metaRow.appendChild(cohortEl);
    }

    if (formattedDate) {
      const dateEl = document.createElement("span");
      dateEl.className = "mono-small secondary-text certificate-card-date";
      dateEl.textContent = formattedDate;
      metaRow.appendChild(dateEl);
    }

    if (metaRow.childElementCount > 0) {
      body.appendChild(metaRow);
    }

    const titleEl = document.createElement("h2");
    titleEl.className = "font-serif-h4 medium certificate-card-title";
    titleEl.textContent = courseTitle;
    body.appendChild(titleEl);

    if (finalProject) {
      const projectEl = document.createElement("p");
      projectEl.className = "font-sans-caption secondary-text certificate-card-project";
      projectEl.textContent = `Final Project: ${finalProject}`;
      body.appendChild(projectEl);
    }

    cardLink.appendChild(body);

    // 3. Footer cue
    const footer = document.createElement("div");
    footer.className = "certificate-card-footer";

    const ctaText = document.createElement("span");
    ctaText.className = "font-sans-caption certificate-card-cta";
    ctaText.textContent = "View certificate →";

    footer.appendChild(ctaText);
    cardLink.appendChild(footer);

    listItem.appendChild(cardLink);
    return listItem;
  }

  const email = getCertificateEmailFromPage();

  if (!email) {
    setLoading(false);
    showEmptyState({
      heading: "No email provided",
      message: "Enter the email you registered with to look up your certificates.",
      ctaLabel: "Find your certificate",
    });
    return;
  }

  if (!isValidEmail(email)) {
    setLoading(false);
    showEmptyState({
      heading: "Invalid email address",
      message: "Please check the email format and try searching again.",
      ctaLabel: "Try another email",
    });
    return;
  }

  persistCertificateEmail(email);
  syncUrlWithEmail(email);
  setLoading(true);

  try {
    const allCertificates = await loadCertificates();
    const matched = findCertificatesByEmail(email, allCertificates);
    const published = matched.filter(hasPublishedCertificateEndDate);
    const pendingCount = matched.length - published.length;

    if (!matched.length) {
      if (typeof mixpanel !== "undefined") {
        mixpanel.track("certificate_list_empty", {
          email,
          reason: "no_match",
        });
      }
      showEmptyState({
        heading: "No certificates found",
        message: `No certificate was found for ${email}. Check that you used the email you registered with.`,
        ctaLabel: "Try another email",
      });
      return;
    }

    if (!published.length) {
      if (typeof mixpanel !== "undefined") {
        mixpanel.track("certificate_list_empty", {
          email,
          reason: "pending_end_date",
          pending_count: pendingCount,
        });
      }
      showEmptyState({
        heading: "Certificate not yet published",
        message: `Your certificate for ${email} is waiting for the official cohort end date before it can be published.`,
        ctaLabel: "Try another email",
      });
      return;
    }

    const learnerName =
      published.map((item) => String(item.individual_name || "").trim()).find(Boolean) ||
      "Your certificates";

    if (headingEl) {
      headingEl.textContent = learnerName;
    }

    if (summaryEl) {
      const countLabel =
        published.length === 1
          ? "1 certificate"
          : `${published.length} certificates`;
      summaryEl.textContent = `${countLabel} · ${email}`;
    }

    if (gridEl) {
      gridEl.replaceChildren();
      gridEl.dataset.count = String(published.length);
      const colClassName = getColumnClassForCount(published.length);
      const fragment = document.createDocumentFragment();
      published.forEach((certificate) => {
        fragment.appendChild(createCertificateCardItem(certificate, colClassName));
      });
      gridEl.appendChild(fragment);
    }

    if (pendingNoteEl) {
      if (pendingCount > 0) {
        pendingNoteEl.hidden = false;
        pendingNoteEl.textContent =
          pendingCount === 1
            ? "1 additional certificate is awaiting the official cohort end date."
            : `${pendingCount} additional certificates are awaiting the official cohort end date.`;
      } else {
        pendingNoteEl.hidden = true;
        pendingNoteEl.textContent = "";
      }
    }

    document.title =
      learnerName !== "Your certificates"
        ? `${learnerName} — Certificates — UXCamp Vietnam`
        : "Your Certificates — UXCamp Vietnam";

    showMainSection();

    if (typeof mixpanel !== "undefined") {
      mixpanel.track("view_certificate_list", {
        email,
        total_count: matched.length,
        published_count: published.length,
      });
    }
  } catch (error) {
    console.error("[certificate-list] Failed to load certificates:", error);
    showError(
      "We could not load your certificates. Please check your connection and refresh the page."
    );

    if (typeof mixpanel !== "undefined") {
      mixpanel.track("certificate_list_load_error", {
        email,
        error: error.message || String(error),
      });
    }

    showEmptyState({
      heading: "Could not load certificates",
      message: "Check your connection and refresh this page, or try searching again.",
      ctaLabel: "Try another email",
    });
  } finally {
    setLoading(false);
  }
})();
