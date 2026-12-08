import { query, mutate } from "./api.js";
import { esc, toast } from "./utils.js";
import { renderShell } from "./shell.js";
import { renderPublicPage } from "./public-pages.js";
import { renderOrgPage } from "./org-pages.js";
import { startLogin } from "../const.js";

const root = document.getElementById("root");
let currentUser = null;
let renderSequence = 0;
const chatTimers = new Set();
const notify = (message, type = "info") => toast(message, { type });
function isPostLoginDestination(value) {
  try {
    const url = new URL(value, location.origin);
    return url.origin === location.origin && (["/minha-conta", "/admin", "/acompanhar", "/perdidos"].includes(url.pathname) || /^\/perdidos\/\d+\/?$/.test(url.pathname));
  } catch { return false; }
}

function routeParams(url) {
  const params = Object.fromEntries(url.searchParams.entries());
  const match = url.pathname.match(/^\/(?:animais|perdidos)\/(\d+)\/?$/);
  if (match) params.id = match[1];
  if (request) params.id = request[1];
  return params;
}

function clearChatTimers() {
  for (const timer of chatTimers) clearInterval(timer);
  chatTimers.clear();
}

async function render() {
  const sequence = ++renderSequence;
  clearChatTimers();
  const url = new URL(window.location.href);
  const path = url.pathname.replace(/\/$/, "") || "/";
  const params = routeParams(url);
  if (path === "/planos") { navigate("/", true); return; }
  try {
    try { currentUser = await query("auth.me", {}); }
    catch { currentUser = null; }
    if (currentUser && path === "/entrar") {
      try {
        const destination = sessionStorage.getItem("petify:post-login-destination");
        if (isPostLoginDestination(destination)) {
          sessionStorage.removeItem("petify:post-login-destination");
          navigate(destination, true);
          return;
        }
      } catch { /* sessionStorage pode estar indisponível; a navegação segue normalmente. */ }
    }
    const context = { path, params, user: currentUser };
    let content = await renderPublicPage(context);
    if (content === null) content = await renderOrgPage(context);
    if (content === null) content = `<section class="container page-section"><h1>Página não encontrada</h1><p>Não encontramos este endereço.</p><a class="btn" data-nav href="/">Voltar ao início</a></section>`;
    if (sequence !== renderSequence) return;
    root.innerHTML = renderShell({ content, user: currentUser, path });
    document.title = `${pageTitle(path)} · Petify`;
    document.querySelectorAll('form[data-filter="lost"] select[name="type"]').forEach(x => x.value = params.type || "");
    document.querySelectorAll('form[data-filter="lost"] select[name="species"]').forEach(x => x.value = params.species || "");
    await window.PetifyMaps?.mountAll?.();
  } catch (error) {
    if (sequence !== renderSequence) return;
    root.innerHTML = renderShell({ content: `<section class="container page-section"><h1>O site encontrou um problema</h1><p class="alert alert--error" role="alert">${esc(error?.message || "Tente atualizar a página.")}</p><button class="btn" data-action="retry">Tentar novamente</button></section>`, user: currentUser, path });
  }
}

function pageTitle(path) {
  const titles = { "/": "Adoção responsável", "/adotar": "Animais para adoção", "/perdidos": "Perdidos e encontrados", "/admin": "Administração" };
  return titles[path] || "Petify";
}

function setNested(target, key, value) {
  const parts = key.split(".");
  let node = target;
  for (let i = 0; i < parts.length - 1; i++) node = node[parts[i]] ||= {};
  node[parts.at(-1)] = value;
}

function parseForm(form) {
  const output = {};
  const formData = new FormData(form);
  for (const [key, raw] of formData.entries()) {
    if (raw instanceof File) {
      if (raw.size) throw new Error("O envio de arquivos ainda não está habilitado nesta tela. Informe uma URL pública da imagem.");
      continue;
    }
    const element = form.elements.namedItem(key);
    let value = String(raw).trim();
    if (value === "" && element?.type !== "checkbox") continue;
    if (element?.type === "number" || ["id", "animalId", "matchId", "campaignId", "requestId", "beneficiaryCount", "ageYears"].includes(key)) value = value === "" ? undefined : Number(value);
    if (element?.type === "checkbox") value = true;
    if (["true", "false"].includes(value)) value = value === "true";
    if (key === "photos" && value.startsWith("data:image/")) value = [value];
    else if (["photos", "colorTags"].includes(key)) value = value.split(/\r?\n|,/).map(s => s.trim()).filter(Boolean);
    const parts = key.split(".");
    let node = output;
    for (let i = 0; i < parts.length - 1; i++) node = node[parts[i]] ||= {};
    const leaf = parts.at(-1);
    if (Object.prototype.hasOwnProperty.call(node, leaf)) node[leaf] = Array.isArray(node[leaf]) ? [...node[leaf], value] : [node[leaf], value];
    else node[leaf] = value;
  }
  form.querySelectorAll('input[type="checkbox"][name]').forEach(input => {
    if (!input.checked) setNested(output, input.name, false);
  });
  return output;
}

