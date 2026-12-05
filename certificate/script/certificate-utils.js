/**
 * Certificate lookup helpers (email validation, search, URL resolution).
 */

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CERTIFICATE_ID_STORAGE_KEY = "uxcamp_certificate_id";
const CERTIFICATE_EMAIL_STORAGE_KEY = "uxcamp_certificate_email";

/**
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return EMAIL_PATTERN.test(String(email).trim());
}

/**
 * Site root (handles GitHub Pages project sites, e.g. /repo/...).
 * @returns {string}
 */
function getSiteRootUrl() {
  const path = window.location.pathname;
  const certificateIndex = path.indexOf("/certificate/");

  if (certificateIndex >= 0) {
    return `${window.location.origin}${path.slice(0, certificateIndex + 1)}`;
  }

  const directoryEnd = path.lastIndexOf("/");
  const basePath = directoryEnd >= 0 ? path.slice(0, directoryEnd + 1) : "/";
  return `${window.location.origin}${basePath}`;
}

/**
 * Normalize image/PDF paths from the sheet (e.g. ../asset/...) to absolute URLs.
 * @param {string} url
 * @returns {string}
 */
function resolveCertificateAssetUrl(url) {
  if (!url || typeof url !== "string") {
    return "";
  }

  const trimmed = url.trim();
  if (/^https?:\/\//i.test(trimmed)) {
    return trimmed;
  }

  if (trimmed.startsWith("/")) {
    return `${window.location.origin}${trimmed}`;
  }

  const siteRelative = trimmed.replace(/^(\.\.\/)+/, "");
  return new URL(siteRelative, getSiteRootUrl()).href;
}

/**
 * Parse certificate date strings (ISO, YYYY-MM-DD, DD/MM/YYYY) into a sortable timestamp.
 * @param {string} value
 * @returns {number}
 */
function parseCertificateDateTimestamp(value) {
  if (!value || typeof value !== "string") {
    return 0;
  }

  const trimmed = value.trim();
  if (!trimmed) {
    return 0;
  }

  // Handle DD/MM/YYYY format commonly entered in Vietnamese cohorts
  const dmyMatch = trimmed.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
  if (dmyMatch) {
    const day = Number(dmyMatch[1]);
    const month = Number(dmyMatch[2]) - 1;
    const year = Number(dmyMatch[3]);
    const parsed = new Date(year, month, day).getTime();
    return Number.isNaN(parsed) ? 0 : parsed;
  }

  const timestamp = new Date(trimmed).getTime();
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

/**
 * @param {string} isoString
 * @returns {string}
 */
function formatCertificateDate(isoString) {
  if (!isoString) {
    return "";
  }

  const timestamp = parseCertificateDateTimestamp(String(isoString));
  if (!timestamp) {
    return String(isoString).trim();
  }

  return new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "2-digit",
    year: "numeric",
  });
}

/**
 * Resolve certificate preview image URL consistently across list and detail pages.
 * @param {object} certificate
 * @returns {string}
 */
function resolveCertificateImageUrl(certificate) {
  if (!certificate) {
    return "";
  }

  const imgFileName = String(certificate.certificate_img_name || "").trim();
  const certImgUrl = String(certificate.certificate_image_url || "").trim();

  if (certImgUrl && /^https?:\/\//i.test(certImgUrl)) {
    return certImgUrl;
  }
  if (certImgUrl && certImgUrl.startsWith("asset/")) {
    return `../${certImgUrl}`;
  }
  if (certImgUrl && certImgUrl.startsWith("/")) {
    return `${window.location.origin}${certImgUrl}`;
  }
  if (imgFileName) {
    const clean = imgFileName.replace(/\.(webp|png|jpe?g)$/i, "");
    return `../asset/image/certificate/${clean}.webp`;
  }
  if (certImgUrl) {
    if (!certImgUrl.includes("/")) {
      const clean = certImgUrl.replace(/\.(webp|png|jpe?g)$/i, "");
      return `../asset/image/certificate/${clean}.webp`;
    }
    return certImgUrl;
  }

  return "";
}

/**
 * Check whether a certificate has an official cohort end date required for public display.
 * @param {object} certificate
 * @returns {boolean}
 */
function hasPublishedCertificateEndDate(certificate) {
  return Boolean(String(certificate?.bootcamp_cohort_end_date || "").trim());
}

/**
 * @param {object} certificate
 * @returns {string}
 */
function formatCohortDateLabel(certificate) {
  const start = certificate.bootcamp_cohort_start_date;
  const end = certificate.bootcamp_cohort_end_date;

  if (start && end) {
    return `${formatCertificateDate(start)} – ${formatCertificateDate(end)}`;
  }

  if (end) {
    return formatCertificateDate(end);
  }

  if (start) {
    return formatCertificateDate(start);
  }

  return "";
}

/**
 * Find all certificates belonging to an email, sorted newest first.
 * @param {string} email
 * @param {Array<object>} certificates
 * @param {{ includeRevoked?: boolean }} [options]
 * @returns {Array<object>}
 */
