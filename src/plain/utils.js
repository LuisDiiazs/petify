const STATUS_LABELS = {
  AVAILABLE: "Disponível",
  PENDING_ADOPTION: "Em processo de adoção",
  ADOPTED: "Adotado",
  SUBMITTED: "Enviado",
  IN_REVIEW: "Em análise",
  INTERVIEW: "Entrevista",
  APPROVED: "Aprovado",
  COMPLETED: "Concluído",
  REJECTED: "Recusado",
  CANCELLED: "Cancelado",
  LOST: "Perdido",
  FOUND: "Encontrado",
  ACTIVE: "Ativo",
  INACTIVE: "Inativo",
};

/** Escapa valores para inserção segura em conteúdo HTML. */
export function esc(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

export function formatDate(value) {
  if (value === null || value === undefined || value === "") return "—";
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) return "—";
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit", month: "short", year: "numeric",
  }).format(date);
}

/** Recebe centavos, conforme os valores monetários da aplicação. */
export function formatMoney(cents) {
  const amount = Number(cents);
  if (!Number.isFinite(amount)) return "—";
  return new Intl.NumberFormat("pt-BR", {
    style: "currency", currency: "BRL",
  }).format(amount / 100);
}

export function statusLabel(status) {
  if (status == null || status === "") return "—";
  return STATUS_LABELS[String(status).toUpperCase()] ?? String(status);
}

/** Exibe aviso textual, sem inserir HTML fornecido pelo chamador. */
export function toast(message, { type = "info", duration = 3500 } = {}) {
  if (typeof document === "undefined") return null;
  let region = document.querySelector("[data-toast-region]");
  if (!region) {
    region = document.createElement("div");
    region.dataset.toastRegion = "";
    region.setAttribute("role", "status");
    region.setAttribute("aria-live", "polite");
    Object.assign(region.style, {
      position: "fixed", zIndex: "9999", top: "1rem", right: "1rem",
      maxWidth: "min(26rem, calc(100vw - 2rem))",
    });
    document.body.append(region);
  }
  const item = document.createElement("div");
  item.textContent = String(message ?? "");
  item.dataset.type = ["success", "error", "warning", "info"].includes(type) ? type : "info";
  Object.assign(item.style, {
    marginBottom: ".5rem", padding: ".8rem 1rem", borderRadius: ".75rem",
    color: "#342d24", background: "#fff", boxShadow: "0 4px 18px #0002",
    border: "1px solid #e7ddcf",
  });
  region.append(item);
  const timeout = Number.isFinite(duration) ? Math.max(0, duration) : 3500;
  if (timeout) setTimeout(() => item.remove(), timeout);
  return item;
}

export function getId(value) {
  if (value && typeof value === "object") return value.id ?? value.animalId ?? "";
  return value ?? "";
}

/** Converte campos de um formulário em objeto simples, preservando checkbox e múltiplos valores. */
export function formData(form) {
  const data = new FormData(form);
  const result = {};
  for (const [key, value] of data.entries()) {
    if (Object.hasOwn(result, key)) {
      result[key] = Array.isArray(result[key]) ? [...result[key], value] : [result[key], value];
    } else {
      result[key] = value;
    }
  }
  for (const field of form.querySelectorAll('input[type="checkbox"][name]:not(:checked)')) {
    if (!(field.name in result)) result[field.name] = false;
  }
  return result;
}
