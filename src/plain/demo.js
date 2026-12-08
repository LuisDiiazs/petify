const animals = [
  {
    id: 1, name: "Luna", species: "dog", breed: "Vira-lata", sex: "female",
    size: "medium", ageGroup: "young", ageYears: "2", color: "Caramelo",
    city: "Curitiba", state: "PR", status: "AVAILABLE", openRequests: 2,
    photos: [], personality: "Carinhosa, tranquila e brincalhona.",
    description: "Luna gosta de passeios e procura uma família para chamar de sua.",
    organization: { name: "Instituto Patas do Bairro", city: "Curitiba" },
    createdAt: "2026-01-12T12:00:00.000Z", adoptedAt: null,
  },
  {
    id: 2, name: "Mingau", species: "cat", breed: "SRD", sex: "male",
    size: "small", ageGroup: "adult", ageYears: "4", color: "Branco e cinza",
    city: "Curitiba", state: "PR", status: "AVAILABLE", openRequests: 1,
    photos: [], personality: "Curioso e companheiro.",
    description: "Mingau é um gato tranquilo que adora uma janela ensolarada.",
    organization: { name: "Instituto Patas do Bairro", city: "Curitiba" },
    createdAt: "2026-02-08T12:00:00.000Z", adoptedAt: null,
  },
  {
    id: 3, name: "Bento", species: "dog", breed: "Beagle", sex: "male",
    size: "medium", ageGroup: "senior", ageYears: "8", color: "Tricolor",
    city: "São José dos Pinhais", state: "PR", status: "AVAILABLE", openRequests: 0,
    photos: [], personality: "Dócil, paciente e muito sociável.",
    description: "Bento está pronto para encontrar um lar acolhedor.",
    organization: { name: "Instituto Patas do Bairro", city: "Curitiba" },
    createdAt: "2026-03-04T12:00:00.000Z", adoptedAt: null,
  },
];

const campaigns = [
  {
    id: 21, title: "Vacinas para novos resgatados", category: "Medicamentos e tratamentos",
    description: "Ajude a manter a vacinação dos animais resgatados em dia.",
    objective: "Vacinar cães e gatos resgatados.", goalCents: 500000,
    raisedCents: 185000, donationsCount: 12, status: "ACTIVE",
    organizationName: "Instituto Patas do Bairro", organizationCity: "Curitiba",
    organizationState: "PR", organizationPhone: "",
  },
  {
    id: 22, title: "Reforma do espaço de acolhimento", category: "Abrigo e infraestrutura",
    description: "Melhorias para receber os animais com mais conforto.",
    objective: "Reformar o espaço de acolhimento.", goalCents: 800000,
    raisedCents: 320000, donationsCount: 19, status: "ACTIVE",
    organizationName: "Instituto Patas do Bairro", organizationCity: "Curitiba",
    organizationState: "PR", organizationPhone: "",
  },
];

const lostReports = [
  {
    id: 501, type: "LOST", name: "Nina", species: "dog", breed: "Vira-lata",
    color: "Preta com peito branco", neighborhood: "Centro", city: "Curitiba",
    state: "PR", lat: -25.4284, lng: -49.2733, happenedAt: "2026-05-10T12:00:00.000Z",
    photos: [], features: "Usa coleira vermelha. É dócil, mas pode estar assustada.",
    contactFirstName: "Marina",
  },
  {
    id: 502, type: "FOUND", name: "", species: "dog", breed: "Vira-lata",
    color: "Preta com peito branco", neighborhood: "Alto da Glória", city: "Curitiba",
    state: "PR", lat: -25.4174, lng: -49.2636, happenedAt: "2026-05-11T12:00:00.000Z",
    photos: [], features: "Encontrada perto de uma praça, sem identificação.",
    contactFirstName: "Rafael",
  },
];

const requests = [
  {
    id: 301, animalId: 1, animalName: "Luna", applicantName: "Ana Souza",
    applicantEmail: "ana@example.invalid", applicantPhone: "(41) 90000-0000",
    status: "IN_REVIEW", createdAt: "2026-04-03T12:00:00.000Z",
    motivation: "Quero oferecer um lar seguro e carinhoso para a Luna.",
    housing: { tipo: "casa" },
    history: [{ event: "SUBMITTED", createdAt: "2026-04-03T12:00:00.000Z" }],
    animal: animals[0],
  },
];

const reportSummary = {
  period: { from: "2026-01-01T00:00:00.000Z", to: "2026-06-30T00:00:00.000Z" },
  totals: {
    animals: 8, available: 3, pending: 2, adopted: 3, adoptionsInPeriod: 2,
    avgDaysToAdoption: 24, approvalRate: 60, requests: 5,
  },
  speciesCount: { dog: 5, cat: 2, other: 1 },
  requestsByStatus: { SUBMITTED: 2, IN_REVIEW: 1, INTERVIEW: 1, APPROVED: 1 },
  months: [
    { label: "Jan", adoptions: 1 }, { label: "Fev", adoptions: 0 },
    { label: "Mar", adoptions: 1 }, { label: "Abr", adoptions: 0 },
    { label: "Mai", adoptions: 0 }, { label: "Jun", adoptions: 0 },
  ],
  animalDetail: animals.map(animal => ({ ...animal, adoptedAt: null })),
};