function findCertificatesByEmail(email, certificates, options = {}) {
  const normalized = String(email || "").trim().toLowerCase();
  if (!normalized || !Array.isArray(certificates)) {
    return [];
  }

  const { includeRevoked = false } = options;
  const seenIds = new Set();

  const matches = certificates.filter((item) => {
    if (!item) return false;
    const itemEmail = String(item.individual_email || "").trim().toLowerCase();
    if (itemEmail !== normalized) return false;
    if (!includeRevoked && String(item.status || "active").toLowerCase() === "revoked") {
      return false;
    }

    const id = String(item.certificate_id || "").trim();
    if (id) {
      if (seenIds.has(id)) return false;
      seenIds.add(id);
    }

    return true;
  });

  return matches.sort((a, b) => {
    const timeDiff =
      parseCertificateDateTimestamp(b.bootcamp_cohort_end_date) -
      parseCertificateDateTimestamp(a.bootcamp_cohort_end_date);
    if (timeDiff !== 0) {
      return timeDiff;
    }

    const nameCompare = String(a.bootcamp_name || "").localeCompare(
      String(b.bootcamp_name || ""),
      undefined,
      { sensitivity: "base" }
    );
    if (nameCompare !== 0) {
      return nameCompare;
    }

    return String(a.bootcamp_cohort_name || "").localeCompare(
      String(b.bootcamp_cohort_name || ""),
      undefined,
      { numeric: true, sensitivity: "base" }
    );
  });
}

/**
 * Pick the certificate with the latest cohort end date when multiple share an email.
 * @param {string} email
 * @param {Array<object>} certificates
 * @returns {object|null}
 */
function findCertificateByEmail(email, certificates) {
  const matches = findCertificatesByEmail(email, certificates);
  return matches.length ? matches[0] : null;
}

/**
 * @param {string} certificateId
 * @param {Array<object>} certificates
 * @returns {object|null}
 */
function findCertificateById(certificateId, certificates) {
  const normalizedId = String(certificateId || "").trim();
  if (!normalizedId) {
    return null;
  }

  return (
    certificates.find(
      (item) => String(item.certificate_id || "").trim() === normalizedId
    ) || null
  );
}

/**
 * @param {string} key
 * @returns {string|null}
 */
function getQueryParam(key) {
  return new URLSearchParams(window.location.search).get(key);
}

/**
 * @param {string} certificateId
 * @returns {string}
 */
function buildIndividualCertificateUrl(certificateId) {
  const url = new URL("individual.html", window.location.href);
  url.searchParams.set("id", String(certificateId).trim());
  return url.href;
}

/**
 * Navigate to certificate list page for an email.
 * @param {string} email
 * @returns {string}
 */
function buildCertificateListUrlByEmail(email) {
  const url = new URL("certificate-list.html", window.location.href);
  url.searchParams.set("email", String(email).trim().toLowerCase());
  return url.href;
}

/**
 * Navigate to individual page; certificate data is fetched there.
 * @param {string} email
 * @returns {string}
 */
function buildIndividualCertificateUrlByEmail(email) {
  const url = new URL("individual.html", window.location.href);
  url.searchParams.set("email", String(email).trim());
  return url.href;
}

/**
 * Persist id before navigation so the individual page still works if ?id= is dropped.
 * @param {string} certificateId
 */
function persistCertificateId(certificateId) {
  try {
    sessionStorage.setItem(
      CERTIFICATE_ID_STORAGE_KEY,
      String(certificateId).trim()
    );
  } catch (error) {
    console.warn("Could not persist certificate id", error);
  }
}

/**
 * Clear persisted certificate id when starting a new email lookup.
 */
function clearPersistedCertificateId() {
  try {
    sessionStorage.removeItem(CERTIFICATE_ID_STORAGE_KEY);
  } catch (error) {
    console.warn("Could not clear certificate id", error);
  }
}

/**
 * @returns {string|null}
 */
function getCertificateIdFromPage() {
  const fromQuery = getQueryParam("id");
  if (fromQuery && fromQuery.trim()) {
    return fromQuery.trim();
  }

  try {
    const stored = sessionStorage.getItem(CERTIFICATE_ID_STORAGE_KEY);
    if (stored && stored.trim()) {
      return stored.trim();
    }
  } catch (error) {
    console.warn("Could not read certificate id from sessionStorage", error);
  }

  return null;
}

/**
 * @param {string} email
 */
function persistCertificateEmail(email) {
  try {
    sessionStorage.setItem(
      CERTIFICATE_EMAIL_STORAGE_KEY,
      String(email).trim().toLowerCase()
    );
  } catch (error) {
    console.warn("Could not persist certificate email", error);
  }
}

/**
 * @returns {string|null}
 */
function getCertificateEmailFromPage() {
  const fromQuery = getQueryParam("email");
  if (fromQuery && fromQuery.trim()) {
    return fromQuery.trim().toLowerCase();
  }

  try {
    const stored = sessionStorage.getItem(CERTIFICATE_EMAIL_STORAGE_KEY);
    if (stored && stored.trim()) {
      return stored.trim().toLowerCase();
    }
  } catch (error) {
    console.warn("Could not read certificate email from sessionStorage", error);
  }

  return null;
}
