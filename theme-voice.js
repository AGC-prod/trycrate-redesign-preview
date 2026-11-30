/* ==========================================================================
   Shared Theme (System-Synced Light/Dark + Crate Presets) & Voice A/B Engine
   ========================================================================== */
(function () {
  const mq = window.matchMedia("(prefers-color-scheme: dark)");

  function getSavedMode() {
    return localStorage.getItem("crate-proto-mode") || "system";
  }

  function applyTheme(mode) {
    const resolved = mode === "system" ? (mq.matches ? "dark" : "light") : mode;
    document.documentElement.setAttribute("data-theme", resolved);
    document.documentElement.setAttribute("data-theme-mode", mode);
    localStorage.setItem("crate-proto-mode", mode);

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-theme-btn") === mode);
    });
    const nextLabel = resolved === "dark" ? "Switch to light mode" : "Switch to dark mode";
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.setAttribute("aria-label", nextLabel);
      btn.setAttribute("title", nextLabel);
      btn.setAttribute("aria-pressed", String(resolved === "dark"));
    });
    window.dispatchEvent(new CustomEvent("crate:theme", { detail: { mode, resolved } }));
  }

  function applyPreset(preset) {
    if (!preset || preset === "ios-clean") {
      document.documentElement.removeAttribute("data-preset");
    } else {
      document.documentElement.setAttribute("data-preset", preset);
    }
    localStorage.setItem("crate-proto-preset", preset || "ios-clean");
    document.querySelectorAll("[data-preset-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-preset-btn") === (preset || "ios-clean"));
    });
    window.dispatchEvent(new CustomEvent("crate:preset", { detail: { preset: preset || "ios-clean" } }));
  }

  function applyVoice(voice) {
    const v = voice === "b" ? "b" : "a";
    document.documentElement.setAttribute("data-voice", v);
    localStorage.setItem("crate-proto-voice", v);
    document.querySelectorAll("[data-va][data-vb]").forEach((el) => {
      const html = el.getAttribute(v === "a" ? "data-va" : "data-vb");
      if (html !== null) el.innerHTML = html;
    });
    document.querySelectorAll("[data-voice-btn]").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-voice-btn") === v);
    });
  }

  // Initialize immediately
  applyTheme(getSavedMode());
  applyPreset(localStorage.getItem("crate-proto-preset") || "ios-clean");

  mq.addEventListener("change", () => {
    if (getSavedMode() === "system") applyTheme("system");
  });

  document.addEventListener("DOMContentLoaded", () => {
    applyTheme(getSavedMode());
    applyPreset(localStorage.getItem("crate-proto-preset") || "ios-clean");
    applyVoice(localStorage.getItem("crate-proto-voice") || "a");

    document.querySelectorAll("[data-theme-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyTheme(btn.getAttribute("data-theme-btn")));
    });
    document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const current = document.documentElement.getAttribute("data-theme") || (mq.matches ? "dark" : "light");
        applyTheme(current === "dark" ? "light" : "dark");
      });
    });
    document.querySelectorAll("[data-voice-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyVoice(btn.getAttribute("data-voice-btn")));
    });
    document.querySelectorAll("[data-preset-btn]").forEach((btn) => {
      btn.addEventListener("click", () => applyPreset(btn.getAttribute("data-preset-btn")));
    });
  });

  window.CrateProto = { applyTheme, applyPreset, applyVoice };
})();