function showFormMessage(form, text, kind = "success") {
  const notice = form.querySelector("[data-notice]");
  if (notice) {
    notice.className = `alert alert--${kind}`;
    notice.setAttribute("role", kind === "error" ? "alert" : "status");
    notice.textContent = text;
  } else notify(text, kind);
}

function downloadReport(result, format, printWindow = null) {
  if (!result?.content) throw new Error("O servidor não retornou conteúdo para o relatório.");
  if (format === "pdf") {
    if (!printWindow) {
      notify("Permita a abertura da janela de impressão para salvar como PDF.", "warning");
      return;
    }
    printWindow.document.open();
    printWindow.document.write(result.content);
    printWindow.document.close();
    printWindow.addEventListener("load", () => setTimeout(() => printWindow.print(), 250), { once: true });
    return;
  }
  const blob = new Blob([result.content], { type: result.mime || "text/csv;charset=utf-8" });
  const anchor = document.createElement("a");
  anchor.href = URL.createObjectURL(blob);
  anchor.download = result.filename || "relatorio-petify.csv";
  anchor.click();
  setTimeout(() => URL.revokeObjectURL(anchor.href), 1000);
}

function chatMarkup(token) {
  return `<section class="public-chat paper-card" data-public-chat="${esc(token)}"><h3>Conversa privada</h3><div class="chat-messages" data-chat-messages role="log" aria-live="polite">Carregando conversa…</div><form data-chat-send data-token="${esc(token)}"><label>Seu nome<input name="senderName" minlength="2" maxlength="160" required></label><label>Mensagem<textarea name="body" maxlength="2000" required></textarea></label><button class="btn" type="submit">Enviar mensagem</button></form></section>`;
}

async function refreshChat(container) {
  const token = container.dataset.publicChat;
  if (!token || !container.isConnected) return;
  try {
    const chat = await query("public.chat.get", { token });
    const list = container.querySelector("[data-chat-messages]");
    if (!list) return;
    list.innerHTML = chat.messages.map(message => `<article class="chat-message"><b>${esc(message.senderName || message.sender || "Participante")}</b><p>${esc(message.body)}</p><time>${esc(message.createdAt ? new Date(message.createdAt).toLocaleString("pt-BR") : "")}</time></article>`).join("") || "<p>Conversa iniciada. Envie uma mensagem para combinar com segurança.</p>";
  } catch (error) {
    const list = container.querySelector("[data-chat-messages]");
    if (list) list.textContent = error?.message || "Não foi possível carregar as mensagens.";
  }
}

async function handleClick(event) {
  const action = event.target.closest("[data-action]");
  if (action) {
    const name = action.dataset.action;
    if (name === "manus-login") {
      try {
        if (isPostLoginDestination(location.href)) sessionStorage.setItem("petify:post-login-destination", location.pathname + location.search + location.hash);
        startLogin();
      } catch (error) { notify(error.message, "error"); }
      return;
    }
    if (name === "logout") {
      try { await mutate("auth.logout", {}); currentUser = null; navigate("/"); }
      catch (error) { notify(error.message || "Não foi possível sair.", "error"); }
      return;
    }
    if (name === "retry") { render(); return; }
  }
  const link = event.target.closest("a[href]");
  if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute("download")) return;
  const target = new URL(link.href, location.href);
  if (target.origin !== location.origin || link.hasAttribute("data-external")) return;
  event.preventDefault();
  if (target.pathname === "/entrar" && isPostLoginDestination(location.href)) {
    try { sessionStorage.setItem("petify:post-login-destination", location.pathname + location.search + location.hash); } catch {}
  }
  navigate(target.pathname + target.search + target.hash);
}

function navigate(destination, replace = false) {
  if (replace) history.replaceState({}, "", destination);
  else history.pushState({}, "", destination);
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
}

