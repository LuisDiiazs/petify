import { query, mutate } from './api.js';
import { esc, formatDate, formatMoney, statusLabel } from './utils.js';

const e = value => esc(value ?? '');
const money = cents => formatMoney(Number(cents || 0) / 100);
const date = value => formatDate(value);
const img = (photos, alt = '') => photos?.[0] ? `<img src="${e(photos[0])}" alt="${e(alt)}" loading="lazy">` : '<span aria-hidden="true">🐾</span>';
const link = (href, text, cls = '') => `<a data-nav href="${e(href)}"${cls ? ` class="${e(cls)}"` : ''}>${text}</a>`;
const card = content => `<article class="paper-card">${content}</article>`;
const field = (label, name, type = 'text', required = true, attrs = '') => `<label>${e(label)}<input name="${e(name)}" type="${e(type)}" ${required ? 'required' : ''} ${attrs}></label>`;
const select = (label, name, options, required = true) => `<label>${e(label)}<select name="${e(name)}" ${required ? 'required' : ''}>${options.map(([v,t])=>`<option value="${e(v)}">${e(t)}</option>`).join('')}</select></label>`;
const notice = '<p class="notice" role="status" aria-live="polite" data-notice></p>';
const errorPage = text => `<section class="container"><h1>${e(text)}</h1><p role="status">Não foi possível carregar os dados agora. Tente novamente.</p>${link('/', 'Voltar ao início')}</section>`;
const speciesName = s => ({dog:'Cão',cat:'Gato',other:'Outro'})[s] || s || 'Animal';

async function home() {
  try {
    const [animals,lostReports]=await Promise.all([
      query('public.animals.list',{limit:4}),
      query('public.lostFound.list',{})
    ]);
    const lostPoints=lostReports.filter(p=>Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lng))).map(p=>({
      lat:Number(p.lat),
      lng:Number(p.lng),
      type:p.type,
      title:`${p.type==='LOST'?'Desaparecido':'Encontrado'} · ${p.name||speciesName(p.species)} · ${p.city}`,
      href:`/perdidos/${p.id}`
    }));
    return `<section class="hero">
      <div class="container hero-grid">
        <div class="hero-copy">
          <h1>O encontro perfeito entre quem precisa de um lar e quem tem <span class="hero-highlight">amor para dar</span></h1>
          <p class="lead">A Petify organiza a adoção como ela precisa ser: um animal, uma família, uma reserva por vez. Triagem criteriosa, termo digital e uma central para reunir animais perdidos com quem procura.</p>
          <p class="actions">${link('/adotar','Procurar Companheiro','btn')} ${link('/perdidos','Perdidos & Encontrados','btn btn--outline')}</p>
        </div>
        <div class="hero-media"><img src="/familia.png" alt="Família com seus animais de estimação" loading="eager"></div>
      </div>
    </section>
    <section class="container page-section">
      <ul class="value-list"><li>Reserva exclusiva por animal</li><li>Termo digital automático</li><li>Contato protegido por conversa interna</li></ul>
      <h2>Um animal nunca é adotado por duas famílias ao mesmo tempo</h2>
      <p>A candidatura não reserva o animal. A reserva começa quando a ONG agenda uma entrevista; novas candidaturas são então bloqueadas e as famílias são avisadas.</p>
      <h2 class="home-animal-heading">O seu novo melhor amigo está aqui.</h2>
      <div class="card-grid home-animal-grid">${animals.map(animal => card(`<img class="home-animal-image" src="${e(animal.photos?.[0] || '/familia.png')}" alt="Foto de ${e(animal.name)}" loading="lazy"><div class="home-animal-card__body"><h3>${e(animal.name)}</h3><p>${e(speciesName(animal.species))} · ${e(animal.breed)} · ${e(animal.city)}</p><p class="home-animal-card__organization">${e(animal.organization?.name || 'Organização responsável')}</p><a class="btn home-animal-button" data-nav href="/animais/${Number(animal.id)}">Ver informações</a></div>`)).join('')}</div>
      <p>${link('/adotar','Ver catálogo completo','btn btn--outline')}</p>
      <h2 class="lost-found-home__title">Animais Desaparecidos</h2>
      <section class="lost-found-home">
        <div class="lost-found-home__heading">
          <div>
            <p class="eyebrow">Perdidos e encontrados</p>
          </div>
        </div>
        <div class="lost-found-home__grid">
          <div class="map-section">
            <div class="map-container" data-petify-map data-map-label="Pontos de animais desaparecidos e encontrados" data-map-points="${e(JSON.stringify(lostPoints))}"></div>
          </div>
          <div class="lost-found-home__side">
            <h3>Encontre ou registre um relato</h3>
            <p>Consulte os pontos próximos e compartilhe informações sobre animais desaparecidos ou encontrados.</p>
            ${lostReports.slice(0,3).map(p=>`<article class="lost-found-home__report">${p.photos?.[0]?`<img class="lost-found-home__report-image" src="${e(p.photos[0])}" alt="Foto de ${e(p.name||speciesName(p.species))}" loading="lazy">`:'<span class="lost-found-home__report-placeholder" aria-hidden="true">🐾</span>'}<div class="lost-found-home__report-content"><strong>${p.type==='LOST'?'Desaparecido':'Encontrado'} · ${e(p.name||speciesName(p.species))}</strong><span>${e(p.neighborhood)}, ${e(p.city)}</span>${link(`/perdidos/${p.id}`,'Reportar','link-underline')}</div></article>`).join('')}
            <p class="lost-found-home__privacy">Localizações aproximadas. Dados de contato protegidos.</p>
          </div>
        </div>
      </section>
      <div class="lost-found-home__actions lost-found-home__actions--below">
        ${link('/perdidos?type=LOST&report=1','Denunciar desaparecimento','btn')}
        ${link('/perdidos?type=FOUND&report=1','Informar animal encontrado','btn btn--outline')}
      </div>
    </section>`;
  } catch { return errorPage('Adoção responsável começa aqui'); }
}

