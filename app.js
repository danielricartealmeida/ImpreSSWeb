(() => {
  "use strict";
  const config = window.IMPRE_CONFIG || {};
  const fields = {
    empresa: "Empresa a informar",
    cnpj: "A informar",
    endereco: "A informar",
    cidade: "A informar",
    email: "A informar",
    telefone: "A informar",
    revisao: "Pendente de revisão"
  };
  document.querySelectorAll("[data-config]").forEach(el => {
    const key = el.dataset.config;
    const value = typeof config[key] === "string" ? config[key].trim() : "";
    el.textContent = value || fields[key] || "";
    if (key === "email" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      const link = document.createElement("a");
      link.href = "mailto:" + value;
      link.textContent = value;
      el.replaceChildren(link);
    }
  });
  const incomplete = Object.keys(fields).some(key => !String(config[key] || "").trim());
  document.querySelectorAll("[data-draft]").forEach(el => { el.hidden = !incomplete; });

  const themeButton = document.getElementById("theme-toggle");
  const media = window.matchMedia("(prefers-color-scheme: dark)");
  const theme = () => document.documentElement.dataset.theme || (media.matches ? "dark" : "light");
  function updateButton() {
    const isDark = theme() === "dark";
    themeButton.setAttribute("aria-label", isDark ? "Ativar tema claro" : "Ativar tema escuro");
    themeButton.title = themeButton.getAttribute("aria-label");
    themeButton.querySelector(".theme-label").textContent = isDark ? "Claro" : "Escuro";
    themeButton.querySelector(".theme-symbol").textContent = isDark ? "☀" : "☾";
  }
  // Preferência só existe na página em memória; não usa cookies nem localStorage.
  // O sistema operacional define o tema inicial de cada página.
  themeButton.addEventListener("click", () => {
    document.documentElement.dataset.theme = theme() === "dark" ? "light" : "dark";
    updateButton();
  });
  media.addEventListener("change", updateButton);
  updateButton();
})();
