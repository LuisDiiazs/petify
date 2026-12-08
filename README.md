# Petify — frontend (HTML + CSS + JavaScript puro)

Cópia do frontend do projeto original, sem React e sem etapa de build, com uma camada local de demonstração para funcionar sem o backend.

## Estrutura
- `index.html` — página única (SPA). Único arquivo alterado: adiciona um `importmap`
  para resolver `@trpc/client`, `superjson` e `@shared/const` no navegador.
- `src/plain/site.css` — todo o visual.
- `src/plain/*.js` — roteamento (`app.js`), cabeçalho/rodapé (`shell.js`), páginas públicas
  (`public-pages.js`), área da ONG (`org-pages.js`), mapas (`maps.js`), chamadas à API (`api.js`)
  e dados fictícios da demonstração (`demo.js`).
- `src/const.js`, `src/shared/const.js` — constantes compartilhadas.
- `familia.png`, `petify-logo.webp`, `petify-favicon-v1.png` — imagens.

## Como rodar
**Abrir `index.html` diretamente:** dê duplo clique no arquivo. O navegador inicia uma demonstração local, sem backend, com navegação por hash.

**Versão com servidor:** sirva esta pasta por HTTP com fallback de rotas para `index.html`. Nesse modo, a aplicação usa os módulos ES e rotas como `/adotar`.

Nos dois modos, os dados são fictícios e nada é enviado a um servidor. A demonstração local salva contas, animais cadastrados e relatos de desaparecimento no próprio navegador (`localStorage`). No formulário de relato é possível pesquisar rua, bairro ou cidade e marcar no mapa o ponto exato; o relato publicado aparece na lista e no mapa.

**Mapas:** quando a chave da API JavaScript do Google Maps está configurada em `platform-config.js` (`window.__PETIFY_CONFIG__.googleMapsApiKey = "SUA_CHAVE"`), **todos os mapas do site usam a API oficial do Google Maps**: exibição com marcadores, seleção de local por clique e barra de pesquisa de endereço. Sem chave, o site usa o mapa incorporado do Google (satélite) para exibição e Leaflet para seleção de local.


## Conectar serviços reais
- Os dados reais vêm de `/api/trpc`. O backend (pasta `server/`, Node + MySQL) não está nesta cópia. Para usá-lo, desative `demoMode` na configuração e sirva o frontend pelo ambiente que fornece `/api/trpc`.
- Login usa o portal OAuth da Manus e o mapa usa, opcionalmente, um proxy configurado em `window.__MANUS_CONFIG__`; esses serviços também precisam ser configurados no ambiente.
- Para usar a API oficial do Google Maps, informe a chave em `platform-config.js`: `window.__PETIFY_CONFIG__.googleMapsApiKey = "SUA_CHAVE";`. Sem chave, o mapa incorporado do Google continua funcionando.
- `platform-config.js` é um stub local que substitui `/api/platform/config.js` do servidor original.

## Incluídos da pasta `client/` original
- `public/__manus__/debug-collector.js` e `public/manus-routes.json`: copiados, mas não são usados pelo site em produção (o debug só é injetado pelo Vite em desenvolvimento).

## Não incluídos (não são frontend)
- `server/`, `drizzle/` (banco), `shared/` (apenas `const.js` foi copiado, porque o frontend importa), `package.json`, `vite.config.js`.

## Observação
- A rota `/ong/solicitacoes/:id` é reconhecida pelo roteador, mas nenhuma página a renderiza no código original; por isso aparece "Página não encontrada".