async function adopt(params) {
  try {
    const animals=await query('public.animals.list',{limit:60});
    return `<section class="container"><h1>Encontre o companheiro certo — não o mais rápido.</h1><p>Todos os animais listados estão disponíveis. Os reservados ou adotados não aparecem no catálogo.</p><form data-filter="adoption" class="search-bar" role="search"><span class="search-bar__icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg></span><input name="q" type="search" value="${e(params.q)}" placeholder="Pesquisar por nome, raça, cor ou cidade" aria-label="Pesquisar por nome, raça, cor ou cidade" autocomplete="off"><button class="btn" type="submit">Pesquisar</button></form><div class="card-grid home-animal-grid">${animals.filter(a=>!params.q||[a.name,a.breed,a.color,a.city].some(v=>v?.toLowerCase().includes(params.q.toLowerCase()))).map(a=>card(`<img class="home-animal-image" src="${e(a.photos?.[0] || '/familia.png')}" alt="Foto de ${e(a.name)}" loading="lazy"><div class="home-animal-card__body"><h3>${e(a.name)}</h3><p>${e(speciesName(a.species))} · ${e(a.breed)} · ${e(a.city)}</p><p class="home-animal-card__organization">${e(a.organization?.name || 'Organização responsável')}</p><a class="btn home-animal-button" data-nav href="/animais/${Number(a.id)}">Ver informações</a></div>`)).join('') || '<p>Nenhum animal encontrado para essa busca.</p>'}</div></section>`;
  } catch { return errorPage('Catálogo de adoção'); }
}

