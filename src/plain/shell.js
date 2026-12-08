import { mutate } from "./api.js";
import { esc, toast } from "./utils.js";

const NAV = [
  ["/", "Início"],
  ["/adotar", "Adotar"],
  ["/perdidos", "Perdidos & encontrados"],
  ["/minha-conta", "Minha conta"],
];

function link(href, label, current) {
  const active = href === "/" ? current === "/" : current === href || current.startsWith(`${href}/`);
  return `<a href="${href}" data-nav class="site-nav__link${active ? " active" : ""}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
}

function installShellEvents() {
  if (document.documentElement.dataset.petifyShellEvents) return;
  document.documentElement.dataset.petifyShellEvents = "true";
  document.addEventListener("click", async event => {
    const toggle = event.target.closest("[data-menu-toggle]");
    if (toggle) {
      const menu = document.getElementById("petify-mobile-nav");
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      toggle.setAttribute("aria-label", expanded ? "Abrir menu" : "Fechar menu");
      if (menu) menu.hidden = expanded;
      return;
    }
    const logout = event.target.closest("[data-logout]");
    if (logout) {
      logout.disabled = true;
      try {
        await mutate("auth.logout", {});
        try { sessionStorage.removeItem("manus-cookie"); } catch {}
        toast("Você saiu da sua conta.", { type: "success" });
        window.location.assign("/");
      } catch (error) {
        logout.disabled = false;
        toast(error?.message || "Não foi possível sair agora.", { type: "error" });
      }
    }
  });
}

/** Casca compartilhada e navegação responsiva da interface HTML/JS vanilla. */
export function renderShell({ content = "", user = null, path = "/" } = {}) {
  const current = typeof path === "string" ? path.split(/[?#]/, 1)[0] || "/" : "/";
  const authenticated = Boolean(user);
  const name = user && typeof user === "object" ? user.name : "";
  const adminLink = user?.role === "admin" ? link("/admin", "Administração", current) : "";
  const authControls = authenticated
    ? `${adminLink}<button type="button" class="btn btn--ghost btn--small" data-logout${name ? ` title="Sair (${esc(name)})"` : ""}>Sair</button>`
    : `<a href="/entrar" data-nav class="btn btn--outline btn--small"${current === "/entrar" ? ' aria-current="page"' : ""}>Entrar</a>`;
  const mobileAuth = authenticated
    ? `${adminLink}<button type="button" class="btn btn--ghost" data-logout>Sair</button>`
    : `<a href="/entrar" data-nav class="site-nav__link">Entrar</a>`;

  installShellEvents();
  return `<div class="site-shell">
    <header class="site-header">
      <div class="site-container site-header__inner">
        <a href="/" data-nav class="site-brand" aria-label="Petify — página inicial"><img src="/petify-logo.webp" alt="Petify" width="142" height="48"></a>
        <nav class="site-nav site-nav--desktop" aria-label="Navegação principal">${NAV.map(([href, label]) => link(href, label, current)).join("")}</nav>
        <div class="site-header__actions site-header__actions--desktop">${authControls}</div>
        <button type="button" class="site-menu-toggle" data-menu-toggle aria-controls="petify-mobile-nav" aria-expanded="false" aria-label="Abrir menu"><span aria-hidden="true">☰</span></button>
      </div>
      <nav id="petify-mobile-nav" class="site-nav-mobile" aria-label="Navegação móvel" hidden>${NAV.map(([href, label]) => link(href, label, current)).join("")}${mobileAuth}</nav>
    </header>
    <main id="main-content" class="site-content">${content}</main>
  </div>`;
}
