(() => {
  const root = document.getElementById("root");
  const animals = [
    {
      id: 1, name: "Luna", species: "Cão", breed: "Vira-lata (SRD)", color: "Caramelo",
      sex: "Fêmea", age: "2 anos", size: "Médio · 12 kg",
      city: "Curitiba", state: "PR",
      text: "Carinhosa, tranquila e brincalhona.",
      personality: "Muito afetuosa, adora colo e convive bem com crianças e outros cães. Aprende rápido e já faz as necessidades no lugar certo.",
      history: "Resgatada em situação de rua no bairro Portão, em Curitiba. Passou por tratamento, recuperou o peso e hoje está pronta para uma nova família.",
      health: "Vacinada, vermifugada e castrada. Última consulta veterinária sem nenhuma alteração.",
      vaccinated: true, neutered: true, dewormed: true, microchipped: true,
      requirements: "Moradia segura e telada, compromisso com passeios diários e acompanhamento veterinário. Adoção apenas para maiores de 18 anos.",
      organization: "Instituto Patas do Bairro", organizationCity: "Curitiba · PR",
      organizationPhone: "(41) 99999-0001", organizationEmail: "contato@patasdobairro.org",
      photo: "./luna.png",
    },
    {
      id: 2, name: "Bento", species: "Cão", breed: "Beagle", color: "Tricolor",
      sex: "Macho", age: "3 anos", size: "Médio · 14 kg",
      city: "São José dos Pinhais", state: "PR",
      text: "Dócil, paciente e muito sociável.",
      personality: "Calmo com pessoas e ótimo com crianças. Gosta de brincar ao ar livre e se adapta bem a apartamentos com passeios regulares.",
      history: "Entregue por uma família que precisou mudar de cidade e não podia levá-lo. Está há 4 meses no abrigo aguardando um novo lar.",
      health: "Vacinado, vermifugado, castrado e microchipado. Acompanhamento veterinário em dia.",
      vaccinated: true, neutered: true, dewormed: true, microchipped: true,
      requirements: "Passeios diários, moradia que permita animais e tempo para adaptação. Adoção apenas para maiores de 18 anos.",
      organization: "Instituto Patas do Bairro", organizationCity: "Curitiba · PR",
      organizationPhone: "(41) 99999-0001", organizationEmail: "contato@patasdobairro.org",
      photo: "./bento.webp",
    },
    {
      id: 3, name: "Mingau", species: "Gato", breed: "SRD", color: "Branco e cinza",
      sex: "Macho", age: "1 ano e 4 meses", size: "Pequeno · 4 kg",
      city: "Curitiba", state: "PR",
      text: "Curioso e companheiro.",
      personality: "Sociável, brincalhão e muito apegado aos tutores. Usa a caixa de areia corretamente e gosta de arranhadores.",
      history: "Encontrado ainda filhote dentro de uma caixa perto de um mercado. Foi cuidado por uma voluntária até estar pronto para adoção.",
      health: "Vacinado, vermifugado e castrado. Testado negativo para FIV e FeLV.",
      vaccinated: true, neutered: true, dewormed: true, microchipped: false,
      requirements: "Ambiente telado ou seguro contra fugas, caixa de areia e enriquecimento ambiental. Adoção apenas para maiores de 18 anos.",
      organization: "Instituto Patas do Bairro", organizationCity: "Curitiba · PR",
      organizationPhone: "(41) 99999-0001", organizationEmail: "contato@patasdobairro.org",
      photo: "./mingau.webp",
    },
    {
      id: 4, name: "Simba", species: "Gato", breed: "SRD", color: "Laranja",
      sex: "Macho", age: "2 anos", size: "Pequeno · 5 kg",
      city: "Curitiba", state: "PR",
      text: "Muito apegado e tranquilo.",
      personality: "Gosta de colo, ronca alto quando é acariciado e adora dormir ao sol. Usa caixa de areia perfeitamente.",
      history: "Resgatado de baixo de um carro em uma oficina mecânica. Foi tratado e está pronto para adoção responsável.",
      health: "Vacinado, vermifugado e castrado. Testado negativo para FIV e FeLV.",
      vaccinated: true, neutered: true, dewormed: true, microchipped: false,
      requirements: "Ambiente seguro e telado, caixa de areia e enriquecimento ambiental. Adoção apenas para maiores de 18 anos.",
      organization: "Instituto Patas do Bairro", organizationCity: "Curitiba · PR",
      organizationPhone: "(41) 99999-0001", organizationEmail: "contato@patasdobairro.org",
      photo: "./imagem 3.jpg",
    },
  ];
  const lostReports = [
    { id: 501, type: "Desaparecida", kind: "LOST", name: "Nina", species: "Cão", color: "Preta com peito branco", city: "Curitiba", neighborhood: "Centro", state: "PR", street: "Rua XV de Novembro", happenedAt: "2026-11-20", contactName: "Ana Silva", contactPhone: "41999990001", contactEmail: "ana@email.com", lat: -25.4284, lng: -49.2733, createdAt: "2026-11-20T10:00:00Z" },
    { id: 502, type: "Encontrado", kind: "FOUND", name: "Animal sem identificação", species: "Cão", color: "Preta com peito branco", city: "Curitiba", neighborhood: "Alto da Glória", state: "PR", street: "Rua Conselheiro Laurindo", happenedAt: "2026-11-25", contactName: "Carlos Mendes", contactPhone: "41988880002", contactEmail: "carlos@email.com", lat: -25.4174, lng: -49.2636, createdAt: "2026-11-25T14:30:00Z" },
    { id: 503, type: "Desaparecida", kind: "LOST", name: "Bolinha", species: "Cão", breed: "SRD", color: "Caramelo com coleira azul", city: "São Paulo", neighborhood: "Vila Madalena", state: "SP", street: "Rua Aspicuelta", happenedAt: "2026-12-01", contactName: "Marcos Oliveira", contactPhone: "11977770003", contactEmail: "marcos@email.com", lat: -23.5563, lng: -46.6945, createdAt: "2026-12-01T09:15:00Z" },
    { id: 504, type: "Desaparecida", kind: "LOST", name: "Mia", species: "Gato", breed: "SRD", color: "Cinza com patas brancas", city: "Belo Horizonte", neighborhood: "Savassi", state: "MG", street: "Rua da Bahia", happenedAt: "2026-12-02", contactName: "Fernanda Costa", contactPhone: "31966660004", contactEmail: "fernanda@email.com", lat: -19.9167, lng: -43.9345, createdAt: "2026-12-02T16:45:00Z" },
    { id: 505, type: "Desaparecida", kind: "LOST", name: "Thor", species: "Cão", breed: "Golden Retriever", color: "Dourado", city: "Rio de Janeiro", neighborhood: "Ipanema", state: "RJ", street: "Vinícius de Moraes", happenedAt: "2026-12-03", contactName: "Ricardo Santos", contactPhone: "21955550005", contactEmail: "ricardo@email.com", lat: -22.9891, lng: -43.2117, createdAt: "2026-12-03T11:20:00Z" },
  ];
  const navItems = [["/", "Início"], ["/adotar", "Adotar"], ["/perdidos", "Perdidos & encontrados"]];
  const STATES = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
  function esc(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
    })[char]);
  }

  const STORE_ACCOUNTS = "petify.demo.accounts";
  const STORE_USER = "petify.demo.user";
  const STORE_ANIMALS = "petify.demo.animals";
  const STORE_REPORTS = "petify.demo.reports";
  const STORE_DONATIONS = "petify.demo.donations";
  const STORE_POST_LOGIN_DESTINATION = "petify.demo.post-login-destination";
  const memoryStore = {};

  const ONG_ADMIN_EMAIL = "liisotaviodiassoares123@gmail.com";

  function isOngAdmin(user = currentUser()) {
    return Boolean(user && user.email?.toLowerCase() === ONG_ADMIN_EMAIL);
  }

  function ensureOngAdminAccount() {
    const accounts = readStore(STORE_ACCOUNTS, []);
    const existing = accounts.findIndex(item => item.email.toLowerCase() === ONG_ADMIN_EMAIL);
    const adminAccount = {
      name: "Administrador ONG",
      email: ONG_ADMIN_EMAIL,
      phone: "41999990000",
      password: "admin123",
      role: "owner",
      organization: "Instituto Patas do Bairro",
      organizationRole: "owner",
    };
    if (existing >= 0) {
      accounts[existing] = { ...accounts[existing], ...adminAccount };
    } else {
      accounts.push(adminAccount);
    }
    writeStore(STORE_ACCOUNTS, accounts);
  }
  ensureOngAdminAccount();

  async function geocodeReportAddress(city, state, neighborhood, street) {
    const query = [street, neighborhood, city, state, "Brasil"].filter(Boolean).join(", ");
    if (!query.trim()) return null;
    try {
      const url = new URL("https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates");
      url.searchParams.set("f", "json");
      url.searchParams.set("singleLine", query);
      url.searchParams.set("maxLocations", "5");
      url.searchParams.set("countryCode", "BRA");
      url.searchParams.set("outFields", "*");
      url.searchParams.set("langCode", "POR");
      const response = await fetch(url, { headers: { Accept: "application/json" } });
      if (!response.ok) return null;
      const data = await response.json();
      const candidates = (data.candidates || [])
        .sort((a, b) => Number(b.score || 0) - Number(a.score || 0));
      const candidate = candidates[0];
      if (!candidate) return null;
      return {
        lat: Number(candidate.location?.y),
        lng: Number(candidate.location?.x),
        address: candidate.attributes?.Match_addr || candidate.address || query,
      };
    } catch { return null; }
  }

  function readStore(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw != null) return JSON.parse(raw);
    } catch { /* usa memória */ }
    return Object.prototype.hasOwnProperty.call(memoryStore, key) ? memoryStore[key] : fallback;
  }
  function writeStore(key, value) {
    memoryStore[key] = value;
    try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* usa memória */ }
  }
  function removeStore(key) {
    delete memoryStore[key];
    try { localStorage.removeItem(key); } catch { /* usa memória */ }
  }
  function currentUser() { return readStore(STORE_USER, null); }
  function setCurrentUser(user) { if (user) writeStore(STORE_USER, user); else removeStore(STORE_USER); }
  function postLoginDestination(fallback) {
    const destination = readStore(STORE_POST_LOGIN_DESTINATION, fallback);
    removeStore(STORE_POST_LOGIN_DESTINATION);
    return destination;
  }
  function canManageAnimals(user = currentUser()) {
    if (!user) return false;
    const role = String(user.membership?.role || user.organizationRole || user.role || "").toLowerCase();
    const organization = user.organization;
    const hasOrganization = Boolean(
      user.hasOrganization ||
      user.organizationId ||
      (typeof organization === "string" && organization.trim()) ||
      (organization && typeof organization === "object" && (organization.id || organization.name))
    );
    return hasOrganization && ["owner", "admin", "coordinator"].includes(role);
  }
  function organizationName(user) {
    const organization = user?.organization;
    return typeof organization === "string"
      ? organization
      : organization?.name || user?.organizationName || user?.orgName || "ONG responsável";
  }
  function allAnimals() {
    const saved = readStore(STORE_ANIMALS, []);
    return [...animals, ...saved.filter(item => !animals.some(base => base.id === item.id))];
  }
  function allLostReports() {
    const saved = readStore(STORE_REPORTS, []);
    return [...lostReports, ...saved.filter(item => !lostReports.some(base => base.id === item.id))];
  }
  function allDonations() {
    return readStore(STORE_DONATIONS, []);
  }
  function addDonation(donation) {
    const saved = readStore(STORE_DONATIONS, []);
    saved.push(donation);
    writeStore(STORE_DONATIONS, saved);
  }
  function removeDonation(id) {
    const saved = readStore(STORE_DONATIONS, []);
    const filtered = saved.filter(item => item.id !== id);
    writeStore(STORE_DONATIONS, filtered);
  }
  function formatBirth(value) {
    const [y, m, d] = String(value || "").split("-");
    return y && m && d ? `${d}/${m}/${y}` : "";
  }
  function ageFromBirth(value) {
    const birth = new Date(`${value}T00:00:00`);
    if (Number.isNaN(birth.getTime())) return null;
    const now = new Date();
    let age = now.getFullYear() - birth.getFullYear();
    const beforeBirthday = now.getMonth() < birth.getMonth() || (now.getMonth() === birth.getMonth() && now.getDate() < birth.getDate());
    if (beforeBirthday) age -= 1;
    return age;
  }
  function formError(form, message) {
    const box = form.querySelector("[data-form-error]");
    if (!box) return;
    box.textContent = message;
    box.hidden = !message;
  }
  function fieldText(label, name, type = "text", required = true, extra = "") {
    return `<label>${esc(label)}<input name="${esc(name)}" type="${esc(type)}"${required ? " required" : ""} ${extra}></label>`;
  }
  function fieldSelect(label, name, options, required = true) {
    return `<label>${esc(label)}<select name="${esc(name)}"${required ? " required" : ""}>${options.map(([value, title]) => `<option value="${esc(value)}">${esc(title)}</option>`).join("")}</select></label>`;
  }
  function ngoAgeCategory(animal) {
    const age = String(animal.age || "").toLowerCase();
    const num = Number((age.match(/\d+/) || [])[0]);
    if (/filhote/.test(age)) return "filhote";
    if (/idoso|idosa/.test(age) || (Number.isFinite(num) && num >= 8)) return "idoso";
    if (/(mês|meses)/.test(age) && !/ano/.test(age)) return "filhote";
    return "adulto";
  }
  function applyNgoFilter(form) {
    const species = form.elements.species.value;
    const size = form.elements.size.value;
    const age = form.elements.age.value;
    let shown = 0;
    document.querySelectorAll("[data-ngo-pet]").forEach(card => {
      const ok = (!species || card.dataset.species === species) && (!size || card.dataset.size === size) && (!age || card.dataset.age === age);
      card.hidden = !ok;
      if (ok) shown += 1;
    });
    const empty = document.querySelector("[data-ngo-empty]");
    if (empty) empty.hidden = shown > 0;
    const count = document.querySelector("[data-ngo-count]");
    if (count) count.textContent = String(shown);
  }
  function fallbackCopy(value, done) {
    const input = document.createElement("textarea");
    input.value = value;
    input.setAttribute("readonly", "");
    input.style.position = "fixed";
    input.style.opacity = "0";
    document.body.append(input);
    input.select();
    try { document.execCommand("copy"); done(); } catch { /* sem suporte */ }
    input.remove();
  }
  function renderPixQr() {
    const box = document.querySelector("[data-pix-qr]");
    if (!box || box.dataset.ready || typeof window.qrcode !== "function") return;
    try {
      const qr = window.qrcode(4, "M");
      qr.addData(box.dataset.pix || "");
      qr.make();
      box.innerHTML = qr.createImgTag(5, 8);
      box.dataset.ready = "1";
    } catch {
      box.textContent = "QR Code indisponível.";
    }
  }

  function routeLink(path, label, className = "site-nav__link", current = "") {
    const active = path === current;
    return `<a href="#${path}" class="${className}${active ? " active" : ""}"${active ? ' aria-current="page"' : ""}>${label}</a>`;
  }

  function mapPoints(reports) {
    return esc(JSON.stringify(reports
      .filter(report => Number.isFinite(Number(report.lat)) && Number.isFinite(Number(report.lng)))
      .map(report => ({
        lat: report.lat,
        lng: report.lng,
        type: report.kind,
        title: `${report.type} · ${report.name} · ${report.city}`,
        address: report.address || `${report.street || ""}, ${report.neighborhood || ""}, ${report.city || ""}, ${report.state || ""}`.replace(/^, /, "").replace(/,$/, ""),
        href: `#/perdidos/${report.id}`,
      }))));
  }

  function animalCards(rows) {
    return rows.map(animal => `<article class="paper-card">
      <img class="home-animal-image" src="${esc(animal.photo || "./familia.png")}" alt="Foto de ${esc(animal.name)}" loading="lazy">
      <div class="home-animal-card__body">
        <h3>${esc(animal.name)}</h3>
        <p>${esc(animal.species)} · ${esc(animal.breed)} · ${esc(animal.city)}</p>
        <p class="home-animal-card__organization">${esc(animal.organization)}</p>
        <a class="btn home-animal-button" href="#/animais/${animal.id}">Ver informações</a>
      </div>
    </article>`).join("");
  }

  function pageContent(path, params) {
    if (path.startsWith("/ong") || path === "/cadastrar-animal") {
      return `<section class="container page-section"><h1>Página não encontrada</h1><p>Esta área não está disponível.</p>${routeLink("/", "Voltar ao início", "btn")}</section>`;
    }
    if (path === "/ong") {
      const user = currentUser();
      if (!user) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <p class="eyebrow">Portal da ONG</p>
            <h1>Entrar como ONG</h1>
            <p>Use a conta vinculada à sua organização para acessar o dashboard e a gestão dos animais.</p>
            <form class="form-stack auth-form" data-login data-organization-login>
              <p class="form-error" data-form-error role="alert" hidden></p>
              ${fieldText("E-mail", "email", "email", true, 'autocomplete="email"')}
              ${fieldText("Senha", "password", "password", true, 'autocomplete="current-password"')}
              <button class="btn" type="submit">Entrar na área da ONG</button>
            </form>
            <p class="auth-switch">${routeLink("/", "Voltar ao início")}</p>
          </article>
        </section>`;
      }

      if (!canManageAnimals(user)) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <p class="eyebrow">Acesso restrito</p>
            <h1>Permissão necessária</h1>
            <p>Esta área é exclusiva para contas vinculadas a uma ONG com permissão autorizada.</p>
            <p><button type="button" class="btn btn--outline" data-logout>Sair</button></p>
          </article>
        </section>`;
      }

      const animals = allAnimals();
      const reports = allLostReports();
      const donations = allDonations();
      const accounts = readStore(STORE_ACCOUNTS, []);

      const totalAnimals = animals.length;
      const adoptedAnimals = animals.filter(a => a.status === "adotado").length;
      const availableAnimals = animals.filter(a => a.status === "disponível").length;
      const lostReports = reports.filter(r => r.kind === "LOST").length;
      const foundReports = reports.filter(r => r.kind === "FOUND").length;
      const totalDonations = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);
      const totalUsers = accounts.length;

      const dogs = animals.filter(a => a.species === "Cão").length;
      const cats = animals.filter(a => a.species === "Gato").length;
      const others = animals.filter(a => a.species !== "Cão" && a.species !== "Gato").length;

      const recentAnimals = animals.slice(-5).reverse();
      const recentReports = reports.slice(-5).reverse();
      const recentDonations = donations.slice(-5).reverse();

      const pieTotal = dogs + cats + others || 1;
      const dogsPct = Math.round((dogs / pieTotal) * 100);
      const catsPct = Math.round((cats / pieTotal) * 100);
      const othersPct = Math.round((others / pieTotal) * 100);

      const drawPie = (cx, cy, r, start, end, color) => {
        const x1 = cx + r * Math.cos(start);
        const y1 = cy + r * Math.sin(start);
        const x2 = cx + r * Math.cos(end);
        const y2 = cy + r * Math.sin(end);
        const largeArc = end - start > Math.PI ? 1 : 0;
        return `<path d="M ${cx} ${cy} L ${x1} ${y1} A ${r} ${r} 0 ${largeArc} 1 ${x2} ${y2} Z" fill="${color}"/>`;
      };

      return `<section class="ong-dash">
        <aside class="ong-dash__sidebar">
          <div class="ong-dash__sidebar-brand">
            <img src="./petify-logo.webp" alt="Petify" width="40" height="40">
            <span>Petify ONG</span>
          </div>
          <nav class="ong-dash__sidebar-nav">
            <a href="#/ong" class="ong-dash__nav-item ong-dash__nav-item--active" aria-current="page">
              <span class="ong-dash__nav-icon">📊</span> Dashboard
            </a>
            <a href="#/cadastrar-animal" class="ong-dash__nav-item">
              <span class="ong-dash__nav-icon">🐾</span> Cadastrar Animal
            </a>
            <a href="#/ong/painel" class="ong-dash__nav-item">
              <span class="ong-dash__nav-icon">💰</span> Doações
            </a>
            <a href="#/perdidos" class="ong-dash__nav-item">
              <span class="ong-dash__nav-icon">🔍</span> Perdidos & Encontrados
            </a>
            <a href="#/adotar" class="ong-dash__nav-item">
              <span class="ong-dash__nav-icon">❤️</span> Adoções
            </a>
          </nav>
          <div class="ong-dash__sidebar-footer">
            <div class="ong-dash__user-mini">
              <div class="ong-dash__user-avatar">${user.name ? user.name.split(" ")[0][0].toUpperCase() : "?"}</div>
              <div class="ong-dash__user-info">
                <div class="ong-dash__user-name">${esc(user.name)}</div>
                <div class="ong-dash__user-role">${esc(user.email)}</div>
              </div>
            </div>
            <button type="button" class="ong-dash__logout" data-logout>Sair</button>
          </div>
        </aside>

        <main class="ong-dash__main">
          <header class="ong-dash__header">
            <div class="ong-dash__header-flex">
              <button type="button" class="ong-dash__menu-toggle" aria-label="Menu">☰</button>
              <div class="ong-dash__welcome">
                <p class="ong-dash__welcome-eyebrow">Bem-vindo de volta</p>
                <h1 class="ong-dash__welcome-title">${esc(user.name.split(" ")[0])}</h1>
              </div>
              <div class="ong-dash__header-actions">
                <span class="ong-dash__date">${new Date().toLocaleDateString("pt-BR", { weekday: "long", day: "numeric", month: "long" })}</span>
              </div>
            </div>
          </header>
          <div class="ong-dash__grid">
            <article class="ong-dash__card ong-dash__card--stats">
              <div class="ong-dash__card-header">
                <h2 class="ong-dash__card-title">Visão Geral</h2>
              </div>
              <div class="ong-dash__metrics-grid">
                <div class="ong-dash__metric ong-dash__metric--primary">
                  <div class="ong-dash__metric-icon">🐾</div>
                  <div class="ong-dash__metric-value">${totalAnimals}</div>
                  <div class="ong-dash__metric-label">Animais Cadastrados</div>
                </div>
                <div class="ong-dash__metric ong-dash__metric--success">
                  <div class="ong-dash__metric-icon">✅</div>
                  <div class="ong-dash__metric-value">${adoptedAnimals}</div>
                  <div class="ong-dash__metric-label">Adoções Realizadas</div>
                </div>
                <div class="ong-dash__metric ong-dash__metric--danger">
                  <div class="ong-dash__metric-icon">🔴</div>
                  <div class="ong-dash__metric-value">${lostReports}</div>
                  <div class="ong-dash__metric-label">Desaparecidos Ativos</div>
                </div>
                <div class="ong-dash__metric ong-dash__metric--info">
                  <div class="ong-dash__metric-icon">💰</div>
                  <div class="ong-dash__metric-value">R$ ${totalDonations.toFixed(2).replace(".", ",")}</div>
                  <div class="ong-dash__metric-label">Doações Recebidas</div>
                </div>
                <div class="ong-dash__metric ong-dash__metric--neutral">
                  <div class="ong-dash__metric-icon">👥</div>
                  <div class="ong-dash__metric-value">${totalUsers}</div>
                  <div class="ong-dash__metric-label">Usuários Cadastrados</div>
                </div>
                <div class="ong-dash__metric ong-dash__metric--warning">
                  <div class="ong-dash__metric-icon">⏳</div>
                  <div class="ong-dash__metric-value">${pendingDonations}</div>
                  <div class="ong-dash__metric-label">Doações Pendentes</div>
                </div>
              </div>
            </article>

            <article class="ong-dash__card ong-dash__card--charts">
              <div class="ong-dash__card-header">
                <h2 class="ong-dash__card-title">Distribuição de Animais</h2>
              </div>
              <div class="ong-dash__charts-wrap">
                <div class="ong-dash__pie">
                  <svg class="ong-dash__pie-svg" viewBox="0 0 200 200" width="200" height="200">
                    ${dogs > 0 ? drawPie(100, 100, 85, -Math.PI / 2, -Math.PI / 2 + (dogsPct / 100) * 2 * Math.PI, "#e74c3c") : ""}
                    ${cats > 0 ? drawPie(100, 100, 85, -Math.PI / 2 + (dogsPct / 100) * 2 * Math.PI, -Math.PI / 2 + ((dogsPct + catsPct) / 100) * 2 * Math.PI, "#3498db") : ""}
                    ${others > 0 ? drawPie(100, 100, 85, -Math.PI / 2 + ((dogsPct + catsPct) / 100) * 2 * Math.PI, 3 * Math.PI / 2, "#f39c12") : ""}
                    <circle cx="100" cy="100" r="55" fill="#fff"/>
                    <text x="100" y="100" text-anchor="middle" dy=".35em" font-size="20" font-weight="800" fill="#1a1a2e">${totalAnimals}</text>
                    <text x="100" y="122" text-anchor="middle" font-size="11" fill="#666">total</text>
                  </svg>
                  <div class="ong-dash__pie-legend">
                    <span><span class="ong-dash__pie-dot" style="background:#e74c3c"></span> Cães: ${dogs} (${dogsPct}%)</span>
                    <span><span class="ong-dash__pie-dot" style="background:#3498db"></span> Gatos: ${cats} (${catsPct}%)</span>
                    <span><span class="ong-dash__pie-dot" style="background:#f39c12"></span> Outros: ${others} (${othersPct}%)</span>
                  </div>
                </div>
                <div class="ong-dash__bar">
                  <svg class="ong-dash__bar-svg" viewBox="0 0 500 220" width="500" height="220">
                    <rect x="60" y="20" width="90" height="${availableAnimals > 0 ? 150 : 0}" fill="#27ae60" rx="4"/>
                    <rect x="200" y="20" width="90" height="${adoptedAnimals > 0 ? 150 : 0}" fill="#2ecc71" rx="4"/>
                    <rect x="340" y="20" width="90" height="${lostReports > 0 ? 150 : 0}" fill="#e74c3c" rx="4"/>
                    <text x="105" y="200" text-anchor="middle" font-size="11" fill="#666">Disponível</text>
                    <text x="245" y="200" text-anchor="middle" font-size="11" fill="#666">Adotado</text>
                    <text x="385" y="200" text-anchor="middle" font-size="11" fill="#666">Desaparecido</text>
                    ${availableAnimals > 0 ? `<text x="105" y="${18 - (availableAnimals / Math.max(availableAnimals, adoptedAnimals, lostReports || 1)) * 150}" text-anchor="middle" font-size="10" font-weight="700" fill="#27ae60">${availableAnimals}</text>` : ""}
                    ${adoptedAnimals > 0 ? `<text x="245" y="${18 - (adoptedAnimals / Math.max(availableAnimals, adoptedAnimals, lostReports || 1)) * 150}" text-anchor="middle" font-size="10" font-weight="700" fill="#2ecc71">${adoptedAnimals}</text>` : ""}
                    ${lostReports > 0 ? `<text x="385" y="${18 - (lostReports / Math.max(availableAnimals, adoptedAnimals, lostReports || 1)) * 150}" text-anchor="middle" font-size="10" font-weight="700" fill="#e74c3c">${lostReports}</text>` : ""}
                  </svg>
                </div>
              </div>
            </article>
          </div>

          <div class="ong-dash__grid ong-dash__grid--tables">
            <section class="ong-dash__card ong-dash__card--table">
              <div class="ong-dash__card-header ong-dash__card-header--with-action">
                <h2 class="ong-dash__card-title">Animais Recentes</h2>
                <a href="#/cadastrar-animal" class="ong-dash__btn ong-dash__btn--sm ong-dash__btn--primary">+ Cadastrar</a>
              </div>
              <div class="ong-dash__table-wrap">
                <table class="ong-dash__table">
                  <thead>
                    <tr><th>Nome</th><th>Espécie</th><th>Raça</th><th>Cidade</th><th>Status</th><th>Data</th></tr>
                  </thead>
                  <tbody>
                    ${recentAnimals.map(a => `<tr>
                      <td><strong>${esc(a.name)}</strong></td>
                      <td>${esc(a.species)}</td>
                      <td>${esc(a.breed || "-")}</td>
                      <td>${esc(a.city || "-")}</td>
                      <td><span class="ong-dash__badge ong-dash__badge--${String(a.status || "").toLowerCase() === "adotado" ? "success" : String(a.status || "").toLowerCase() === "disponível" ? "info" : "warning"}">${statusLabel(a.status)}</span></td>
                      <td>${esc(a.createdAt ? a.createdAt.slice(0, 10) : "-")}</td>
                    </tr>`).join("") || `<tr><td colspan="6" class="ong-dash__empty">Nenhum animal cadastrado.</td></tr>`}
                  </tbody>
                </table>
              </div>
            </section>

            <section class="ong-dash__card ong-dash__card--table">
              <div class="ong-dash__card-header ong-dash__card-header--with-action">
                <h2 class="ong-dash__card-title">Desaparecimentos Recentes</h2>
                <a href="#/perdidos?type=LOST&report=1" class="ong-dash__btn ong-dash__btn--sm ong-dash__btn--primary">+ Novo Relatório</a>
              </div>
              <div class="ong-dash__table-wrap">
                <table class="ong-dash__table">
                  <thead>
                    <tr><th>Animal</th><th>Cidade</th><th>Estado</th><th>Bairro</th><th>Rua</th><th>Data</th></tr>
                  </thead>
                  <tbody>
                    ${recentReports.map(r => `<tr>
                      <td><strong>${esc(r.name)}</strong></td>
                      <td>${esc(r.city)}</td>
                      <td>${esc(r.state)}</td>
                      <td>${esc(r.neighborhood)}</td>
                      <td>${esc(r.street || "-")}</td>
                      <td>${esc(r.createdAt ? r.createdAt.slice(0, 10) : "-")}</td>
                    </tr>`).join("") || `<tr><td colspan="6" class="ong-dash__empty">Nenhum desaparecimento registrado.</td></tr>`}
                  </tbody>
                </table>
              </div>
            </section>

            <section class="ong-dash__card ong-dash__card--table">
              <div class="ong-dash__card-header ong-dash__card-header--with-action">
                <h2 class="ong-dash__card-title">Doações Recentes</h2>
                <a href="#/ong/painel" class="ong-dash__btn ong-dash__btn--sm ong-dash__btn--primary">Ver Todas</a>
              </div>
              <div class="ong-dash__table-wrap">
                <table class="ong-dash__table">
                  <thead>
                    <tr><th>Doador</th><th>Tipo</th><th>Valor</th><th>Status</th><th>Data</th></tr>
                  </thead>
                  <tbody>
                    ${recentDonations.map(d => `<tr>
                      <td><strong>${esc(d.donorName)}</strong></td>
                      <td>${esc(d.type)}</td>
                      <td>R$ ${Number(d.amount || 0).toFixed(2).replace(".", ",")}</td>
                      <td><span class="ong-dash__badge ong-dash__badge--${d.status === "confirmada" ? "success" : d.status === "cancelada" ? "danger" : "warning"}">${esc(d.status)}</span></td>
                      <td>${esc(d.createdAt ? d.createdAt.slice(0, 10) : "-")}</td>
                    </tr>`).join("") || `<tr><td colspan="5" class="ong-dash__empty">Nenhuma doação registrada.</td></tr>`}
                  </tbody>
                </table>
              </div>
            </section>
          </div>

          <section class="ong-dash__card ong-dash__card--actions">
            <div class="ong-dash__card-header">
              <h2 class="ong-dash__card-title">Ações Rápidas</h2>
            </div>
            <div class="ong-dash__actions-grid">
              <a href="#/cadastrar-animal" class="ong-dash__action-card">
                <div class="ong-dash__action-icon">📋</div>
                <div class="ong-dash__action-info">
                  <h3>Cadastrar Animal</h3>
                  <p>Adicione um novo animal para adoção</p>
                </div>
                <span class="ong-dash__action-arrow">→</span>
              </a>
              <a href="#/ong/painel" class="ong-dash__action-card">
                <div class="ong-dash__action-icon">💰</div>
                <div class="ong-dash__action-info">
                  <h3>Gerenciar Doações</h3>
                  <p>Confirme e organize doações recebidas</p>
                </div>
                <span class="ong-dash__action-arrow">→</span>
              </a>
              <a href="#/perdidos?type=LOST&report=1" class="ong-dash__action-card">
                <div class="ong-dash__action-icon">🔴</div>
                <div class="ong-dash__action-info">
                  <h3>Desaparecimento</h3>
                  <p>Publique um novo relato de perda</p>
                </div>
                <span class="ong-dash__action-arrow">→</span>
              </a>
              <a href="#/perdidos?type=FOUND&report=1" class="ong-dash__action-card">
                <div class="ong-dash__action-icon">🟢</div>
                <div class="ong-dash__action-info">
                  <h3>Animal Encontrado</h3>
                  <p>Registre um animal encontrado</p>
                </div>
                <span class="ong-dash__action-arrow">→</span>
              </a>
            </div>
          </section>
        </main>
      </section>`;
    }

    if (path === "/") {
      return `<section class="hero"><div class="container hero-grid">
        <div class="hero-copy"><h1>O encontro perfeito entre quem precisa de um lar e quem tem <span class="hero-highlight">amor para dar</span></h1>
          <p class="actions">${routeLink("/adotar", "Procurar Companheiro", "btn")} ${routeLink("/perdidos", "Perdidos & Encontrados", "btn btn--outline")}</p>
        </div><div class="hero-media"><img src="./familia.png" alt="Família com seus animais de estimação"></div>
      </div></section><section class="container page-section">
        <h2 class="home-animal-heading">O seu novo melhor amigo está aqui.</h2><div class="card-grid home-animal-grid">${allAnimals().map(animal => `<article class="paper-card"><img class="home-animal-image" src="${esc(animal.photo || "./familia.png")}" alt="Foto de ${esc(animal.name)}" loading="lazy"><div class="home-animal-card__body"><h3>${esc(animal.name)}</h3><p>${esc(animal.species)} · ${esc(animal.breed)} · ${esc(animal.city)}</p><p class="home-animal-card__organization">${esc(animal.organization)}</p><a class="btn home-animal-button" href="#/animais/${animal.id}">Ver informações</a></div></article>`).join('')}</div>
        <h2 class="lost-found-home__title">Animais Desaparecidos</h2><section class="lost-found-home"><div class="lost-found-home__heading"><div><p class="eyebrow">Perdidos e encontrados</p></div></div><div class="lost-found-home__grid"><div class="map-section"><div class="map-container" data-petify-map data-map-label="Pontos de animais desaparecidos e encontrados" data-map-points="${mapPoints(allLostReports())}"></div></div><div class="lost-found-home__side"><h3>Encontre ou registre um relato</h3><p>Consulte os pontos próximos e compartilhe informações sobre animais desaparecidos ou encontrados.</p>${allLostReports().map(report => `<article class="lost-found-home__report"><span class="lost-found-home__report-placeholder" aria-hidden="true">🐾</span><div class="lost-found-home__report-content"><strong>${esc(report.type)} · ${esc(report.name)}</strong><span>${esc(report.neighborhood)}, ${esc(report.city)}</span>${routeLink(`/perdidos/${report.id}`, "Reportar", "link-underline")}</div></article>`).join("")}<p class="lost-found-home__privacy">Localizações aproximadas. Dados de contato protegidos.</p></div></div></section><div class="lost-found-home__actions lost-found-home__actions--below">${routeLink("/perdidos?type=LOST&report=1", "Denunciar desaparecimento", "btn")} ${routeLink("/perdidos?type=FOUND&report=1", "Informar animal encontrado", "btn btn--outline")}</div>
      </section>`;
    }

    if (path === "/adotar") {
      const filtered = allAnimals().filter(animal =>
        !params.q || `${animal.name} ${animal.breed} ${animal.city}`.toLowerCase().includes(params.q.toLowerCase())
      );
      return `<section class="container page-section"><p class="eyebrow">Conheça seu novo companheiro</p>
        <h1>Animais para adoção</h1><form class="search-bar" data-file-filter role="search">
          <span class="search-bar__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg></span>
          <input name="q" type="search" value="${esc(params.q || "")}" placeholder="Pesquisar por nome, raça, cor ou cidade" aria-label="Pesquisar por nome, raça, cor ou cidade" autocomplete="off">
          <button class="btn" type="submit">Pesquisar</button>
        </form><div class="card-grid home-animal-grid">${animalCards(filtered) || "<p>Nenhum animal encontrado.</p>"}</div>
      </section>`;
    }

    if (/^\/animais\/\d+\/candidatura$/.test(path)) {
      const animal = allAnimals().find(item => item.id === Number(path.split("/")[2]));
      if (!animal) {
        return `<section class="container page-section"><h1>Animal não encontrado</h1>${routeLink("/adotar", "Voltar aos animais", "btn")}</section>`;
      }
      const states = "AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO".split(" ");
      const text = (label, name, type = "text", required = true, extra = "") =>
        `<label>${esc(label)}<input name="${esc(name)}" type="${esc(type)}"${required ? " required" : ""} ${extra}></label>`;
      const choose = (label, name, options, required = true) =>
        `<label>${esc(label)}<select name="${esc(name)}"${required ? " required" : ""}>${options.map(([value, title]) => `<option value="${esc(value)}">${esc(title)}</option>`).join("")}</select></label>`;
      const yesNo = (label, name) => choose(label, name, [["", "Selecione"], ["sim", "Sim"], ["não", "Não"]]);
      return `<section class="container page-section adoption-application">
        <p>${routeLink(`/animais/${animal.id}`, `← Voltar para ${animal.name}`)}</p>
        <div class="adoption-application__intro">
          <p class="eyebrow">Candidatura de adoção</p>
          <h1>Questionário para adotar ${esc(animal.name)}</h1>
          <p>Responda com atenção. A organização usa estas informações para avaliar a adoção e entrar em contato. Enviar a candidatura não reserva o animal.</p>
          <div class="adoption-application__animal">
            <img src="${esc(animal.photo || "./familia.png")}" alt="Foto de ${esc(animal.name)}" loading="lazy">
            <div><strong>${esc(animal.name)}</strong><span>${esc(animal.species)} · ${esc(animal.breed)} · ${esc(animal.city)}, ${esc(animal.state)}</span></div>
          </div>
        </div>
        <form class="paper-card form-grid adoption-form" data-adoption-form data-animal-id="${animal.id}" data-animal-name="${esc(animal.name)}">
          <fieldset>
            <legend>Seus dados</legend>
            ${text("Nome completo", "applicantName", "text", true, 'autocomplete="name"')}
            ${text("Idade", "applicantAge", "number", true, 'min="18" max="120" inputmode="numeric"')}
            ${text("E-mail", "applicantEmail", "email", true, 'autocomplete="email"')}
            ${text("Telefone / WhatsApp", "applicantPhone", "tel", true, 'autocomplete="tel" placeholder="(41) 99999-0000"')}
            ${text("Cidade", "applicantCity", "text", true, 'autocomplete="address-level2"')}
            ${choose("Estado", "applicantState", [["", "Selecione o estado"], ...states.map(s => [s, s])])}
          </fieldset>
          <fieldset>
            <legend>Onde você mora</legend>
            ${yesNo("Você mora sozinho(a)?", "livesAlone")}
            ${choose("Tipo de moradia", "housingType", [["", "Selecione"], ["casa", "Casa"], ["apartamento", "Apartamento"], ["outro", "Outro"]])}
            ${yesNo("Mora em condomínio?", "livesInCondo")}
            ${choose("O condomínio permite animais?", "condoAllowsPets", [["", "Selecione"], ["sim", "Sim"], ["não", "Não"], ["não se aplica", "Não se aplica"]])}
            ${yesNo("A moradia tem telas nas janelas/varandas?", "hasScreens")}
            ${yesNo("A moradia tem quintal?", "hasYard")}
          </fieldset>
          <fieldset>
            <legend>Sua casa e rotina</legend>
            ${text("Quantas pessoas moram com você?", "householdSize", "number", true, 'min="0" max="20" inputmode="numeric"')}
            ${yesNo("Há crianças na casa?", "hasChildren")}
            ${yesNo("Já tem outros animais?", "otherPets")}
            ${yesNo("Já teve animais antes?", "hadPetsBefore")}
            ${choose("Quantas horas o animal ficaria sozinho por dia?", "hoursAlone", [["", "Selecione"], ["até 4 horas", "Até 4 horas"], ["4 a 8 horas", "De 4 a 8 horas"], ["mais de 8 horas", "Mais de 8 horas"]])}
            ${text("Quem cuidará do animal?", "caretaker", "text", true)}
          </fieldset>
          <fieldset>
            <legend>Motivação</legend>
            <label class="form-grid__full">Por que você quer adotar ${esc(animal.name)}?<textarea name="motivation" rows="4" required placeholder="Conte um pouco sobre você e por que esse animal combina com sua rotina."></textarea></label>
          </fieldset>
          <label class="adoption-form__check form-grid__full"><input type="checkbox" name="agree" required> Declaro que as informações são verdadeiras e que assumo a responsabilidade pela adoção responsável.</label>
          <div class="adoption-form__actions form-grid__full">
            <button class="btn" type="submit">Enviar candidatura</button>
            ${routeLink(`/animais/${animal.id}`, "Cancelar", "btn btn--outline")}
          </div>
        </form>
      </section>`;
    }

    if (path.startsWith("/animais/")) {
      const animal = allAnimals().find(item => item.id === Number(path.split("/").pop()));
      if (!animal) {
        return `<section class="container page-section"><h1>Animal não encontrado</h1><p>Este animal pode ter sido adotado ou o link está incorreto.</p>${routeLink("/adotar", "Voltar aos animais", "btn")}</section>`;
      }
      const fact = (label, value) => value
        ? `<li class="animal-fact"><span>${esc(label)}</span><strong>${esc(value)}</strong></li>`
        : "";
      const tags = [
        ["Vacinado", animal.vaccinated],
        ["Castrado", animal.neutered],
        ["Vermifugado", animal.dewormed],
        ["Microchipado", animal.microchipped],
      ].filter(([, active]) => active).map(([label]) => `<li class="animal-tag">✓ ${esc(label)}</li>`).join("");
      return `<section class="container page-section animal-detail">
        <p>${routeLink("/adotar", "← Voltar aos animais")}</p>
        <div class="animal-detail__grid">
          <figure class="animal-detail__photo"><img src="${esc(animal.photo || "./familia.png")}" alt="Foto de ${esc(animal.name)}" loading="eager"></figure>
          <div class="animal-detail__summary">
            <p class="eyebrow">${esc(animal.species)} · ${esc(animal.breed)}</p>
            <h1>${esc(animal.name)}</h1>
            <p class="animal-detail__location">📍 ${esc(animal.city)}, ${esc(animal.state)}</p>
            <ul class="animal-facts">
              ${fact("Espécie", animal.species)}
              ${fact("Raça", animal.breed)}
              ${fact("Sexo", animal.sex)}
              ${fact("Idade", animal.age)}
              ${fact("Porte", animal.size)}
              ${fact("Cor", animal.color)}
            </ul>
            <a class="btn" href="#/animais/${animal.id}/candidatura">Quero adotar ${esc(animal.name)}</a>
            <p class="animal-detail__note">Adoção responsável: a candidatura passa por entrevista com a organização.</p>
          </div>
        </div>
        <div class="animal-detail__content">
          <section class="paper-card animal-section">
            <h2>Sobre ${esc(animal.name)}</h2>
            <p>${esc(animal.text)}</p>
            <p>${esc(animal.personality)}</p>
          </section>
          <section class="paper-card animal-section">
            <h2>Saúde</h2>
            ${tags ? `<ul class="animal-tags">${tags}</ul>` : ""}
            <p>${esc(animal.health)}</p>
          </section>
          <section class="paper-card animal-section">
            <h2>História</h2>
            <p>${esc(animal.history)}</p>
          </section>
          <section class="paper-card animal-section">
            <h2>Requisitos para adoção</h2>
            <p>${esc(animal.requirements)}</p>
          </section>
          <section class="paper-card animal-section animal-org">
            <h2>Organização responsável</h2>
            <p><strong>${esc(animal.organization)}</strong></p>
            <p>${esc(animal.organizationCity)}</p>
            <p>Telefone: ${esc(animal.organizationPhone)}<br>E-mail: ${esc(animal.organizationEmail)}</p>
          </section>
        </div>
      </section>`;
    }

    if (path === "/perdidos") {
      if (params.report === "1") {
        const user = currentUser();
        const reportType = params.type === "FOUND" ? "FOUND" : "LOST";
        const formContent = `<form class="paper-card form-grid lost-report-form" data-demo-lost-report>
              <p class="form-error form-grid__full" data-form-error role="alert" hidden></p>
              ${user ? "" : `<div class="form-grid__full lost-report-form__auth"><p>Entre na sua conta para preencher e publicar a denúncia.</p><p><a class="btn" href="#/entrar" data-report-auth>Entrar</a> <a class="btn btn--outline" href="#/cadastro" data-report-auth>Criar conta</a></p></div>`}
              <input type="hidden" name="type" value="${reportType}">
              <fieldset${user ? "" : " disabled"}><legend>Dados do animal</legend>
                ${fieldText("Nome do animal (ou 'Não identificado')", "name")}
                ${fieldSelect("Espécie", "species", [["dog", "Cão"], ["cat", "Gato"], ["other", "Outro"]])}
                ${fieldText("Raça", "breed")}
                ${fieldText("Cor e marcas", "color")}
                <div class="lost-photo-picker form-grid__full">
                  <span class="lost-photo-picker__label">Foto do animal</span>
                  <label class="lost-photo-picker__button" for="lost-animal-photo-demo">
                    <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16v12H4z"/><circle cx="9" cy="11" r="2"/><path d="m5 18 5-5 3 3 2-2 4 4"/></svg>
                    Selecionar foto da galeria
                  </label>
                  <input id="lost-animal-photo-demo" class="lost-photo-picker__input" type="file" accept="image/*" data-lost-photo>
                  <input type="hidden" name="photo" data-lost-photo-value>
                  <div class="lost-photo-picker__preview" data-lost-photo-preview aria-live="polite">
                    <span>Nenhuma foto selecionada</span>
                  </div>
                </div>
                <label class="form-grid__full">Descrição do animal<textarea name="description" minlength="10" required></textarea></label>
              </fieldset>
              <fieldset${user ? "" : " disabled"}><legend>Local e data</legend>
                ${fieldText("Cidade", "city")}
                ${fieldSelect("Estado", "state", [["", "Selecione o estado"], ...STATES.map(s => [s, s])])}
                ${fieldText("Bairro", "neighborhood")}
                ${fieldText("Rua ou ponto de referência (sem número residencial)", "street")}
                ${fieldText(reportType === "FOUND" ? "Data do encontro" : "Data do desaparecimento", "happenedAt", "date")}
              </fieldset>
              <div class="form-grid__full lost-report-form__map">
                <p class="alert" role="status">O endereço informado será exibido no mapa de desaparecidos após publicar o relato.</p>
              </div>
              <fieldset${user ? "" : " disabled"}><legend>Dados do responsável</legend>
                ${fieldText("Nome", "contactName", "text", true, `autocomplete="name" value="${esc(user?.name || "")}"`)}
                ${fieldText("Telefone / WhatsApp", "contactPhone", "tel", true, `autocomplete="tel" value="${esc(user?.phone || "")}"`)}
                ${fieldText("E-mail", "contactEmail", "email", true, `autocomplete="email" value="${esc(user?.email || "")}"`)}
              </fieldset>
              <button class="btn form-grid__full" type="submit"${user ? "" : " disabled"}>${reportType === "FOUND" ? "Publicar relato" : "Publicar denúncia"}</button>
            </form>`;
        return `<section class="container page-section"><p class="eyebrow">${reportType === "FOUND" ? "Relato de animal encontrado" : "Denúncia de desaparecimento"}</p><h1>Questionário do animal</h1><p>Preencha os dados do animal, o local e a data do ${reportType === "FOUND" ? "encontro" : "desaparecimento"} e os seus contatos.</p>${formContent}</section>`;
      }
      const published = params.published
        ? allLostReports().find(item => item.id === Number(params.published))
        : null;
      return `<section class="container page-section"><p class="eyebrow">A comunidade pode ajudar</p><h1>Perdidos e encontrados</h1>
        <p>Consulte registros de animais desaparecidos e encontrados.</p>
        ${published ? `<div class="alert" role="status"><strong>Relato publicado!</strong> Ele já aparece no mapa e na lista abaixo. ${routeLink(`/perdidos/${published.id}`, "Ver o relato", "link-underline")}</div>` : ""}
        <div class="paper-card map-section"><h2>Mapa de registros</h2><div class="map-container" data-petify-map data-map-label="Localização aproximada de registros de animais no Brasil" data-map-points="${mapPoints(allLostReports())}"></div></div>
        <div class="card-grid">${allLostReports().map(report =>
          `<article class="paper-card"><p class="eyebrow">${esc(report.type)}</p><h2>${esc(report.name)}</h2>
            <p>${esc(report.species)} · ${esc(report.color)}</p><p>${esc(report.neighborhood)}, ${esc(report.city)}</p>
            ${routeLink(`/perdidos/${report.id}`, "Reportar", "btn btn--outline")}</article>`
        ).join("")}</div><p class="actions">${routeLink("/perdidos?type=LOST&report=1", "Denunciar desaparecimento", "btn")}</p><p class="alert" role="status">Demonstração local: os relatos publicados ficam salvos neste navegador.</p></section>`;
    }

    if (path.startsWith("/perdidos/")) {
      const report = allLostReports().find(item => item.id === Number(path.split("/").pop()));
      return report
        ? `<section class="container page-section">${routeLink("/perdidos", "← Voltar à central")}
          <article class="paper-card"><p class="eyebrow">${esc(report.type)}</p><h1>${esc(report.name)}</h1>
            <p>${esc(report.species)} · ${esc(report.color)} · ${esc(report.neighborhood)}, ${esc(report.city)}</p>
            <div class="map-section"><div class="map-container" data-petify-map data-map-label="Localização aproximada do registro" data-map-points="${mapPoints([report])}"></div></div>
            <div class="report-actions" style="margin-top:1rem; display:flex; gap:1rem;">
              ${routeLink(`/perdidos`, "Voltar à lista", "btn btn--outline")}
              <button type="button" class="btn btn--outline" data-remove-report="${report.id}" style="background:var(--error,#c0392b); color:#fff; border:1px solid var(--error,#c0392b);">Remover cartaz</button>
            </div>
          </article></section>`
        : `<section class="container page-section"><h1>Registro não encontrado</h1>${routeLink("/perdidos", "Voltar à central", "btn")}</section>`;
    }

    if (path === "/ong/perfil") {
      const list = allAnimals();
      const PIX_KEY = "doacoes@patasdobairro.org";
      const sizeKey = animal => /pequeno/i.test(animal.size || "") ? "pequeno" : /grande/i.test(animal.size || "") ? "grande" : "medio";
      const petCard = animal => `<article class="paper-card" data-ngo-pet data-species="${esc(animal.species)}" data-size="${sizeKey(animal)}" data-age="${ngoAgeCategory(animal)}">
        <img class="home-animal-image" src="${esc(animal.photo || "./familia.png")}" alt="Foto de ${esc(animal.name)}" loading="lazy">
        <div class="home-animal-card__body">
          <h3>${esc(animal.name)}</h3>
          <p class="ngo-pet__meta">${esc(animal.age || "Idade não informada")} · ${esc(animal.size || "Porte não informado")} · ${esc(animal.sex || "Sexo não informado")}</p>
          <p>${esc(animal.personality || animal.text || "")}</p>
          <p class="home-animal-card__organization">${esc(animal.organization || "Instituto Patas do Bairro")}</p>
          <a class="btn home-animal-button" href="#/animais/${animal.id}">Conhecer ${esc(animal.name)}</a>
        </div>
      </article>`;
      const steps = [
        ["Escolha e candidate-se", "Encontre um animal que combine com sua rotina e envie o formulário de pré-adoção."],
        ["Entrevista e visita", "Nossa equipe conversa com você e agenda um encontro para conhecer o animal."],
        ["Termo de adoção", "Assinatura do termo de adoção responsável e orientações de cuidados."],
        ["Acompanhamento", "Contato periódico para apoiar a adaptação e garantir o bem-estar."],
        ["Final feliz", "O animal passa a fazer parte da família e nós celebramos com você."],
      ];
      const stories = [
        ["Mel", "Adotada em 2024. Hoje dorme na cama, passeia no parque e virou o xodó da casa."],
        ["Bidu", "Chegou tímido e hoje recebe todos na porta, abanando o rabo sem parar."],
        ["Frida", "Uma gatinha que conquistou a família inteira e comanda o sofá da sala."],
      ];
      const wishlist = [
        "Ração para cães adultos (15 kg)",
        "Ração para gatos castrados",
        "Medicamentos e vermífugos",
        "Jornais e papelão para forração",
        "Cobertores e toalhas usadas",
        "Produtos de limpeza e areia sanitária",
      ];
      const docs = [
        ["CNPJ", "12.345.678/0001-90"],
        ["Estatuto social", "Documento em PDF"],
        ["Ata de eleição da diretoria", "Documento em PDF"],
        ["Certidão negativa", "Documento em PDF"],
      ];
      const reports = [
        ["Novembro/2026", "R$ 18.420,00", "R$ 16.980,00", "R$ 1.440,00"],
        ["Outubro/2026", "R$ 15.870,00", "R$ 15.210,00", "R$ 660,00"],
        ["Setembro/2026", "R$ 14.300,00", "R$ 14.050,00", "R$ 250,00"],
      ];
      return `<section class="ngo-page">
        <section class="ngo-hero" id="inicio">
          <div class="container ngo-hero__grid">
            <div class="ngo-hero__copy">
              <p class="eyebrow">Instituto Patas do Bairro · proteção animal</p>
              <h1>Todo animal merece um lar seguro e uma segunda chance.</h1>
              <p class="lead">Somos uma ONG de proteção animal que resgata, cuida e encontra famílias responsáveis para cães e gatos. Adotar transforma duas vidas: a do animal e a sua.</p>
              <div class="ngo-hero__actions">
                <a class="btn" href="#/adotar">Quero adotar</a>
                <a class="btn btn--outline" href="#doacoes">Quero doar</a>
                <a class="btn btn--sage" href="#contato">Falar com a ONG</a>
              </div>
            </div>
            <div class="ngo-hero__media"><img src="./familia.png" alt="Família com animais adotados" loading="eager"></div>
          </div>
        </section>

        <div class="container">
          <div class="ngo-impact">
            ${[["1.248", "Animais resgatados"], ["892", "Adoções realizadas"], ["3.410", "Animais ajudados"], ["12", "Anos de atuação"]].map(([value, label]) => `<article class="paper-card ngo-impact__card"><strong>${value}</strong><span>${label}</span></article>`).join("")}
          </div>
          <nav class="ngo-nav" aria-label="Seções da ONG">
            <a href="#inicio">Início</a>
            <a href="#adocoes">Adoções</a>
            <a href="#doacoes">Doações</a>
            <a href="#transparencia">Transparência</a>
            <a href="#quem-somos">Quem somos</a>
            <a href="#contato">Contato</a>
          </nav>

          <section class="ngo-section" id="atalhos">
            <div class="ngo-quicklinks">
              <article class="paper-card ngo-quicklink">
                <span class="ngo-quicklink__icon" aria-hidden="true">🐶</span>
                <div><h2>Quero adotar</h2><p>Conheça os animais disponíveis e encontre seu novo companheiro.</p><a class="btn btn--outline" href="#/adotar">Ver animais</a></div>
              </article>
              <article class="paper-card ngo-quicklink">
                <span class="ngo-quicklink__icon" aria-hidden="true">💛</span>
                <div><h2>Quero doar</h2><p>Ajude com qualquer valor ou com itens da nossa lista de necessidades.</p><a class="btn" href="#doacoes">Como doar</a></div>
              </article>
            </div>
          </section>

          <section class="ngo-section" id="adocoes">
            <p class="eyebrow">Vitrine de pets</p>
            <h2>Animais disponíveis para adoção</h2>
            <p>Todos os animais estão sob cuidados da ONG e prontos para uma família responsável. Use os filtros para encontrar o perfil que combina com você.</p>
            <form class="ngo-filter" data-ngo-filter>
              <label>Espécie<select name="species"><option value="">Todas</option><option value="Cão">Cães</option><option value="Gato">Gatos</option><option value="Outro">Outros</option></select></label>
              <label>Porte<select name="size"><option value="">Todos</option><option value="pequeno">Pequeno</option><option value="medio">Médio</option><option value="grande">Grande</option></select></label>
              <label>Idade<select name="age"><option value="">Todas</option><option value="filhote">Filhote</option><option value="adulto">Adulto</option><option value="idoso">Idoso</option></select></label>
              <p class="ngo-filter__count"><strong data-ngo-count>${list.length}</strong> disponíveis</p>
            </form>
            <div class="card-grid home-animal-grid" data-ngo-grid>${list.map(petCard).join("")}</div>
            <p class="alert" role="status" data-ngo-empty hidden>Nenhum animal encontrado com esses filtros. Tente outra combinação.</p>
          </section>

          <section class="ngo-section">
            <h2>Como funciona a adoção responsável</h2>
            <p>Adotar é um compromisso de longo prazo. Nosso processo existe para garantir que o animal e a família estejam preparados.</p>
            <ol class="ngo-steps">${steps.map(([title, text]) => `<li><strong>${title}</strong><p>${text}</p></li>`).join("")}</ol>
            <article class="paper-card ngo-requirements">
              <h3>Requisitos importantes</h3>
              <ul class="ngo-checklist">
                <li>Ter 18 anos ou mais e apresentar documento com foto.</li>
                <li>Moradia segura, com telas em janelas e varandas.</li>
                <li>Concordar com a entrevista e a visita de acompanhamento.</li>
                <li>Assinar o termo de adoção responsável.</li>
                <li>Garantir alimentação, abrigo, saúde e afeto por toda a vida.</li>
              </ul>
            </article>
          </section>

          <section class="ngo-section">
            <h2>Formulário de pré-adoção</h2>
            <p>Responda às perguntas abaixo. Elas ajudam nossa equipe a entender sua rotina e a encontrar o animal mais compatível.</p>
            <form class="paper-card form-grid adoption-form" data-preadopt>
              <p class="form-error form-grid__full" data-form-error role="alert" hidden></p>
              <fieldset>
                <legend>Seus dados</legend>
                ${fieldText("Nome completo", "fullName", "text", true, 'autocomplete="name"')}
                ${fieldText("Idade", "age", "number", true, 'min="18" max="120"')}
                ${fieldText("Cidade", "city", "text", true)}
                ${fieldText("Telefone / WhatsApp", "phone", "tel", true, 'placeholder="(41) 99999-0000"')}
              </fieldset>
              <fieldset>
                <legend>Sua rotina</legend>
                ${fieldSelect("Tipo de moradia", "housing", [["", "Selecione"], ["casa", "Casa"], ["apartamento", "Apartamento"], ["outro", "Outro"]])}
                ${fieldSelect("A moradia é telada?", "screens", [["", "Selecione"], ["sim", "Sim"], ["não", "Não"], ["parcialmente", "Parcialmente"]])}
                ${fieldSelect("Tem outros animais?", "otherPets", [["", "Selecione"], ["sim", "Sim"], ["não", "Não"]])}
                ${fieldSelect("Tem crianças na casa?", "children", [["", "Selecione"], ["sim", "Sim"], ["não", "Não"]])}
                ${fieldSelect("Horas sozinho por dia", "hoursAlone", [["", "Selecione"], ["até 4 horas", "Até 4 horas"], ["4 a 8 horas", "De 4 a 8 horas"], ["mais de 8 horas", "Mais de 8 horas"]])}
              </fieldset>
              <fieldset>
                <legend>Motivação</legend>
                <label class="form-grid__full">Por que você quer adotar?<textarea name="motivation" rows="3" required placeholder="Conte sobre sua rotina e o que espera dessa adoção."></textarea></label>
              </fieldset>
              <label class="adoption-form__check form-grid__full"><input type="checkbox" name="agree" required> Estou ciente de que a adoção é um compromisso de longo prazo e passa por entrevista e acompanhamento.</label>
              <div class="adoption-form__actions form-grid__full"><button class="btn" type="submit">Enviar pré-adoção</button></div>
            </form>
          </section>

          <section class="ngo-section">
            <p class="eyebrow">Histórias felizes</p>
            <h2>Adoções que mudaram vidas</h2>
            <div class="card-grid">${stories.map(([name, text]) => `<article class="paper-card ngo-story"><span class="ngo-story__emoji" aria-hidden="true">🐾</span><h3>${name}</h3><p>${text}</p></article>`).join("")}</div>
          </section>

          <section class="ngo-section" id="doacoes">
            <p class="eyebrow">Doações</p>
            <h2>Ajude a manter o cuidado com quem precisa</h2>
            <p>Toda contribuição vira ração, vacina, castração e abrigo. Doe com segurança e acompanhe a prestação de contas.</p>
            <div class="ngo-donation">
              <article class="paper-card ngo-pix">
                <h3>Doação via PIX</h3>
                <p>Use a chave abaixo ou escaneie o QR Code no aplicativo do seu banco.</p>
                <div class="ngo-pix__key"><code>${PIX_KEY}</code><button type="button" class="btn btn--small" data-copy-pix="${PIX_KEY}">Copiar chave</button></div>
                <div class="ngo-pix__qr" data-pix-qr data-pix="${PIX_KEY}" aria-label="QR Code para doação via PIX"></div>
                <p class="ngo-pix__note">QR Code demonstrativo. Confira os dados antes de confirmar a transferência.</p>
                <h4>Dados bancários</h4>
                <ul class="ngo-bank">
                  <li><span>Banco</span><strong>Banco do Brasil (001)</strong></li>
                  <li><span>Agência</span><strong>1234-5</strong></li>
                  <li><span>Conta corrente</span><strong>98765-4</strong></li>
                  <li><span>CNPJ</span><strong>12.345.678/0001-90</strong></li>
                </ul>
              </article>
              <article class="paper-card ngo-wishlist-card">
                <h3>Lista de necessidades</h3>
                <p>Se preferir doar itens, estas são as necessidades mais urgentes do mês.</p>
                <ul class="ngo-wishlist">${wishlist.map(item => `<li><span aria-hidden="true">✓</span>${item}</li>`).join("")}</ul>
                <p class="alert" role="status">Entregas podem ser combinadas pelo WhatsApp ou no ponto de coleta.</p>
                <a class="btn btn--outline" href="#contato">Combinar entrega</a>
              </article>
            </div>
          </section>

          <section class="ngo-section" id="transparencia">
            <p class="eyebrow">Transparência</p>
            <h2>Prestação de contas e documentos</h2>
            <p>Acreditamos que confiança se constrói com clareza. Consulte nossos documentos e relatórios periódicos.</p>
            <div class="ngo-transparency">
              <article class="paper-card">
                <h3>Documentos institucionais</h3>
                <div class="ngo-docs">${docs.map(([label, detail]) => `<div class="ngo-doc"><div><strong>${label}</strong><span>${detail}</span></div><a class="link-underline" href="#transparencia" data-doc="${label}">Baixar</a></div>`).join("")}</div>
                <p class="notice" role="status" data-doc-status hidden></p>
              </article>
              <article class="paper-card">
                <h3>Relatórios de entradas e saídas</h3>
                <div class="ngo-table-wrap"><table class="ngo-table"><thead><tr><th>Período</th><th>Entradas</th><th>Saídas</th><th>Saldo</th></tr></thead><tbody>${reports.map(([period, inflow, outflow, balance]) => `<tr><td>${period}</td><td>${inflow}</td><td>${outflow}</td><td>${balance}</td></tr>`).join("")}</tbody></table></div>
                <p>Fotos de entregas e notas fiscais são publicadas mensalmente no nosso Instagram e podem ser solicitadas por e-mail.</p>
              </article>
            </div>
          </section>

          <section class="ngo-section" id="quem-somos">
            <p class="eyebrow">Quem somos</p>
            <h2>Uma história construída por muitas mãos</h2>
            <div class="ngo-about">
              <article class="paper-card ngo-about__story">
                <h3>Nossa história</h3>
                <p>O Instituto Patas do Bairro nasceu em 2014, quando um grupo de vizinhos começou a resgatar animais abandonados nas ruas de Curitiba. O que era uma rede informal de cuidado virou uma ONG com abrigo, equipe veterinária parceira e programas de castração e adoção responsável.</p>
                <p>Hoje atendemos centenas de animais por ano, sempre com o apoio de voluntários, padrinhos e famílias adotantes.</p>
              </article>
              <div class="ngo-values">
                <article class="paper-card"><h3>Missão</h3><p>Resgatar, cuidar e encontrar lares responsáveis para animais em situação de risco, promovendo o respeito e o bem-estar animal.</p></article>
                <article class="paper-card"><h3>Visão</h3><p>Um futuro em que nenhum animal sofra abandono e em que a adoção responsável seja parte da cultura da cidade.</p></article>
                <article class="paper-card"><h3>Valores</h3><p>Respeito à vida, transparência, cuidado, responsabilidade e trabalho em comunidade.</p></article>
              </div>
            </div>
          </section>

          <section class="ngo-section" id="contato">
            <p class="eyebrow">Contato</p>
            <h2>Fale com a gente</h2>
            <p>Dúvidas sobre adoção, doações ou voluntariado? Estamos por aqui.</p>
            <div class="ngo-contact">
              <article class="paper-card">
                <h3>Canais</h3>
                <ul class="ngo-contact__list">
                  <li><span>WhatsApp</span><a href="https://wa.me/5541999990001" target="_blank" rel="noopener noreferrer">(41) 99999-0001</a></li>
                  <li><span>E-mail</span><a href="mailto:contato@patasdobairro.org">contato@patasdobairro.org</a></li>
                  <li><span>Instagram</span><a href="https://instagram.com" target="_blank" rel="noopener noreferrer">@patasdobairro</a></li>
                  <li><span>Facebook</span><a href="https://facebook.com" target="_blank" rel="noopener noreferrer">/patasdobairro</a></li>
                </ul>
              </article>
              <article class="paper-card">
                <h3>Ponto de coleta</h3>
                <p>Rua das Acácias, 123 · Portão<br>Curitiba · PR · 80000-000</p>
                <p><strong>Horário:</strong> segunda a sábado, das 9h às 17h.</p>
                <p class="alert" role="status">Endereço demonstrativo. Confirme pelo WhatsApp antes de visitar.</p>
              </article>
            </div>
          </section>
        </div>
      </section>`;
    }

    if (path === "/ong/painel") {
      const user = currentUser();
      if (!user || !isOngAdmin(user)) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <p class="eyebrow">Acesso restrito</p>
            <h1>Painel da ONG</h1>
            <p>Este painel é exclusivo da conta administrativa da ONG.</p>
            <p>Faça login com a conta <strong>${ONG_ADMIN_EMAIL}</strong> para acessar.</p>
            <p>${routeLink("/entrar", "Entrar", "btn")}</p>
          </article>
        </section>`;
      }

      const donations = allDonations();
      const animals = allAnimals();
      const totalDonations = donations.reduce((sum, d) => sum + Number(d.amount || 0), 0);
      const totalPets = animals.length;
      const totalReports = allLostReports().length;
      const pendingDonations = donations.filter(d => d.status === "pendente").length;

      const donationCard = d => `<article class="paper-card ong-donation-row">
        <div class="ong-donation__info">
          <strong>${esc(d.donorName || "Doador anônimo")}</strong>
          <span class="ong-donation__amount">R$ ${Number(d.amount || 0).toFixed(2).replace(".", ",")}</span>
          <span class="ong-donation__type">${esc(d.type || "monetaria")}</span>
          <span class="ong-donation__status ong-donation__status--${d.status || "pendente"}">${esc(d.status || "pendente")}</span>
        </div>
        <div class="ong-donation__meta">
          <small>${esc(d.message || "")}</small>
          <br><small>${esc(d.createdAt || "")}</small>
        </div>
        <div class="ong-donation__actions">
          <select class="ong-donation__status-select" data-donation-status="${d.id}">
            <option value="pendente" ${(d.status || "pendente") === "pendente" ? "selected" : ""}>Pendente</option>
            <option value="confirmada" ${(d.status || "pendente") === "confirmada" ? "selected" : ""}>Confirmada</option>
            <option value="cancelada" ${(d.status || "pendente") === "cancelada" ? "selected" : ""}>Cancelada</option>
          </select>
          <button type="button" class="btn btn--outline" data-remove-donation="${d.id}" style="background:var(--error,#c0392b);color:#fff;border:1px solid var(--error,#c0392b);">Excluir</button>
        </div>
      </article>`;

      return `<section class="ong-panel">
        <header class="ong-panel__header">
          <div class="container ong-panel__header-inner">
            <a href="#/ong" class="btn btn--outline btn--small">← Voltar ao site da ONG</a>
            <span class="ong-panel__user">Olá, ${esc(user.name)} (${esc(user.email)})</span>
            <button type="button" class="btn btn--outline btn--small" data-logout>Sair</button>
          </div>
        </header>

        <div class="container ong-panel__body">
          <nav class="ong-panel__nav">
            <a href="#painel-dashboard" class="ong-panel__nav-link ong-panel__nav-link--active">Dashboard</a>
            <a href="#painel-doacoes" class="ong-panel__nav-link">Doações</a>
            <a href="#painel-animais" class="ong-panel__nav-link">Animais</a>
            <a href="#painel-necessidades" class="ong-panel__nav-link">Necessidades</a>
          </nav>

          <section id="painel-dashboard" class="ong-panel__section ong-panel__section--active">
            <h2>Dashboard</h2>
            <div class="ong-panel__stats">
              <article class="paper-card ong-stat-card"><strong>R$ ${totalDonations.toFixed(2).replace(".", ",")}</strong><span>Doações recebidas</span></article>
              <article class="paper-card ong-stat-card"><strong>${totalPets}</strong><span>Animais cadastrados</span></article>
              <article class="paper-card ong-stat-card"><strong>${totalReports}</strong><span>Relatos de desaparecimento</span></article>
              <article class="paper-card ong-stat-card"><strong>${pendingDonations}</strong><span>Doações pendentes</span></article>
            </div>
            <p class="eyebrow">Últimas doações</h2>
            <div class="ong-panel__donation-list">${donations.slice().reverse().slice(0, 5).map(donationCard).join("") || "<p>Nenhuma doação registrada ainda.</p>"}</div>
          </section>

          <section id="painel-doacoes" class="ong-panel__section" hidden>
            <h2>Gerenciar Doações</h2>
            <form class="paper-card form-grid ong-donation-form" data-ong-donation-form>
              <p class="form-error form-grid__full" data-form-error role="alert" hidden></p>
              <fieldset>
                <legend>Nova doação</legend>
                ${fieldText("Nome do doador", "donorName", "text", false)}
                ${fieldSelect("Tipo", "type", [["monetaria", "Dinheiro"], ["racao", "Ração"], ["medicamento", "Medicamento"], ["outro", "Outro"]])}
                ${fieldText("Valor (R$)", "amount", "number", false, 'placeholder="0,00"')}
                ${fieldText("Mensagem / Observação", "message", "text", false)}
                ${fieldSelect("Status", "status", [["pendente", "Pendente"], ["confirmada", "Confirmada"], ["cancelada", "Cancelada"]])}
              </fieldset>
              <div class="adoption-form__actions form-grid__full"><button class="btn" type="submit">Registrar doação</button></div>
            </form>
            <div class="ong-panel__donation-list">${donations.slice().reverse().map(donationCard).join("") || "<p>Nenhuma doação registrada.</p>"}</div>
          </section>

          <section id="painel-animais" class="ong-panel__section" hidden>
            <h2>Animais para Adoção</h2>
            <div class="card-grid home-animal-grid">${animals.map(animal => `<article class="paper-card"><img class="home-animal-image" src="${esc(animal.photo || "./familia.png")}" alt="${esc(animal.name)}"><div class="home-animal-card__body"><h3>${esc(animal.name)}</h3><p>${esc(animal.species)} · ${esc(animal.breed || "")} · ${esc(animal.color || "")}</p><p>${esc(animal.city || "")} · ${esc(animal.state || "")}</p><p class="alert" role="status">${esc(animal.status || "disponível")}</p></div></article>`).join("") || "<p>Nenhum animal cadastrado.</p>"}</div>
          </section>

          <section id="painel-necessidades" class="ong-panel__section" hidden>
            <h2>Lista de Necessidades</h2>
            <p>Edite os itens que a ONG mais precisa no momento.</p>
            <form class="paper-card form-grid ong-wishlist-form" data-ong-wishlist-form>
              ${wishlist.map((item, i) => `<label><input type="checkbox" name="wishlist-${i}" checked> ${esc(item)}</label><br>`).join("")}
              <label class="form-grid__full">Adicionar novo item<input type="text" name="newWishlistItem" placeholder="Novo item..."></label>
              <div class="adoption-form__actions form-grid__full"><button class="btn" type="submit">Salvar lista</button></div>
            </form>
          </section>
        </div>
      </section>`;
    }

    if (path === "/entrar") {
      const user = currentUser();
      if (user) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <p class="eyebrow">Sessão ativa</p>
            <h1>Olá, ${esc(user.name.split(" ")[0])}!</h1>
            <p>Você está conectado como <strong>${esc(user.name)}</strong> (${esc(user.email)}).</p>
            <p>${canManageAnimals(user) ? routeLink("/cadastrar-animal", "Cadastrar um animal", "btn") : ""} <button type="button" class="btn btn--outline" data-logout>Sair</button></p>
          </article>
        </section>`;
      }
      return `<section class="container page-section auth-page">
        <article class="paper-card auth-card">
          <p class="eyebrow">Acesso à conta</p>
          <h1>Entrar</h1>
          <p>Entre para acompanhar as adoções. O cadastro de animais é exclusivo para membros autorizados de ONGs.</p>
          <form class="form-stack auth-form" data-login>
            <p class="form-error" data-form-error role="alert" hidden></p>
            ${fieldText("E-mail", "email", "email", true, 'autocomplete="email"')}
            ${fieldText("Senha", "password", "password", true, 'autocomplete="current-password"')}
            <button class="btn" type="submit">Entrar</button>
          </form>
          <p class="auth-switch">Ainda não tem conta? ${routeLink("/cadastro", "Criar conta")}</p>
        </article>
      </section>`;
    }

    if (path === "/cadastro") {
      const user = currentUser();
      if (user) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <h1>Você já está conectado</h1>
            <p>Conta ativa: <strong>${esc(user.name)}</strong> (${esc(user.email)}).</p>
            <p>${canManageAnimals(user) ? routeLink("/cadastrar-animal", "Cadastrar um animal", "btn") : ""} <button type="button" class="btn btn--outline" data-logout>Sair</button></p>
          </article>
        </section>`;
      }
      const today = new Date().toISOString().slice(0, 10);
      return `<section class="container page-section auth-page">
        <article class="paper-card auth-card auth-card--signup">
          <p class="eyebrow">Comece por aqui</p>
          <h1>Criar conta</h1>
          <p class="auth-card__intro">Crie sua conta para acompanhar as atividades de adoção.</p>
          <form class="form-grid auth-form auth-form--signup" data-signup>
            <p class="form-error form-grid__full" data-form-error role="alert" hidden></p>
            <fieldset class="auth-form__group">
              <legend>Seus dados</legend>
              ${fieldText("Nome completo", "name", "text", true, 'autocomplete="name"')}
              ${fieldText("E-mail", "email", "email", true, 'autocomplete="email"')}
              ${fieldText("Telefone / WhatsApp", "phone", "tel", true, 'autocomplete="tel" placeholder="(41) 99999-0000"')}
              ${fieldText("Data de nascimento", "birthDate", "date", true, `max="${today}" autocomplete="bday"`)}
            </fieldset>
            <fieldset class="auth-form__group">
              <legend>Segurança da conta</legend>
              ${fieldText("Senha", "password", "password", true, 'autocomplete="new-password" minlength="6"')}
              ${fieldText("Confirmar senha", "confirm", "password", true, 'autocomplete="new-password" minlength="6"')}
            </fieldset>
            <div class="form-grid__full auth-form__submit"><button class="btn" type="submit">Criar conta</button></div>
          </form>
          <p class="auth-switch">Já tem conta? ${routeLink("/entrar", "Entrar")}</p>
        </article>
      </section>`;
    }

    if (path === "/cadastrar-animal") {
      const user = currentUser();
      if (!user) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <p class="eyebrow">Cadastrar animal</p>
            <h1>Entre para cadastrar um animal</h1>
            <p>O cadastro de animais é exclusivo para membros autorizados de uma ONG. Entre com sua conta vinculada à organização.</p>
            <p>${routeLink("/entrar", "Entrar", "btn")} ${routeLink("/cadastro", "Criar conta", "btn btn--outline")}</p>
          </article>
        </section>`;
      }
      if (!canManageAnimals(user)) {
        return `<section class="container page-section auth-page">
          <article class="paper-card auth-card">
            <p class="eyebrow">Cadastro de animais</p>
            <h1>Acesso exclusivo para ONGs</h1>
            <p>Somente membros vinculados a uma ONG com papel de responsável, administrador ou coordenador podem cadastrar animais.</p>
            <p>${routeLink("/", "Voltar ao início", "btn")}</p>
          </article>
        </section>`;
      }
      return `<section class="container page-section">
        <p>${routeLink("/adotar", "← Voltar ao catálogo")}</p>
        <div class="adoption-application__intro">
          <p class="eyebrow">Novo animal</p>
          <h1>Cadastrar animal para adoção</h1>
          <p>Preencha as informações do animal. Ele aparecerá no catálogo de adoção e na página inicial.</p>
          <p class="auth-user">ONG: <strong>${esc(organizationName(user))}</strong> · responsável: ${esc(user.name)} · ${esc(user.email)}</p>
        </div>
        <form class="paper-card form-grid adoption-form" data-animal-form>
          <p class="form-error form-grid__full" data-form-error role="alert" hidden></p>
          <fieldset>
            <legend>Sobre o animal</legend>
            ${fieldText("Nome do animal", "name", "text", true, 'autocomplete="off"')}
            ${fieldSelect("Espécie", "species", [["Cão", "Cão"], ["Gato", "Gato"], ["Outro", "Outro"]])}
            ${fieldText("Raça", "breed", "text", true, 'autocomplete="off"')}
            ${fieldText("Cor", "color", "text", true, 'autocomplete="off"')}
            ${fieldSelect("Sexo", "sex", [["", "Selecione"], ["Macho", "Macho"], ["Fêmea", "Fêmea"]])}
            ${fieldText("Idade", "age", "text", true, 'placeholder="Ex.: 2 anos" autocomplete="off"')}
            ${fieldSelect("Porte", "size", [["", "Selecione"], ["Pequeno", "Pequeno"], ["Médio", "Médio"], ["Grande", "Grande"]])}
          </fieldset>
          <fieldset>
            <legend>Localização</legend>
            ${fieldText("Cidade", "city", "text", true, 'autocomplete="address-level2"')}
            ${fieldSelect("Estado", "state", [["", "Selecione o estado"], ...STATES.map(s => [s, s])])}
            <input type="hidden" name="lat" value="">
            <input type="hidden" name="lng" value="">
            <div class="map-container map-container--picker" data-petify-map data-map-picker
              data-map-label="Selecione no mapa a localização do animal"
              data-map-points="[]"></div>
            <p class="form-grid__full" style="margin:.25rem 0 0 0;color:var(--muted);font-size:.88rem;">Clique no mapa ou pesquise a rua/bairro para preencher a localização exata do animal.</p>
          </fieldset>
          <fieldset>
            <legend>Detalhes</legend>
            <label class="form-grid__full">Sobre o animal<textarea name="description" rows="3" required placeholder="Temperamento, história, rotina..."></textarea></label>
            <label class="form-grid__full">Requisitos para adoção<textarea name="requirements" rows="3" required placeholder="Ex.: moradia telada, passeios diários..."></textarea></label>
            ${fieldText("Link da foto (opcional)", "photo", "url", false, 'placeholder="https://..."')}
          </fieldset>
          <fieldset>
            <legend>Saúde</legend>
            <label class="adoption-form__check"><input type="checkbox" name="vaccinated"> Vacinado</label>
            <label class="adoption-form__check"><input type="checkbox" name="neutered"> Castrado</label>
            <label class="adoption-form__check"><input type="checkbox" name="dewormed"> Vermifugado</label>
            <label class="adoption-form__check"><input type="checkbox" name="microchipped"> Microchipado</label>
          </fieldset>
          <div class="adoption-form__actions form-grid__full">
            <button class="btn" type="submit">Cadastrar animal</button>
            ${routeLink("/adotar", "Cancelar", "btn btn--outline")}
          </div>
        </form>
      </section>`;
    }

    return `<section class="container page-section"><h1>Página não encontrada</h1>${routeLink("/", "Voltar ao início", "btn")}</section>`;
  }

  function render() {
    const hash = location.hash.slice(1) || "/";
    const [path, query = ""] = hash.split("?");
    const params = Object.fromEntries(new URLSearchParams(query));
    const titles = { "/entrar": "Entrar", "/cadastro": "Criar conta", "/cadastrar-animal": "Cadastrar animal" };
    const title = path === "/" ? "Início" : titles[path] || path.slice(1);
    const user = currentUser();
    const links = navItems
      .filter(([href]) => href !== "/cadastrar-animal" || canManageAnimals(user))
      .map(([href, label]) => routeLink(href, label, "site-nav__link", path))
      .join("");
    const headerActions = user
      ? `<span class="site-user">Olá, ${esc(user.name.split(" ")[0])}</span><button type="button" class="btn btn--outline btn--small" data-logout>Sair</button>`
      : `${routeLink("/entrar", "Entrar", "btn btn--outline btn--small", path)}${routeLink("/cadastro", "Criar conta", "btn btn--small", path)}`;
    const authNav = user
      ? `<button type="button" class="btn btn--outline btn--small" data-logout>Sair</button>`
      : `${routeLink("/entrar", "Entrar", "site-nav__link", path)}${routeLink("/cadastro", "Criar conta", "site-nav__link", path)}`;
    root.innerHTML = `<div class="site-shell">
      <header class="site-header"><div class="site-container site-header__inner">
        <a href="#/" class="site-brand" aria-label="Petify — página inicial"><img src="./petify-logo.webp" alt="Petify" width="142" height="48"></a>
        <nav class="site-nav site-nav--desktop" aria-label="Navegação principal">${links}</nav>
        <div class="site-header__actions site-header__actions--desktop">${headerActions}</div>
        <button type="button" class="site-menu-toggle" data-file-menu aria-expanded="false" aria-label="Abrir menu">☰</button>
      </div><nav id="petify-mobile-nav" class="site-nav-mobile" aria-label="Navegação móvel" hidden>${links}${authNav}</nav>
      </header><main class="site-content">${pageContent(path, params)}</main>
      <footer class="site-footer"><div class="site-container site-footer__inner">
        <div><a href="#/" aria-label="Petify — página inicial"><img src="./petify-logo.webp" alt="Petify" width="130" height="44"></a>
        <p>Ferramentas para aproximar animais e famílias, com adoção responsável.</p></div>
        <nav aria-label="Links do rodapé">${routeLink("/adotar", "Adotar")}${routeLink("/perdidos", "Perdidos & encontrados")}</nav>
      </div><div class="site-container site-footer__bottom"><small>Petify · demonstração local</small></div></footer>
    </div>`;
    document.title = `${title} · Petify`;
    window.PetifyMaps?.mountAll?.();
    renderPixQr();
    if (params.published) window.scrollTo({ top: 0, behavior: "smooth" });
  }

  document.addEventListener("click", event => {
    const reportAuthLink = event.target.closest("[data-report-auth]");
    if (reportAuthLink) writeStore(STORE_POST_LOGIN_DESTINATION, location.hash.slice(1) || "/perdidos?type=LOST&report=1");
    if (event.target.closest("[data-logout]")) {
      setCurrentUser(null);
      render();
      return;
    }
    const copyButton = event.target.closest("[data-copy-pix]");
    if (copyButton) {
      const value = copyButton.dataset.copyPix;
      const done = () => {
        copyButton.textContent = "Copiado!";
        setTimeout(() => { copyButton.textContent = "Copiar chave"; }, 2000);
      };
      if (navigator.clipboard?.writeText) navigator.clipboard.writeText(value).then(done).catch(() => fallbackCopy(value, done));
      else fallbackCopy(value, done);
      return;
    }
    const docLink = event.target.closest("[data-doc]");
    if (docLink) {
      event.preventDefault();
      const status = document.querySelector("[data-doc-status]");
      if (status) {
        status.hidden = false;
        status.textContent = `Documento demonstrativo: ${docLink.dataset.doc}. Em produção, este link baixaria o PDF.`;
      }
      return;
    }
    const toggle = event.target.closest("[data-file-menu]");
    if (toggle) {
      const menu = document.getElementById("petify-mobile-nav");
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      if (menu) menu.hidden = expanded;
    }
    const removeBtn = event.target.closest("[data-remove-report]");
    if (removeBtn) {
      event.preventDefault();
      const id = Number(removeBtn.dataset.removeReport);
      if (confirm("Tem certeza que deseja remover este cartaz do mapa?")) {
        const saved = readStore(STORE_REPORTS, []);
        const filtered = saved.filter(item => item.id !== id);
        writeStore(STORE_REPORTS, filtered);
        render();
      }
      return;
    }
    const removeDonationBtn = event.target.closest("[data-remove-donation]");
    if (removeDonationBtn) {
      event.preventDefault();
      const id = Number(removeDonationBtn.dataset.removeDonation);
      if (confirm("Tem certeza que deseja excluir esta doação?")) {
        removeDonation(id);
        render();
      }
      return;
    }
    const statusSelect = event.target.closest("[data-donation-status]");
    if (statusSelect) {
      const id = Number(statusSelect.dataset.donationStatus);
      const newStatus = statusSelect.value;
      const donations = readStore(STORE_DONATIONS, []);
      const donation = donations.find(d => d.id === id);
      if (donation) {
        donation.status = newStatus;
        writeStore(STORE_DONATIONS, donations);
        render();
      }
      return;
    }
  });
  document.addEventListener("change", event => {
    const photoInput = event.target.closest("[data-lost-photo]");
    if (photoInput) {
      const picker = photoInput.closest(".lost-photo-picker");
      const preview = picker?.querySelector("[data-lost-photo-preview]");
      const hidden = picker?.querySelector("[data-lost-photo-value]");
      const file = photoInput.files?.[0];
      if (!file) return;
      if (!file.type.startsWith("image/")) {
        photoInput.value = "";
        if (hidden) hidden.value = "";
        if (preview) preview.innerHTML = "<span>Selecione um arquivo de imagem.</span>";
        return;
      }
      if (file.size > 4 * 1024 * 1024) {
        photoInput.value = "";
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
      return;
    }
    const filter = event.target.closest("[data-ngo-filter]");
    if (filter) applyNgoFilter(filter);
  });
  document.addEventListener("submit", async event => {
    const loginForm = event.target.closest("[data-login]");
    if (loginForm) {
      event.preventDefault();
      formError(loginForm, "");
      const data = new FormData(loginForm);
      const email = String(data.get("email") || "").trim().toLowerCase();
      const password = String(data.get("password") || "");
      const account = readStore(STORE_ACCOUNTS, []).find(item => item.email.toLowerCase() === email);
      if (!account) {
        formError(loginForm, loginForm.hasAttribute("data-organization-login")
          ? "Não encontramos uma conta com esse e-mail. Confira os dados ou fale com o administrador da ONG."
          : "Não encontramos uma conta com esse e-mail. Crie uma conta.");
        return;
      }
      if (account.password !== password) { formError(loginForm, "Senha incorreta. Tente novamente."); return; }
      const { password: _loginPassword, ...user } = account;
      if (loginForm.hasAttribute("data-organization-login") && !canManageAnimals(user)) {
        formError(loginForm, "Esta conta não está vinculada a uma ONG autorizada.");
        return;
      }
      setCurrentUser(user);
      location.hash = loginForm.hasAttribute("data-organization-login")
        ? "/"
        : postLoginDestination("/");
      return;
    }

    const signupForm = event.target.closest("[data-signup]");
    if (signupForm) {
      event.preventDefault();
      formError(signupForm, "");
      const data = new FormData(signupForm);
      const name = String(data.get("name") || "").trim();
      const email = String(data.get("email") || "").trim().toLowerCase();
      const phone = String(data.get("phone") || "").trim();
      const birthDate = String(data.get("birthDate") || "");
      const password = String(data.get("password") || "");
      const confirm = String(data.get("confirm") || "");
      if (name.length < 3) { formError(signupForm, "Informe seu nome completo."); return; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { formError(signupForm, "Informe um e-mail válido."); return; }
      if (phone.replace(/\D/g, "").length < 10) { formError(signupForm, "Informe um telefone válido com DDD."); return; }
      const age = ageFromBirth(birthDate);
      if (age == null || age < 0) { formError(signupForm, "Informe uma data de nascimento válida."); return; }
      if (age < 18) { formError(signupForm, "É preciso ter 18 anos ou mais para cadastrar animais."); return; }
      if (password.length < 6) { formError(signupForm, "A senha deve ter pelo menos 6 caracteres."); return; }
      if (password !== confirm) { formError(signupForm, "As senhas não coincidem."); return; }
      const accounts = readStore(STORE_ACCOUNTS, []);
      if (accounts.some(item => item.email.toLowerCase() === email)) { formError(signupForm, "Já existe uma conta com esse e-mail. Entre na sua conta."); return; }
      const account = { name, email, phone, birthDate, password };
      accounts.push(account);
      writeStore(STORE_ACCOUNTS, accounts);
      const { password: _signupPassword, ...user } = account;
      setCurrentUser(user);
      location.hash = postLoginDestination("/");
      return;
    }

    const reportForm = event.target.closest("[data-demo-lost-report]");
    if (reportForm) {
      event.preventDefault();
      formError(reportForm, "");
      const user = currentUser();
      if (!user) {
        formError(reportForm, "Entre na sua conta para publicar o relato.");
        return;
      }
      const data = new FormData(reportForm);
      const get = name => String(data.get(name) || "").trim();
      const kind = get("type") === "FOUND" ? "FOUND" : "LOST";

      if (!get("name") || !get("breed") || !get("color") || !get("description") || !get("city") || !get("state") || !get("neighborhood")) {
        formError(reportForm, "Preencha os dados do animal, a cidade, o estado, o bairro e a descrição.");
        return;
      }

      const coords = await geocodeReportAddress(get("city"), get("state"), get("neighborhood"), get("street"));

      const report = {
        id: Date.now(),
        type: kind === "FOUND" ? "Encontrado" : "Desaparecida",
        kind,
        name: get("name"),
        species: { dog: "Cão", cat: "Gato", other: "Outro" }[get("species")] || get("species"),
        breed: get("breed"),
        color: get("color"),
        description: get("description"),
        photo: get("photo") || "./familia.png",
        city: get("city"),
        state: get("state"),
        neighborhood: get("neighborhood"),
        street: get("street"),
        address: coords ? coords.address : null,
        happenedAt: get("happenedAt"),
        contactName: get("contactName"),
        contactPhone: get("contactPhone"),
        contactEmail: get("contactEmail"),
        lat: coords ? coords.lat : null,
        lng: coords ? coords.lng : null,
        createdAt: new Date().toISOString(),
      };

      const saved = readStore(STORE_REPORTS, []);
      saved.push(report);
      writeStore(STORE_REPORTS, saved);
      location.hash = `/perdidos?published=${report.id}`;
      return;
    }

    const animalForm = event.target.closest("[data-animal-form]");
    if (animalForm) {
      event.preventDefault();
      formError(animalForm, "");
      const user = currentUser();
      if (!user) { location.hash = "/entrar"; return; }
      if (!canManageAnimals(user)) {
        formError(animalForm, "Somente membros autorizados de uma ONG podem cadastrar animais.");
        return;
      }
      const data = new FormData(animalForm);
      const get = name => String(data.get(name) || "").trim();
      const city = get("city");
      const state = get("state");
      const lat = Number(get("lat")) || null;
      const lng = Number(get("lng")) || null;
      const animal = {
        id: Date.now(),
        name: get("name"),
        species: get("species"),
        breed: get("breed"),
        color: get("color"),
        sex: get("sex"),
        age: get("age"),
        size: get("size"),
        city,
        state,
        lat,
        lng,
        text: get("description"),
        personality: get("description"),
        history: `Cadastrado por ${user.name}.`,
        health: [
          data.get("vaccinated") && "Vacinado",
          data.get("neutered") && "Castrado",
          data.get("dewormed") && "Vermifugado",
          data.get("microchipped") && "Microchipado",
        ].filter(Boolean).join(", ") || "Sem informações de saúde.",
        vaccinated: !!data.get("vaccinated"),
        neutered: !!data.get("neutered"),
        dewormed: !!data.get("dewormed"),
        microchipped: !!data.get("microchipped"),
        requirements: get("requirements"),
        organization: organizationName(user),
        organizationCity: `${city} · ${state}`,
        organizationPhone: user.phone,
        organizationEmail: user.email,
        photo: get("photo") || "./familia.png",
      };
      if (!animal.name || !animal.breed || !animal.color || !animal.city || !animal.state) {
        formError(animalForm, "Preencha todos os campos obrigatórios.");
        return;
      }
      const saved = readStore(STORE_ANIMALS, []);
      saved.push(animal);
      writeStore(STORE_ANIMALS, saved);
      location.hash = `/animais/${animal.id}`;
      return;
    }

    const preadopt = event.target.closest("[data-preadopt]");
    if (preadopt) {
      event.preventDefault();
      formError(preadopt, "");
      const data = new FormData(preadopt);
      const name = String(data.get("fullName") || "").trim() || "tutor(a)";
      const success = document.createElement("article");
      success.className = "paper-card adoption-success";
      success.setAttribute("role", "status");
      success.innerHTML = `<h2>Pré-adoção enviada! 🎉</h2><p>Obrigado, <strong>${esc(name)}</strong>. Recebemos suas respostas.</p><p>Nossa equipe vai analisar as informações e entrar em contato pelo telefone informado para agendar a entrevista.</p><p class="alert" role="status">Demonstração local: nenhum dado foi enviado de verdade.</p><p class="adoption-success__actions"><a class="btn" href="#/adotar">Ver animais</a></p>`;
      preadopt.replaceWith(success);
      success.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    const application = event.target.closest("[data-adoption-form]");
    if (application) {
      event.preventDefault();
      const name = application.querySelector('[name="applicantName"]').value.trim() || "tutor(a)";
      const animalName = application.dataset.animalName || "o animal";
      const animalId = application.dataset.animalId;
      const protocol = `PTF-${String(Date.now()).slice(-6)}`;
      const wrapper = application.closest(".adoption-application") || application;
      const success = document.createElement("section");
      success.className = "paper-card adoption-success";
      success.setAttribute("role", "status");
      success.innerHTML = `<h1>Candidatura enviada! 🎉</h1>
        <p>Obrigado, <strong>${esc(name)}</strong>. Sua candidatura para adotar <strong>${esc(animalName)}</strong> foi registrada.</p>
        <p>Guarde o número do protocolo:</p>
        <p class="adoption-success__protocol">${protocol}</p>
        <p>A organização vai analisar suas respostas e entrar em contato pelo telefone ou e-mail informado. Enviar a candidatura não reserva o animal.</p>
        <p class="alert" role="status">Demonstração local: nenhum dado foi enviado de verdade.</p>
        <p class="adoption-success__actions">${routeLink("/adotar", "Voltar ao catálogo", "btn")} ${routeLink(`/animais/${animalId}`, "Ver o animal", "btn btn--outline")}</p>`;
      wrapper.innerHTML = "";
      wrapper.append(success);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const form = event.target.closest("[data-file-filter]");
    if (!form) return;
    event.preventDefault();
    const params = new URLSearchParams(new FormData(form));
    const query = params.toString();
    location.hash = `/adotar${query ? `?${query}` : ""}`;

    const ongDonationForm = event.target.closest("[data-ong-donation-form]");
    if (ongDonationForm) {
      event.preventDefault();
      const data = new FormData(ongDonationForm);
      const donation = {
        id: Date.now(),
        donorName: String(data.get("donorName") || "").trim() || "Doador anônimo",
        type: String(data.get("type") || "monetaria"),
        amount: Number(String(data.get("amount") || "").replace(",", ".")) || 0,
        message: String(data.get("message") || "").trim(),
        status: String(data.get("status") || "pendente"),
        createdAt: new Date().toISOString(),
      };
      addDonation(donation);
      ongDonationForm.reset();
      render();
      return;
    }

    const ongWishlistForm = event.target.closest("[data-ong-wishlist-form]");
    if (ongWishlistForm) {
      event.preventDefault();
      const data = new FormData(ongWishlistForm);
      const newItem = String(data.get("newWishlistItem") || "").trim();
      if (newItem) wishlist.push(newItem);
      render();
      return;
    }
  });
  window.addEventListener("hashchange", render);
  render();
})();