async function animal(id) {
  try {
    const a=await query('public.animals.get',{id:Number(id)});
    const states='AC AL AP AM BA CE DF ES GO MA MT MS MG PA PB PR PE PI RJ RN RS RO RR SC SP SE TO'.split(' ');
    return `<section class="container"><p>${link('/adotar','← Voltar ao catálogo')}</p><div class="animal-detail__grid">${img(a.photos,a.name)}<div class="animal-detail__summary"><h1>${e(a.name)}</h1><p class="animal-detail__location">${e(speciesName(a.species))} · ${e(a.breed)} · ${e(a.city)}, ${e(a.state)}</p><ul class="animal-facts"><li class="animal-fact"><span>Espécie</span><strong>${e(speciesName(a.species))}</strong></li><li class="animal-fact"><span>Raça</span><strong>${e(a.breed)}</strong></li><li class="animal-fact"><span>Cor</span><strong>${e(a.color)}</strong></li><li class="animal-fact"><span>Cidade</span><strong>${e(a.city)}, ${e(a.state)}</strong></li></ul><p>${e(a.description||a.personality||'')}</p><p>Organização: ${e(a.organization?.name)} · ${e(a.organization?.city)}</p><p>${e(a.openRequests)} candidatura(s) em andamento; enviar uma candidatura não reserva o animal.</p></div></div><h2>Candidatura para ${e(a.name)}</h2><p>Preencha os dados pessoais, moradia, experiência e motivação. Uma candidatura só se torna reserva quando a ONG agenda entrevista.</p>${notice}<form data-rpc="public.adoption.submit" data-method="mutation" data-success="Candidatura enviada. Guarde o número para acompanhar seu pedido." data-redirect="/acompanhar?request={id}"><input type="hidden" name="animalId" value="${Number(a.id)}"><fieldset><legend>Dados pessoais</legend>${field('Nome completo','applicantName')}${field('E-mail','applicantEmail','email')}${field('Telefone / WhatsApp','applicantPhone','tel')}${field('Cidade','applicantCity')}${select('Estado','personalData.estado',[['','Selecione o estado'],...states.map(s=>[s,s])])}${field('Idade','personalData.idade')}${field('Ocupação','personalData.ocupacao')}${field('Quantas pessoas moram na casa?','personalData.moradores')}${select('Há crianças?','personalData.criancas',[['','Selecione'],['sim','Sim'],['não','Não']])}</fieldset><fieldset><legend>Moradia</legend>${select('Tipo de moradia','housing.tipo',[['','Selecione'],['casa','Casa'],['apartamento','Apartamento'],['outro','Outro']])}${select('A moradia permite animais?','housing.permiteAnimais',[['','Selecione'],['true','Sim'],['false','Não']])}${select('Janelas/varandas têm telas?','housing.telas',[['','Selecione'],['sim','Sim'],['não','Não'],['não se aplica','Não se aplica']])}${select('Há quintal?','housing.quintal',[['','Selecione'],['sim','Sim, com muro'],['sim sem muro','Sim, sem muro'],['não','Não']])}</fieldset><fieldset><legend>Experiência</legend>${select('Já teve animais?','experience.jaTeve',[['','Selecione'],['sim','Sim'],['não','Não']])}${field('Se sim, conte por quanto tempo','experience.tempo','text',false)}${field('Veterinário de referência (se houver)','experience.veterinario','text',false)}</fieldset><label>Por que deseja adotar? (mínimo 40 caracteres)<textarea name="motivation" minlength="40" maxlength="2000" required></textarea></label><button type="submit">Enviar candidatura</button></form></section>`;
  } catch { return errorPage('Animal não encontrado ou indisponível'); }
}

