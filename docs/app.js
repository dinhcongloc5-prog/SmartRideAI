const config = window.SMART_RIDE_CONFIG || {};
const modal = document.querySelector("#release-modal");

function resolveDownloadUrl() {
  if (window.location.hostname.endsWith(".github.io")) return "SmartRideAI-1.2.1.zip";
  if (config.playStoreUrl !== "github-release-auto") return config.playStoreUrl || "";
  const isGitHubPages = window.location.hostname.endsWith(".github.io");
  if (!isGitHubPages) return "";
  const owner = window.location.hostname.split(".")[0];
  const repository = window.location.pathname.split("/").filter(Boolean)[0];
  if (!owner || !repository) return "";
  return `https://github.com/${owner}/${repository}/releases/latest/download/SmartRideAI.apk`;
}

const downloadUrl = resolveDownloadUrl();

function openRelease(event) {
  if (config.published && config.playStoreUrl) return;
  event.preventDefault();
  modal?.classList.add("open");
  modal?.querySelector("button")?.focus();
}

document.querySelectorAll("[data-play-link]").forEach((link) => {
  if (config.published && downloadUrl) {
    link.href = downloadUrl;
    link.removeAttribute("aria-disabled");
    link.querySelector("span")?.replaceChildren("Tải APK trên GitHub");
  } else {
    link.href = "#";
    link.setAttribute("aria-disabled", "true");
    link.addEventListener("click", openRelease);
  }
});

document.querySelectorAll("[data-support-email]").forEach((link) => {
  if (config.supportEmail) {
    link.href = `mailto:${config.supportEmail}`;
    link.textContent = config.supportEmail;
  } else {
    link.removeAttribute("href");
    link.textContent = "Sẽ cập nhật trước khi phát hành";
  }
});

document.querySelectorAll("[data-feedback-link]").forEach((link) => {
  if (config.feedbackUrl) link.href = config.feedbackUrl;
});

document.querySelectorAll("[data-current-year]").forEach((node) => {
  node.textContent = new Date().getFullYear();
});

modal?.addEventListener("click", (event) => {
  if (event.target === modal || event.target.closest("[data-close-modal]")) modal.classList.remove("open");
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") modal?.classList.remove("open");
});
