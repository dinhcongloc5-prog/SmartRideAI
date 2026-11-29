const config = window.SMART_RIDE_CONFIG || {};
const modal = document.querySelector("#release-modal");

function resolveDownloadUrl() {
  if (window.location.hostname.endsWith(".github.io")) return "SmartRideAI.apk";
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
    link.addEventListener("click", async (event) => {
      if (!window.location.hostname.endsWith(".github.io")) return;
      event.preventDefault();
      const label = link.querySelector("span");
      const original = label?.textContent || "Tải APK trên GitHub";
      if (label) label.textContent = "Đang chuẩn bị tải…";
      try {
        const response = await fetch("SmartRideAI.apk?download=1", { cache: "no-store" });
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        const blob = await response.blob();
        const objectUrl = URL.createObjectURL(blob);
        const download = document.createElement("a");
        download.href = objectUrl;
        download.download = "SmartRideAI.apk";
        document.body.appendChild(download);
        download.click();
        download.remove();
        setTimeout(() => URL.revokeObjectURL(objectUrl), 15000);
        if (label) label.textContent = "Đã bắt đầu tải APK";
      } catch (error) {
        if (label) label.textContent = original;
        window.location.href = "SmartRideAI.apk";
      }
    });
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