async function lostFound(params) {
  try {
    const [all,cities]=await Promise.all([query('public.lostFound.list',{}),query('public.cities',{})]);
    const filtered=all.filter(p=>(!params.type||p.type===params.type)&&(!params.species||p.species===params.species)&&(!params.city||p.city.toLowerCase().includes(params.city.toLowerCase()))&&(!params.q||[p.name,p.color,p.breed,p.neighborhood].some(v=>v?.toLowerCase().includes(params.q.toLowerCase()))));
    const points=filtered.filter(p=>Number.isFinite(Number(p.lat))&&Number.isFinite(Number(p.lng))).map(p=>({lat:Number(p.lat),lng:Number(p.lng),type:p.type,title:`${p.type==='LOST'?'Desaparecido':'Encontrado'} · ${p.name||speciesName(p.species)} · ${p.city}`,href:`/perdidos/${p.id}`}));
    const reportType=params.type==='FOUND'?'FOUND':'LOST';
    const reportForm = `<form data-rpc="public.lostFound.create" data-method="mutation" data-success="Relato publicado. Confira as possíveis correspondências." class="paper-card form-grid lost-report-form">
          ${user ? '' : '<div class="form-grid__full lost-report-form__auth"><p>Entre na sua conta para preencher e publicar a denúncia.</p><button class="btn" type="button" data-action="manus-login">Entrar ou criar conta</button></div>'}
          <fieldset${user ? '' : ' disabled'}>
            <legend>Dados do animal</legend>
            <label>Tipo de relato<select name="type" required><option value="LOST"${reportType==='LOST'?' selected':''}>Animal desaparecido</option><option value="FOUND"${reportType==='FOUND'?' selected':''}>Animal encontrado</option></select></label>
            ${field('Nome do animal (ou "Não identificado")','name')}
            ${select('Espécie','species',[['dog','Cão'],['cat','Gato'],['other','Outro']])}
            ${field('Raça','breed')}
            ${select('Sexo','sex',[['unknown','Não sei'],['male','Macho'],['female','Fêmea']])}
            ${select('Porte','size',[['small','Pequeno'],['medium','Médio'],['large','Grande']])}
            ${field('Cor predominante','color')}
            ${field('Outras cores ou marcas','colorTags')}
            <label class="form-grid__full">Descrição e características do animal<textarea name="features" minlength="10" required></textarea></label>
            <div class="lost-photo-picker form-grid__full">
              <span class="lost-photo-picker__label">Foto do animal</span>
              <label class="lost-photo-picker__button" for="lost-animal-photo">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 7h16v12H4z"/><circle cx="9" cy="11" r="2"/><path d="m5 18 5-5 3 3 2-2 4 4"/></svg>
                Selecionar foto da galeria
              </label>
              <input id="lost-animal-photo" class="lost-photo-picker__input" type="file" accept="image/*" data-lost-photo>
              <input type="hidden" name="photos" data-lost-photo-value>
              <div class="lost-photo-picker__preview" data-lost-photo-preview aria-live="polite">
                <span>Nenhuma foto selecionada</span>
              </div>
            </div>
          </fieldset>
          <fieldset${user ? '' : ' disabled'}>
            <legend>Local e data</legend>
            ${field('Cidade','city')}
            ${field('Bairro','neighborhood')}
            ${field('Rua ou ponto de referência (sem número residencial)','street','text',false)}
            ${field('Data e hora do desaparecimento/encontro','happenedAt','datetime-local')}
            ${field('Latitude aproximada','lat','number',true,'step="any"')}
            ${field('Longitude aproximada','lng','number',true,'step="any"')}
            <div class="map-container form-grid__full" data-petify-map data-map-picker data-map-label="Selecione uma localização aproximada no Brasil"></div>
            <p class="form-grid__full">Toque ou clique no mapa para preencher a localização aproximada. A rua informada pode aparecer no relato; não inclua número residencial.</p>
          </fieldset>
          <fieldset${user ? '' : ' disabled'}>
            <legend>Dados do responsável</legend>
            ${field('Nome','contactName','text',true,`autocomplete="name" value="${e(user.name||'')}"`)}
            ${field('Telefone / WhatsApp','contactPhone','tel',true,'autocomplete="tel"')}
            ${field('E-mail','contactEmail','email',true,`autocomplete="email" value="${e(user.email||'')}"`)}
          </fieldset>
          <button class="btn form-grid__full" type="submit"${user ? '' : ' disabled'}>Publicar relato</button>
        </form>`;
    const reportSection = `<section id="lost-report"><h2>${params.report === '1' ? 'Questionário para denúncia' : 'Compartilhe um desaparecimento ou animal encontrado'}</h2>${notice}${reportForm}</section>`;
    const directory = `<p>Filtre os registros ativos e consulte possíveis correspondências. A localização é aproximada; endereços completos nunca são exibidos. Em relatos compatíveis, o contato acontece por conversa privada.</p><form data-filter="lost" class="form-grid">${params.report === '1' ? '<input type="hidden" name="report" value="1">' : ''}<label>Buscar animal, raça, cor ou bairro<input name="q" type="search" value="${e(params.q)}"></label>${select('Tipo','type',[['','Todos'],['LOST','Desaparecido'],['FOUND','Encontrado']])}${select('Espécie','species',[['','Todas'],['dog','Cães'],['cat','Gatos'],['other','Outros']])}<label>Cidade<input name="city" list="lost-cities" value="${e(params.city)}"><datalist id="lost-cities">${[...new Set(cities.map(p=>p.city).filter(Boolean))].map(c=>`<option value="${e(c)}">`).join('')}</datalist></label><button class="btn" type="submit">Aplicar filtros</button></form><div class="paper-card map-section"><h2>Mapa de registros</h2><div class="map-container" data-petify-map data-map-label="Localização aproximada de registros de animais no Brasil" data-map-points="${e(JSON.stringify(points))}"></div></div>`;
    return `<section class="container page-section"><p class="eyebrow">A comunidade pode ajudar</p><h1>${params.report === '1' ? 'Registrar um animal desaparecido ou encontrado' : 'Central de perdidos e encontrados'}</h1>${params.report === '1' ? reportSection : directory}${params.report === '1' ? directory : reportSection}</section>`;
  } catch { return errorPage('Central de perdidos e encontrados'); }
}