const organization = { id: 7, name: "Instituto Patas do Bairro", city: "Curitiba", state: "PR" };
const demoUser = { id: 1, name: "Conta de demonstração", email: "demo@petify.local", role: "admin" };

function lostReport(id) {
  const report = lostReports.find(item => item.id === Number(id));
  if (!report) throw new Error("Registro demonstrativo não encontrado.");
  const match = lostReports.find(item => item.id !== report.id);
  return {
    ...report,
    matches: match ? [{ matchId: 900, score: 86, pet: match }] : [],
  };
}

export function isDemoMode() {
  return globalThis.__PETIFY_CONFIG__?.demoMode === true;
}

export async function demoQuery(path, input = {}) {
  switch (path) {
    case "auth.me":
      return demoUser;
    case "public.animals.list":
    case "org.animals.list":
      return animals.filter(animal =>
        (!input.species || animal.species === input.species) &&
        (!input.city || animal.city.toLowerCase().includes(String(input.city).toLowerCase()))
      ).slice(0, path === "public.animals.list" ? Number(input.limit) || animals.length : animals.length);
    case "public.animals.get": {
      const animal = animals.find(item => item.id === Number(input.id));
      if (!animal) throw new Error("Animal demonstrativo não encontrado.");
      return animal;
    }
    case "public.cities":
      return [{ city: "Curitiba" }, { city: "São José dos Pinhais" }];
    case "public.campaigns.list":
    case "org.campaigns.list":
      return campaigns;
    case "public.lostFound.list":
      return lostReports;
    case "public.lostFound.get":
      return lostReport(input.id);
    case "public.lostFound.myAlerts":
      return [{ ...lostReports[0], matches: [{ pet: lostReports[1], score: 86 }] }];
    case "public.adoption.track":
      return {
        id: Number(input.requestId) || 301, animalName: "Luna", status: "IN_REVIEW",
        createdAt: requests[0].createdAt,
        notificationMessage: "Sua solicitação está em análise pela organização.",
        history: requests[0].history,
      };
    case "public.chat.get":
      return { messages: [{ senderName: "Equipe Petify (demo)", body: "Esta conversa é apenas ilustrativa.", createdAt: "2026-05-11T14:00:00.000Z" }] };
    case "org.me":
      return { hasOrganization: true, organization, membership: { role: "owner" } };
    case "org.overview":
      return {
        organization, cityAlerts: 3,
        recentHistory: [{ createdAt: "2026-04-03T12:00:00.000Z", animalName: "Luna", event: "IN_REVIEW", note: "Triagem iniciada" }],
        upcoming: [{ animalName: "Luna", applicantName: "Ana Souza", status: "INTERVIEW", interviewAt: "2026-06-15T13:00:00.000Z" }],
      };
    case "org.reports.summary":
      return reportSummary;
    case "org.requests.list":
      return requests.filter(request => !input.animalId || request.animalId === Number(input.animalId));
    case "org.requests.get": {
      const request = requests.find(item => item.id === Number(input.id));
      if (!request) throw new Error("Solicitação demonstrativa não encontrada.");
      return request;
    }
    case "org.team.list":
      return [
        { id: 1, name: "Conta de demonstração", email: demoUser.email, role: "owner", status: "active", createdAt: "2026-01-01T12:00:00.000Z" },
        { id: 2, name: "João Lima", email: "joao@example.invalid", role: "coordinator", status: "active", createdAt: "2026-02-01T12:00:00.000Z" },
      ];
    case "org.campaigns.donations":
      return [
        { donorName: "Contribuidor demo", amountCents: 5000, method: "pix", createdAt: "2026-05-01T12:00:00.000Z" },
      ];
    case "admin.overview":
      return {
        usersTotal: 12, organizationsTotal: 3, animals: { total: 8, available: 3, pendingAdoption: 2, adopted: 3 },
        adoptionRequestsOpen: 2, lostFoundActive: 2, campaignsActive: 2,
        donations: { total: 31, amountCents: 505000 },
        last24Hours: { successfulLogins: 4, failedLogins: 0, mutations: 3 },
      };
    case "admin.events": {
      const items = [
        { createdAt: "2026-05-11T12:00:00.000Z", actorName: "Conta de demonstração", actorEmail: demoUser.email, action: "auth.login", outcome: "success" },
        { createdAt: "2026-05-10T12:00:00.000Z", actorName: "Equipe Petify", actorEmail: "", action: "animal.updated", outcome: "success" },
      ];
      const filtered = input.search
        ? items.filter(item => `${item.actorName} ${item.actorEmail} ${item.action}`.toLowerCase().includes(String(input.search).toLowerCase()))
        : items;
      return { items: filtered.slice(0, Number(input.limit) || filtered.length) };
    }
    default:
      throw new Error(`Consulta "${path}" não está disponível na demonstração.`);
  }
}

export async function demoMutate() {
  throw new Error("Esta ação não grava dados no modo de demonstração. Conecte o backend para continuar.");
}
