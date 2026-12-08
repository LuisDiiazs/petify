/* Mapa interativo da Petify.
 * - Com chave configurada (window.__PETIFY_CONFIG__.googleMapsApiKey ou
 *   window.__MANUS_CONFIG__.apiBrowserKey), TODOS os mapas usam a API oficial
 *   do Google Maps: exibição com marcadores e seleção de local com clique +
 *   barra de pesquisa de endereço.
 * - Sem chave (modo local/demonstração), usa o mapa incorporado do Google Maps
 *   em satélite para exibição e Leaflet para seleção de local. */
(() => {
  "use strict";

  const BRAZIL_CENTER = { lat: -14.235, lng: -51.9253 };
  const BRAZIL_BOUNDS = { north: 6, south: -34, west: -74, east: -34 };
  const MIN_ZOOM = 3;
  const MAX_ZOOM = 18;
  const SATELLITE_ATTRIBUTION = 'Imagens &copy; <a href="https://www.esri.com/" target="_blank" rel="noopener">Esri</a>, Maxar, Earthstar Geographics';

  const SCRIPT_BASE = (() => {
    try {
      if (document.currentScript?.src) return new URL(".", document.currentScript.src).href;
    } catch { /* usa o caminho padrão abaixo */ }
    return new URL("./src/plain/", document.baseURI).href;
  })();

  let mapsPromise;
  let leafletPromise;

  function manusConfig() {
    return window.__MANUS_CONFIG__ || {};
  }

  function petifyConfig() {
    return window.__PETIFY_CONFIG__ || {};
  }

  function isPlaceholderKey(value) {
    const key = String(value || "").trim();
    return !key || /^your[_-]?api[_-]?key$/i.test(key) || /^sua[_-]?chave$/i.test(key) || key.length < 20;
  }

  function googleApiKey() {
    const petify = petifyConfig();
    const manus = manusConfig();
    const candidates = [petify.googleMapsApiKey, petify.apiBrowserKey, manus.googleMapsApiKey, manus.apiBrowserKey];
    const key = candidates.find(value => !isPlaceholderKey(value));
    return key ? String(key).trim() : "";
  }

  function hasGoogleMaps() {
    // API já carregada via tag <script> no HTML (ex.: index.html)
    if (window.google?.maps) return true;
    return Boolean(googleApiKey() || (manusConfig().apiUrl && manusConfig().apiBrowserKey));
  }

  function loadGoogleMaps() {
    if (window.google?.maps) return Promise.resolve(window.google.maps);
    if (mapsPromise) return mapsPromise;
    mapsPromise = new Promise((resolve, reject) => {
      const config = manusConfig();
      const key = googleApiKey();
      if (!key && !(config.apiUrl && config.apiBrowserKey)) {
        reject(new Error("Google Maps não está configurado para este ambiente."));
        return;
      }
      const callback = "__petifyGoogleMapsReady";
      window[callback] = () => {
        delete window[callback];
        if (window.google?.maps) resolve(window.google.maps);
        else reject(new Error("A API do Google Maps não ficou disponível."));
      };
      const script = document.createElement("script");
      let url;
      if (key) {
        url = new URL("https://maps.googleapis.com/maps/api/js");
        url.searchParams.set("key", key);
        url.searchParams.set("v", "weekly");
        url.searchParams.set("libraries", "places,geocoding,geometry");
        url.searchParams.set("language", "pt-BR");
        url.searchParams.set("loading", "async");
      } else {
        const proxy = `${String(config.apiUrl).replace(/\/$/, "")}/v1/maps/proxy`;
        url = new URL(`${proxy}/maps/api/js`);
        url.searchParams.set("key", config.apiBrowserKey);
        url.searchParams.set("v", "weekly");
        url.searchParams.set("libraries", "places,geocoding,geometry");
        url.searchParams.set("language", "pt-BR");
        script.crossOrigin = "anonymous";
      }
      url.searchParams.set("callback", callback);
      script.src = url.toString();
      script.async = true;
      script.onerror = () => {
        delete window[callback];
        reject(new Error("Não foi possível carregar o Google Maps. Confira a conexão e tente novamente."));
      };
      document.head.append(script);
    }).catch(error => { mapsPromise = null; throw error; });
    return mapsPromise;
  }

  function loadScript(url, attributes = {}) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      Object.assign(script, attributes);
      script.onload = () => resolve();
      script.onerror = () => reject(new Error(`Não foi possível carregar ${url}`));
      document.head.append(script);
    });
  }

  function ensureLeafletCss(href) {
    let style = document.querySelector("link[data-petify-leaflet]");
    if (!style) {
      style = document.createElement("link");
      style.rel = "stylesheet";
      style.dataset.petifyLeaflet = "";
      document.head.append(style);
    }
    if (style.getAttribute("href") !== href) style.href = href;
  }

  function loadLeaflet() {
    if (window.L) return Promise.resolve(window.L);
    if (leafletPromise) return leafletPromise;
    const localBase = new URL("vendor/leaflet/", SCRIPT_BASE);
    const localCss = new URL("leaflet.css", localBase).href;
    const localJs = new URL("leaflet.js", localBase).href;
    const cdnBase = "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/";
    leafletPromise = (async () => {
      try {
        ensureLeafletCss(localCss);
        await loadScript(localJs);
      } catch {
        ensureLeafletCss(`${cdnBase}leaflet.css`);
        await loadScript(`${cdnBase}leaflet.js`, { crossOrigin: "anonymous" });
      }
      if (!window.L) throw new Error("A biblioteca do mapa não ficou disponível.");
      return window.L;
    })().catch(error => { leafletPromise = null; throw error; });
    return leafletPromise;
  }

  function inBounds(lat, lng) {
    return lat >= BRAZIL_BOUNDS.south && lat <= BRAZIL_BOUNDS.north && lng >= BRAZIL_BOUNDS.west && lng <= BRAZIL_BOUNDS.east;
  }

  function parsePoints(container) {
    try {
      const rows = JSON.parse(container.dataset.mapPoints || "[]");
      return rows
        .map(point => ({ ...point, lat: Number(point.lat), lng: Number(point.lng) }))
        .filter(point => Number.isFinite(point.lat) && Number.isFinite(point.lng) && inBounds(point.lat, point.lng));
    } catch { return []; }
  }

  function pointKind(point) {
    return String(point.type || point.kind || "").toUpperCase() === "FOUND" ? "found" : "lost";
  }

  function pointTitle(point) {
    return String(point.title || point.name || "Registro Petify");
  }

  function escapeMap(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  }

  /* ---------- Seleção de local e busca de endereço ---------- */

  function pickerFields(container) {
    const form = container.closest("form") || document;
    return {
      lat: form.querySelector('[name="lat"], [name="latitude"]'),
      lng: form.querySelector('[name="lng"], [name="longitude"]'),
      city: form.querySelector('[name="city"]'),
      neighborhood: form.querySelector('[name="neighborhood"], [name="bairro"]'),
      street: form.querySelector('[name="street"], [name="address"]'),
    };
  }

  function fillAddressFields(fields, details) {
    if (!details) return;
    if (fields.city && details.city) fields.city.value = details.city;
    if (fields.neighborhood && details.neighborhood) fields.neighborhood.value = details.neighborhood;
    if (fields.street && details.street) fields.street.value = details.street;
  }

  function selectedLocationLabel(lat, lng) {
    return `${Number(lat).toFixed(5)}, ${Number(lng).toFixed(5)}`;
  }

  async function geocodeAddress(query) {
    const url = new URL("https://geocode.arcgis.com/arcgis/rest/services/World/GeocodeServer/findAddressCandidates");
    url.searchParams.set("f", "json");
    url.searchParams.set("singleLine", query);
    url.searchParams.set("maxLocations", "6");
    url.searchParams.set("countryCode", "BRA");
    url.searchParams.set("outFields", "*");
    url.searchParams.set("langCode", "POR");
    const response = await fetch(url, { headers: { Accept: "application/json" } });
    if (!response.ok) throw new Error("Não foi possível pesquisar o endereço.");
    const data = await response.json();
    return (data.candidates || [])
      .map(candidate => ({
        lat: Number(candidate.location?.y),
        lng: Number(candidate.location?.x),
        label: candidate.attributes?.Match_addr || candidate.address || query,
        street: candidate.attributes?.StAddr || "",
        neighborhood: candidate.attributes?.District || candidate.attributes?.Nbrhd || "",
        city: candidate.attributes?.City || "",
      }))
      .filter(item => Number.isFinite(item.lat) && Number.isFinite(item.lng));
  }

  function geocodeGoogle(maps, query) {
    return new Promise((resolve, reject) => {
      const geocoder = new maps.Geocoder();
      geocoder.geocode(
        { address: query, componentRestrictions: { country: "BR" }, language: "pt-BR" },
        (results, status) => {
          if (status !== "OK" || !results?.length) {
            reject(new Error("Nenhum endereço encontrado."));
            return;
          }
          resolve(results.slice(0, 6).map(result => {
            const details = { street: "", neighborhood: "", city: "" };
            for (const component of result.address_components || []) {
              if (!details.street && component.types.includes("route")) details.street = component.long_name;
              if (!details.neighborhood && (component.types.includes("sublocality") || component.types.includes("sublocality_level_1") || component.types.includes("neighborhood"))) details.neighborhood = component.long_name;
              if (!details.city && (component.types.includes("administrative_area_level_2") || component.types.includes("locality"))) details.city = component.long_name;
            }
            return {
              lat: result.geometry.location.lat(),
              lng: result.geometry.location.lng(),
              label: result.formatted_address,
              ...details,
            };
          }));
        },
      );
    });
  }

  function mapSearchControl(container, onSearch, onPick) {
    const panel = document.createElement("div");
    panel.className = "map-search";
    panel.setAttribute("role", "search");
    panel.innerHTML = `<div class="map-search__bar">
        <input type="search" name="q" placeholder="Pesquisar rua, bairro ou cidade" aria-label="Pesquisar rua, bairro ou cidade" autocomplete="off">
        <button type="button" aria-label="Pesquisar endereço"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"></circle><path d="m20 20-3.5-3.5"></path></svg></button>
      </div>
      <p class="map-search__status" data-map-search-status>Clique no mapa ou busque um endereço.</p>
      <div class="map-search__results" data-map-search-results hidden></div>`;

    const input = panel.querySelector("input");
    const button = panel.querySelector("button");
    const status = panel.querySelector("[data-map-search-status]");
    const results = panel.querySelector("[data-map-search-results]");

    const setStatus = message => { status.textContent = message; };
    const setSelected = label => {
      setStatus(label ? `Local selecionado: ${label}` : "Clique no mapa ou busque um endereço.");
    };
    const hideResults = () => {
      results.hidden = true;
      results.replaceChildren();
    };
    const renderResults = items => {
      results.replaceChildren();
      if (!items.length) {
        results.hidden = true;
        setStatus("Nenhum endereço encontrado. Tente incluir a cidade e o estado.");
        return;
      }
      items.forEach(item => {
        const option = document.createElement("button");
        option.type = "button";
        option.textContent = item.label;
        option.addEventListener("click", () => {
          input.value = item.label;
          hideResults();
          onPick(item);
        });
        results.append(option);
      });
      results.hidden = false;
      setStatus(`${items.length} resultado(s). Escolha um endereço.`);
    };

    const runSearch = async () => {
      const query = input.value.trim();
      if (query.length < 3) {
        setStatus("Digite pelo menos 3 caracteres para pesquisar.");
        input.focus();
        return;
      }
      hideResults();
      setStatus("Pesquisando endereço…");
      panel.classList.add("is-searching");
      try {
        renderResults(await onSearch(query));
      } catch {
        setStatus("Não foi possível pesquisar agora. Clique no mapa para escolher o local.");
      } finally {
        panel.classList.remove("is-searching");
      }
    };

    button.addEventListener("click", runSearch);
    input.addEventListener("keydown", event => {
      if (event.key === "Enter") {
        event.preventDefault();
        runSearch();
      }
    });

    container.append(panel);
    return { setStatus, setSelected, hideResults };
  }

  /* ---------- Google Maps (quando configurado) ---------- */

  function makeGoogleMarker(maps, map, point, info) {
    const position = { lat: point.lat, lng: point.lng };
    const title = pointTitle(point);
    const isLost = String(point.type || point.kind || "").toUpperCase() !== "FOUND";
    const marker = new maps.Marker({
      map,
      position,
      title,
      icon: {
        url: `https://maps.google.com/mapfiles/ms/icons/${isLost ? "red" : "green"}-dot.png`,
        scaledSize: new maps.Size(24, 24),
      },
    });
    marker.addListener("click", () => {
      const addressHtml = point.address ? `<br><small style="color:#666;">${escapeMap(point.address)}</small>` : "";
      info.setContent(`<div class="map-info"><strong>${escapeMap(title)}</strong>${addressHtml}${point.href ? `<br><a href="${escapeMap(point.href)}">Ver relato</a>` : ""}</div>`);
      info.open({ map, anchor: marker });
    });
    return marker;
  }

  function googleZoomControls(container, map) {
    const controls = document.createElement("div");
    controls.className = "map-controls";
    controls.innerHTML = '<button type="button" aria-label="Aumentar zoom" data-map-zoom="in">+</button><button type="button" aria-label="Diminuir zoom" data-map-zoom="out">−</button>';
    controls.addEventListener("click", event => {
      const button = event.target.closest("[data-map-zoom]");
      if (!button) return;
      const zoom = map.getZoom() || MIN_ZOOM;
      map.setZoom(Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoom + (button.dataset.mapZoom === "in" ? 1 : -1))));
    });
    container.append(controls);
  }

  async function mountGoogle(container, canvas) {
    const maps = await loadGoogleMaps();
    if (!container.isConnected) return;
    const map = new maps.Map(canvas, {
      center: BRAZIL_CENTER,
      zoom: MIN_ZOOM,
      minZoom: MIN_ZOOM,
      maxZoom: MAX_ZOOM,
      restriction: { latLngBounds: BRAZIL_BOUNDS, strictBounds: true },
      mapTypeId: maps.MapTypeId?.SATELLITE || "satellite",
      mapTypeControl: false,
      fullscreenControl: true,
      zoomControl: false,
      streetViewControl: false,
      gestureHandling: "cooperative",
    });
    const info = new maps.InfoWindow();
    const points = parsePoints(container);
    if (points.length) {
      const bounds = new maps.LatLngBounds();
      for (const point of points) {
        makeGoogleMarker(maps, map, point, info);
        bounds.extend({ lat: point.lat, lng: point.lng });
      }
      if (points.length === 1) { map.setCenter(bounds.getCenter()); map.setZoom(14); }
      else map.fitBounds(bounds, 40);
    }
    if (container.hasAttribute("data-map-picker")) {
      const fields = pickerFields(container);
      let chosen = null;
      let search = null;
      const selectLocation = (lat, lng, details, zoom = null) => {
        if (!inBounds(lat, lng)) {
          search?.setStatus("Escolha um local dentro do Brasil.");
          return false;
        }
        if (fields.lat) fields.lat.value = lat.toFixed(6);
        if (fields.lng) fields.lng.value = lng.toFixed(6);
        fillAddressFields(fields, details);
        const position = { lat, lng };
        if (zoom) { map.setCenter(position); map.setZoom(zoom); }
        if (chosen) chosen.setMap(null);
        chosen = new maps.Marker({ map, position, title: "Localização escolhida" });
        return true;
      };
      map.addListener("click", event => {
        const lat = event.latLng.lat();
        const lng = event.latLng.lng();
        if (selectLocation(lat, lng)) search?.setSelected(selectedLocationLabel(lat, lng));
      });
      search = mapSearchControl(container, query => geocodeGoogle(maps, query), item => {
        if (selectLocation(item.lat, item.lng, item, 16)) search.setSelected(item.label);
      });
    }
    googleZoomControls(container, map);
  }

  /* ---------- Leaflet + OpenStreetMap (modo local) ---------- */

  function leafletIcon(L, point) {
    const kind = pointKind(point);
    return L.divIcon({
      className: `petify-map-marker petify-map-marker--${kind}`,
      html: '<span class="petify-map-pin" aria-hidden="true"><span>🐾</span></span>',
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -30],
      tooltipAnchor: [0, -30],
    });
  }

  function leafletPopup(point) {
    const kind = pointKind(point);
    const label = kind === "found" ? "Animal encontrado" : "Animal desaparecido";
    const addressHtml = point.address ? `<br><small style="color:#666;">${escapeMap(point.address)}</small>` : "";
    return `<div class="map-info"><span class="map-info__badge map-info__badge--${kind}">${label}</span><strong>${escapeMap(pointTitle(point))}</strong>${addressHtml}${point.href ? `<a class="map-info__link" href="${escapeMap(point.href)}">Ver relato</a>` : ""}</div>`;
  }

  function toggleFullscreen(container) {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else container.requestFullscreen?.().catch(() => {});
  }

  function leafletChrome(container, map) {
    const toolbar = document.createElement("div");
    toolbar.className = "map-toolbar";
    toolbar.innerHTML = '<button type="button" data-map-fullscreen aria-label="Ver mapa em tela cheia" title="Tela cheia">⛶</button>';

    const zoom = document.createElement("div");
    zoom.className = "map-zoom";
    zoom.innerHTML = '<button type="button" aria-label="Aproximar" data-map-zoom="in">+</button><button type="button" aria-label="Diminuir zoom" data-map-zoom="out">−</button>';

    container.append(toolbar, zoom);

    toolbar.addEventListener("click", event => {
      if (event.target.closest("[data-map-fullscreen]")) toggleFullscreen(container);
    });
    zoom.addEventListener("click", event => {
      const button = event.target.closest("[data-map-zoom]");
      if (!button) return;
      if (button.dataset.mapZoom === "in") map.zoomIn();
      else map.zoomOut();
    });
  }

  async function mountLeaflet(container, canvas) {
    const L = await loadLeaflet();
    if (!container.isConnected) return;

    const points = parsePoints(container);
    const map = L.map(canvas, {
      center: [BRAZIL_CENTER.lat, BRAZIL_CENTER.lng],
      zoom: MIN_ZOOM,
      minZoom: MIN_ZOOM,
      maxZoom: MAX_ZOOM,
      maxBounds: [[BRAZIL_BOUNDS.south, BRAZIL_BOUNDS.west], [BRAZIL_BOUNDS.north, BRAZIL_BOUNDS.east]],
      maxBoundsViscosity: 0.85,
      zoomControl: false,
      attributionControl: true,
      scrollWheelZoom: true,
      preferCanvas: true,
    });
    map.attributionControl.setPrefix(false);

    const satellite = L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}", {
      maxZoom: 19,
      attribution: SATELLITE_ATTRIBUTION,
    });
    let loadedTiles = 0;
    let tileNotice = null;
    let tileNoticeTimer = 0;
    const clearTileNotice = () => {
      clearTimeout(tileNoticeTimer);
      if (tileNotice) { tileNotice.remove(); tileNotice = null; }
    };
    satellite.on("tileload", () => { loadedTiles++; clearTileNotice(); });
    tileNoticeTimer = setTimeout(() => {
      if (loadedTiles > 0) return;
      tileNotice = document.createElement("p");
      tileNotice.className = "map-note";
      tileNotice.setAttribute("role", "status");
      tileNotice.textContent = "Não foi possível carregar as imagens do mapa. Verifique sua conexão.";
      container.append(tileNotice);
    }, 9000);
    satellite.addTo(map);

    if (points.length) {
      const bounds = L.latLngBounds([]);
      for (const point of points) {
        const marker = L.marker([point.lat, point.lng], {
          icon: leafletIcon(L, point),
          title: pointTitle(point),
          riseOnHover: true,
          keyboard: true,
        });
        marker.bindTooltip(pointTitle(point), { direction: "top", offset: [0, -26], className: "petify-map-tooltip" });
        marker.bindPopup(leafletPopup(point), { className: "petify-map-popup", maxWidth: 300, autoPanPadding: [28, 28] });
        marker.addTo(map);
        bounds.extend([point.lat, point.lng]);
      }
      if (points.length === 1) map.setView(bounds.getCenter(), 14);
      else map.fitBounds(bounds, { padding: [48, 48], maxZoom: 15 });
    } else {
      map.setView([BRAZIL_CENTER.lat, BRAZIL_CENTER.lng], MIN_ZOOM);
    }

    leafletChrome(container, map);

    if (container.hasAttribute("data-map-picker")) {
      const fields = pickerFields(container);
      let chosen = null;
      let search = null;
      const selectLocation = (lat, lng, details, zoom = null) => {
        if (!inBounds(lat, lng)) {
          search?.setStatus("Escolha um local dentro do Brasil.");
          return false;
        }
        if (fields.lat) fields.lat.value = lat.toFixed(6);
        if (fields.lng) fields.lng.value = lng.toFixed(6);
        fillAddressFields(fields, details);
        if (zoom) map.setView([lat, lng], zoom);
        if (chosen) map.removeLayer(chosen);
        chosen = L.marker([lat, lng], {
          icon: leafletIcon(L, { type: "LOST" }),
          title: "Localização escolhida",
          riseOnHover: true,
        }).addTo(map);
        return true;
      };
      map.on("click", event => {
        const { lat, lng } = event.latlng;
        if (selectLocation(lat, lng)) search?.setSelected(selectedLocationLabel(lat, lng));
      });
      search = mapSearchControl(container, geocodeAddress, item => {
        if (selectLocation(item.lat, item.lng, item, 16)) search.setSelected(item.label);
      });
    }
  }

  /* ---------- Google Maps incorporado (sem chave) ---------- */

  function embedZoom(points) {
    if (points.length <= 1) return points.length ? 14 : 4;
    const lats = points.map(point => point.lat);
    const lngs = points.map(point => point.lng);
    const span = Math.max(Math.max(...lats) - Math.min(...lats), Math.max(...lngs) - Math.min(...lngs), 0.01);
    const zoom = Math.floor(Math.log2(360 / span)) - 1;
    return Math.max(4, Math.min(13, zoom));
  }

  function googleEmbedUrl(point, points) {
    const lat = point ? point.lat : BRAZIL_CENTER.lat;
    const lng = point ? point.lng : BRAZIL_CENTER.lng;
    const zoom = point ? 14 : embedZoom(points);
    const params = new URLSearchParams({
      q: `${lat.toFixed(6)},${lng.toFixed(6)}`,
      z: String(zoom),
      t: "k",
      hl: "pt-BR",
      output: "embed",
    });
    return `https://www.google.com/maps?${params.toString()}`;
  }

  function mountGoogleEmbed(container, canvas) {
    const points = parsePoints(container);
    canvas.classList.add("map-canvas--google");

    const iframe = document.createElement("iframe");
    iframe.className = "map-google-embed";
    iframe.title = container.dataset.mapLabel || "Mapa do Google";
    iframe.loading = "eager";
    iframe.referrerPolicy = "no-referrer-when-downgrade";
    iframe.allowFullscreen = true;
    canvas.append(iframe);

    let focusIndex = points.length ? 0 : -1;
    const update = () => {
      const point = focusIndex >= 0 ? points[focusIndex] : null;
      iframe.src = googleEmbedUrl(point, points);
    };
    update();

    if (!points.length) {
      const note = document.createElement("p");
      note.className = "map-note";
      note.textContent = "Nenhum ponto cadastrado ainda. Explore o mapa para acompanhar os registros.";
      container.append(note);
      return;
    }

    const toolbar = document.createElement("div");
    toolbar.className = "map-google-toolbar";

    const lostPoints = points
      .map((point, index) => ({ point, index }))
      .filter(({ point }) => point.type !== "FOUND");

    if (lostPoints.length) {
      const picker = document.createElement("label");
      picker.className = "map-google-focus";
      const label = document.createElement("span");
      label.className = "map-google-focus__label";
      label.textContent = "Animais desaparecidos";
      const select = document.createElement("select");
      select.setAttribute("aria-label", "Escolher animal desaparecido");
      lostPoints.forEach(({ point, index }) => {
        const option = document.createElement("option");
        option.value = String(index);
        option.textContent = pointTitle(point);
        select.append(option);
      });
      select.value = String(lostPoints[0].index);
      focusIndex = lostPoints[0].index;
      update();
      select.addEventListener("change", () => {
        focusIndex = Number(select.value);
        update();
      });
      picker.append(label, select);
      toolbar.append(picker);
    }

    container.append(toolbar);
  }

  /* ---------- Montagem ---------- */

  function showError(container, error) {
    const status = document.createElement("p");
    status.className = "map-error";
    status.setAttribute("role", "status");
    status.textContent = `${error?.message || "Não foi possível carregar o mapa."} Os filtros e registros seguem disponíveis abaixo.`;
    container.append(status);
  }

  function showMapNote(container, message) {
    const note = document.createElement("p");
    note.className = "map-note";
    note.setAttribute("role", "status");
    note.textContent = message;
    container.append(note);
  }

  async function mount(container) {
    if (container.dataset.mapMounted === "true") return;
    container.dataset.mapMounted = "true";
    container.classList.add("map-container");

    const canvas = document.createElement("div");
    canvas.className = "map-canvas";
    canvas.setAttribute("role", "application");
    canvas.setAttribute("aria-label", container.dataset.mapLabel || "Mapa Petify, limitado ao Brasil");
    container.prepend(canvas);

    const loader = document.createElement("p");
    loader.className = "map-loading";
    loader.setAttribute("role", "status");
    loader.textContent = "Carregando mapa…";
    container.append(loader);

    try {
      if (hasGoogleMaps()) {
        // Quando a chave da API do Google Maps está configurada, todos os
        // mapas (exibição e seleção) usam a API oficial. Sem fallback para
        // iframe incorporado nem Leaflet.
        await mountGoogle(container, canvas);
      } else if (container.hasAttribute("data-map-picker")) {
        await mountLeaflet(container, canvas);
      } else {
        await mountGoogleEmbed(container, canvas);
      }
      loader.remove();
    } catch (error) {
      loader.remove();
      canvas.remove();
      showError(container, error);
    }
  }

  async function mountAll() {
    const containers = [...document.querySelectorAll("[data-petify-map]")];
    if (!containers.length) return;
    await Promise.all(containers.map(mount));
  }

  window.PetifyMaps = { mountAll };
})();