async function lostDetail(id, user) {
  try {
    const p = await query('public.lostFound.get', { id: Number(id) });
    return `<section class="container"><p>${link('/perdidos', '← Voltar à central')}</p>
      <h1>${e(p.type === 'LOST' ? (p.name || 'Animal desaparecido') : 'Animal encontrado')} · ${e(speciesName(p.species))}</h1>
      <p>${e(p.breed)} · ${e(p.color)} · ${e(p.neighborhood)}, ${e(p.city)} · ${date(p.happenedAt)}</p>
      <div class="grid">${(p.photos || []).map(url => `<img src="${e(url)}" alt="Foto do registro" loading="lazy">`).join('')}</div>
      <p>${e(p.features)}</p>
      <p>Área aproximada: ${e(p.neighborhood)}, ${e(p.city)}. O endereço completo não é exibido.</p>
      <p>Registro feito por ${e(p.contactFirstName)}. Para proteger os dados, telefone e e-mail não são públicos.</p>
      <h2>Possíveis correspondências (${p.matches.length})</h2>
      ${p.matches.map(m => card(`<h3>${e(m.pet.type === 'LOST' ? (m.pet.name || 'Animal desaparecido') : 'Animal encontrado')} · ${e(speciesName(m.pet.species))} · compatibilidade ${e(m.score)}%</h3>
        <p>${e(m.pet.color)} · ${e(m.pet.neighborhood)}, ${e(m.pet.city)}</p>
        ${link(`/perdidos/${m.pet.id}`, 'Ver outro registro')}
        ${user
          ? `<form data-rpc="public.lostFound.startConversation" data-method="mutation" data-success="Conversa privada aberta para falar com o responsável."><input type="hidden" name="matchId" value="${Number(m.matchId)}"><button>Falar com o responsável</button></form>`
          : `<p>Para falar com o responsável por esta possível correspondência, entre com a conta vinculada ao e-mail usado em um dos registros. <a data-nav href="/entrar">Entrar</a></p>`}`)).join('') || '<p>Ainda não há correspondências.</p>'}
      ${notice}
      <p>Quando há uma possível correspondência, você pode conversar com o responsável pelo Petify. O telefone e o e-mail continuam privados.</p>
    </section>`;
  } catch {
    return errorPage('Registro não encontrado');
  }
}