async function handleSubmit(event) {
  const form = event.target.closest("form");
  if (!form) return;
  if (form.matches("[data-filter]")) {
    event.preventDefault();
    const queryString = new URLSearchParams([...new FormData(form)].filter(([, value]) => String(value).trim() !== "")).toString();
    navigate(`${location.pathname}${queryString ? `?${queryString}` : ""}`);
    return;
  }
  if (form.matches("[data-query]")) {
    event.preventDefault();
    try {
      const input = parseForm(form);
      const result = await query(form.dataset.query, input);
      const output = form.querySelector("[data-query-result]") || document.createElement("section");
      output.className = "paper-card query-result";
      output.setAttribute("data-query-result", "");
      if (form.dataset.query === "public.adoption.track") {
        output.innerHTML = `<h2>Solicitação #${esc(result.id)} · ${esc(result.animalName)}</h2><p>Status: <strong>${esc(result.status)}</strong></p><p>Enviada em ${esc(result.createdAt ? new Date(result.createdAt).toLocaleString("pt-BR") : "—")}</p><p>${esc(result.notificationMessage || "")}</p>${Array.isArray(result.history) ? `<ol>${result.history.map(item => `<li>${esc(item.event)} · ${esc(item.createdAt ? new Date(item.createdAt).toLocaleString("pt-BR") : "")}</li>`).join("")}</ol>` : ""}`;
      } else output.innerHTML = `<h2>Resultado</h2><pre>${esc(JSON.stringify(result, null, 2))}</pre>`;
      if (!output.isConnected) form.after(output);
    } catch (error) { showFormMessage(form, error.message || "Consulta não concluída.", "error"); }
    return;
  }
  if (form.matches("[data-rpc]")) {
    event.preventDefault();
    const button = form.querySelector('button[type="submit"],button:not([type])');
    const wantsPdf = form.dataset.rpc === "org.reports.export" && form.querySelector('[name="format"]')?.value === "pdf";
    const printWindow = wantsPdf ? window.open("about:blank", "_blank") : null;
    if (button) { button.disabled = true; button.dataset.previousText = button.textContent; button.textContent = "Enviando…"; }
    try {
      const input = parseForm(form);
      const path = form.dataset.rpc;
      if (path === "public.lostFound.create" && !currentUser) {
        throw new Error("Entre na sua conta para publicar um relato.");
      }
      if (path === "public.lostFound.create" && typeof input.street === "string") {
        const street = input.street.trim();
        delete input.street;
        if (street) input.features = `${input.features}\nReferência aproximada: ${street}`;
      }
      if (path === "org.animals.create") {
        if (typeof input.ageYears === "number") input.ageYears = String(input.ageYears);
        if (typeof input.personality === "string") input.personality = input.personality.split(",").map(value => value.trim()).filter(Boolean);
      }
      if (path === "org.campaigns.create" && input.goal !== undefined) {
        input.goalCents = Math.round(input.goal * 100);
        delete input.goal;
      }
      const result = form.dataset.method === "query" ? await query(path, input) : await mutate(path, input);
      if (path === "org.reports.export") { downloadReport(result, input.format, printWindow); return; }
      showFormMessage(form, form.dataset.success || "Alterações salvas.", "success");
      if (path === "public.lostFound.startConversation" && result?.token) {
        form.insertAdjacentHTML("afterend", chatMarkup(result.token));
        const chat = form.nextElementSibling;
        await refreshChat(chat);
        const timer = setInterval(() => refreshChat(chat), 5000);
        chatTimers.add(timer);
      }
      const redirect = form.dataset.redirect;
      if (redirect) {
        let dest = redirect.replace("{id}", encodeURIComponent(result?.id ?? result?.requestId ?? ""));
        navigate(dest);
        return;
      }
      if (form.dataset.refresh === "true") { setTimeout(render, 300); return; }
      if (["org.animals.create", "org.animals.remove", "org.requests.transition", "org.team.invite", "org.team.remove", "org.team.updateRole", "org.campaigns.create", "org.campaigns.updateStatus", "org.campaigns.recordDonation"].includes(path)) setTimeout(render, 450);
    } catch (error) { showFormMessage(form, error?.message || "Não foi possível concluir a operação.", "error"); }
    finally { if (button?.isConnected) { button.disabled = false; button.textContent = button.dataset.previousText || "Salvar"; } }
    return;
  }
  if (form.matches("[data-chat-send]")) {
    event.preventDefault();
    const input = parseForm(form);
    try {
      await mutate("public.chat.send", { token: form.dataset.token, ...input });
      form.reset();
      const chat = form.closest("[data-public-chat]");
      await refreshChat(chat);
      notify("Mensagem enviada.", "success");
    } catch (error) { notify(error.message || "Não foi possível enviar a mensagem.", "error"); }
  }
}

document.addEventListener("change", event => {
  const input = event.target.closest("[data-lost-photo]");
  if (!input) return;
  const picker = input.closest(".lost-photo-picker");
  const preview = picker?.querySelector("[data-lost-photo-preview]");
  const hidden = picker?.querySelector("[data-lost-photo-value]");
  const file = input.files?.[0];
  if (!file) return;
  if (!file.type.startsWith("image/")) {
    input.value = "";
    if (hidden) hidden.value = "";
    if (preview) preview.innerHTML = "<span>Selecione um arquivo de imagem.</span>";
    return;
  }
  if (file.size > 4 * 1024 * 1024) {
    input.value = "";
    if (hidden) hidden.value = "";
    if (preview) preview.innerHTML = "<span>A imagem deve ter no máximo 4 MB.</span>";
    return;
  }
  const reader = new FileReader();
  reader.onload = () => {
    if (hidden) hidden.value = String(reader.result || "");
    if (preview) preview.innerHTML = `<img src="${esc(String(reader.result || ""))}" alt="Prévia da foto selecionada">`;
  };
  reader.readAsDataURL(file);
});

document.addEventListener("click", handleClick);
document.addEventListener("submit", handleSubmit);
window.addEventListener("popstate", render);

render();