async function track(params, user) {
 if(!user) return `<section class="container"><h1>Acompanhe sua candidatura</h1><p>Para proteger seus dados, o acompanhamento exige login na conta Manus vinculada ao e-mail usado na candidatura.</p><button type="button" data-action="manus-login">Entrar com Manus</button></section>`;
 let result=null, failed=false; if(params.request) try { result=await query('public.adoption.track',{requestId:Number(params.request)}); } catch { failed=true; }
 return `<section class="container"><h1>Onde está a sua candidatura?</h1><p>Entre com a conta Manus cujo e-mail foi usado na candidatura e informe o número da solicitação.</p><form data-query="public.adoption.track" data-method="query">${field('Número da solicitação','requestId','number',true,`min="1" value="${e(params.request||'')}"`)}<button>Consultar</button></form>${failed?'<p role="alert">Não encontramos uma solicitação para esta conta. Confira o número e entre com o e-mail usado no cadastro.</p>':''}${result?`<section class="paper-card"><h2>Solicitação #${e(result.id)} · ${e(result.animalName)}</h2><p>Status: ${e(statusLabel(result.status))}</p><p>Enviada em ${date(result.createdAt)}</p><p>${e(result.notificationMessage||'')}</p>${Array.isArray(result.history)?`<ol>${result.history.map(item=>`<li>${e(item.event)} · ${date(item.createdAt)}</li>`).join('')}</ol>`:''}</section>`:''}</section>`;
}

async function account(user) {
 if(!user) return `<section class="container"><h1>Meus cartazes e possíveis reencontros</h1><p>Entre com sua conta Manus para acompanhar registros de animais desaparecidos e possíveis relatos encontrados compatíveis.</p>${notice}<button type="button" data-action="manus-login">Entrar com Manus</button><p>Cartazes criados sem login também podem aparecer quando o e-mail de contato coincide com a conta.</p></section>`;
 try {const rows=await query('public.lostFound.myAlerts',{});return `<section class="container"><h1>Meus cartazes e possíveis reencontros</h1><p>Lista atualiza quando a página é recarregada.</p>${rows.map(a=>card(`<h2>${e(a.name||'Animal desaparecido')}</h2><p>${e(speciesName(a.species))} · ${e(a.color)} · ${e(a.neighborhood)}, ${e(a.city)}</p><p>${e(a.matches.length)} possível(is) correspondência(s)</p>${a.matches.map(m=>`<p>Encontrado · ${e(speciesName(m.pet.species))} · ${e(m.score)}% ${link(`/perdidos/${m.pet.id}`,'Ver relato e conversar')}</p>`).join('')}${link(`/perdidos/${a.id}`,'Ver meu cartaz')}</div>`)).join('')||'<p>Nenhum cartaz ligado a esta conta.</p>'}</section>`;}catch{return errorPage('Meus cartazes e possíveis reencontros');}
}

function login(user) { return `<section class="container"><h1>Acompanhe seus cartazes ou gerencie sua organização.</h1><p>Use sua conta Manus para autenticar; os dados pessoais e contatos permanecem protegidos.</p>${user?`<p>Sessão ativa: ${e(user.name||user.email||'usuário')}</p>${link('/minha-conta','Minha conta')}`:`<button type="button" data-action="manus-login">Entrar com Manus</button>`}</section>`; }

export async function renderPublicPage({path, params={}, user=null}={}) {
 const pathname=String(path||'').split('?')[0];
 if(pathname==='/') return home();
 if(pathname==='/adotar') return adopt(params);
 if(pathname==='/perdidos') return lostFound(params);
 if(pathname==='/acompanhar') return track(params,user);
 if(pathname==='/minha-conta') return account(user);
 if(pathname==='/entrar') return login(user);
 let match=pathname.match(/^\/animais\/(\d+)\/?$/); if(match) return animal(match[1]);
 match=pathname.match(/^\/perdidos\/(\d+)\/?$/); if(match) return lostDetail(match[1],user);
 return null;
}
