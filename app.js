/* ==========================================================================
   Silver Palace — Engine Bản Đồ Tương Tác Silvernia
   Pan/Zoom mượt, Chuyển tầng Mặt Đất <-> Cống Ngầm, Lưu tiến độ LocalStorage
   ========================================================================== */

(() => {
  const { MAP_SIZE, CATEGORIES, STREETS, DISTRICTS, MARKERS } = window.SILVER_MAP_DATA;
  const STORAGE_KEY = 'silver_palace_vn_map_state_v1';

  const catMap = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));
  const districtMap = Object.fromEntries(DISTRICTS.map((d) => [d.id, d]));

  // Application State
  const state = {
    layer: 'surface', // 'surface' | 'sewer'
    activeCategories: new Set(CATEGORIES.map((c) => c.id)),
    foundIds: new Set(),
    customPins: [],
    hideFound: false,
    showEnglish: true,
    selectedMarkerId: null,
    pinMode: false,
    pendingPinCoords: null,
    searchQuery: '',
    // Viewport transform
    scale: 0.62,
    tx: 0,
    ty: 0,
    minScale: 0.34,
    maxScale: 2.5
  };

  // DOM References
  const el = {
    sidebar: document.getElementById('sidebar'),
    sidebarToggleBtn: document.getElementById('sidebarToggleBtn'),
    closeSidebarMobile: document.getElementById('closeSidebarMobile'),
    layerBtns: document.querySelectorAll('.layer-btn'),
    tabBtns: document.querySelectorAll('.tab-btn'),
    tabPanels: document.querySelectorAll('.tab-panel'),
    globalProgressText: document.getElementById('globalProgressText'),
    globalProgressFill: document.getElementById('globalProgressFill'),
    searchInput: document.getElementById('searchInput'),
    clearSearchBtn: document.getElementById('clearSearchBtn'),
    searchResults: document.getElementById('searchResults'),
    showAllBtn: document.getElementById('showAllBtn'),
    hideAllBtn: document.getElementById('hideAllBtn'),
    hideFoundToggle: document.getElementById('hideFoundToggle'),
    showEnglishToggle: document.getElementById('showEnglishToggle'),
    visibleCountBadge: document.getElementById('visibleCountBadge'),
    categoryList: document.getElementById('categoryList'),
    districtList: document.getElementById('districtList'),
    togglePinModeBtn: document.getElementById('togglePinModeBtn'),
    customPinsList: document.getElementById('customPinsList'),
    exportDataBtn: document.getElementById('exportDataBtn'),
    importDataBtn: document.getElementById('importDataBtn'),
    importFileInput: document.getElementById('importFileInput'),
    resetProgressBtn: document.getElementById('resetProgressBtn'),
    hudLayerTitle: document.getElementById('hudLayerTitle'),
    hudHoverDistrict: document.getElementById('hudHoverDistrict'),
    hudDot: document.querySelector('.hud-dot'),
    pinModeBanner: document.getElementById('pinModeBanner'),
    cancelPinModeBtn: document.getElementById('cancelPinModeBtn'),
    mapViewport: document.getElementById('mapViewport'),
    mapWorld: document.getElementById('mapWorld'),
    svgBackdrop: document.getElementById('svgBackdrop'),
    svgGeography: document.getElementById('svgGeography'),
    svgDistricts: document.getElementById('svgDistricts'),
    svgRoads: document.getElementById('svgRoads'),
    svgDistrictLabels: document.getElementById('svgDistrictLabels'),
    svgCompass: document.getElementById('svgCompass'),
    markerLayer: document.getElementById('markerLayer'),
    coordReadout: document.getElementById('coordReadout'),
    zoomReadout: document.getElementById('zoomReadout'),
    zoomInBtn: document.getElementById('zoomInBtn'),
    zoomOutBtn: document.getElementById('zoomOutBtn'),
    resetViewBtn: document.getElementById('resetViewBtn'),
    quickLayerBtn: document.getElementById('quickLayerBtn'),
    markerCard: document.getElementById('markerCard'),
    closeCardBtn: document.getElementById('closeCardBtn'),
    cardCategoryBadge: document.getElementById('cardCategoryBadge'),
    cardTitleVi: document.getElementById('cardTitleVi'),
    cardTitleEn: document.getElementById('cardTitleEn'),
    cardDistrict: document.getElementById('cardDistrict'),
    cardCoords: document.getElementById('cardCoords'),
    cardDesc: document.getElementById('cardDesc'),
    cardTipBox: document.getElementById('cardTipBox'),
    cardTipText: document.getElementById('cardTipText'),
    cardToggleFoundBtn: document.getElementById('cardToggleFoundBtn'),
    cardJumpLayerBtn: document.getElementById('cardJumpLayerBtn'),
    cardShareBtn: document.getElementById('cardShareBtn'),
    cardDeleteCustomBtn: document.getElementById('cardDeleteCustomBtn'),
    customPinModal: document.getElementById('customPinModal'),
    closePinModalBtn: document.getElementById('closePinModalBtn'),
    cancelCustomPinForm: document.getElementById('cancelCustomPinForm'),
    customPinForm: document.getElementById('customPinForm'),
    customPinCoordsPreview: document.getElementById('customPinCoordsPreview'),
    pinTitleInput: document.getElementById('pinTitleInput'),
    pinCategorySelect: document.getElementById('pinCategorySelect'),
    pinNoteInput: document.getElementById('pinNoteInput'),
    toast: document.getElementById('toast')
  };

  // Vietnamese accent-insensitive normalizer for search
  function normalizeVi(str) {
    return (str || '')
      .toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/đ/g, 'd')
      .trim();
  }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.toast.classList.add('hidden'), 2600);
  }

  function getAllMarkers() {
    return [...MARKERS, ...state.customPins];
  }

  // Persistence
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed.foundIds)) state.foundIds = new Set(parsed.foundIds);
      if (Array.isArray(parsed.customPins)) state.customPins = parsed.customPins;
      if (typeof parsed.hideFound === 'boolean') state.hideFound = parsed.hideFound;
      if (typeof parsed.showEnglish === 'boolean') state.showEnglish = parsed.showEnglish;
    } catch (_) {
      // Ignore malformed local storage
    }
  }

  function saveState() {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          foundIds: [...state.foundIds],
          customPins: state.customPins,
          hideFound: state.hideFound,
          showEnglish: state.showEnglish
        })
      );
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  // =========================================================================
  // SVG Cartographic Map Renderer (Surface Silvernia & Underground Sewers)
  // =========================================================================
  function renderSvgBase() {
    const isSurface = state.layer === 'surface';

    // 1. Backdrop & Vignette
    el.svgBackdrop.innerHTML = `
      <rect width="2400" height="1600" fill="${isSurface ? '#0c1018' : '#081113'}" />
      <rect width="2400" height="1600" fill="url(#${isSurface ? 'draftGrid' : 'sewerGrid'})" />
      <rect x="44" y="44" width="2312" height="1512" fill="none" stroke="${isSurface ? 'rgba(212,175,106,0.22)' : 'rgba(94,234,212,0.22)'}" stroke-width="2" />
      <rect x="54" y="54" width="2292" height="1492" fill="none" stroke="${isSurface ? 'rgba(212,175,106,0.1)' : 'rgba(94,234,212,0.1)'}" stroke-width="1" stroke-dasharray="8 6" />
      <rect width="2400" height="1600" fill="url(#mapVignette)" pointer-events="none" />
    `;

    // 2. Geography (Northern River Bend + Bridges OR Underground Channels)
    if (isSurface) {
      el.svgGeography.innerHTML = `
        <!-- Silvernia Northern River Bend -->
        <path d="M -40 430 C 180 300, 420 215, 760 190 C 1120 165, 1520 170, 1890 220 C 2140 255, 2290 365, 2440 465 L 2440 -40 L -40 -40 Z"
              fill="url(#riverGrad)" stroke="rgba(142,232,255,0.34)" stroke-width="3" />
        <path d="M -40 430 C 180 300, 420 215, 760 190 C 1120 165, 1520 170, 1890 220 C 2140 255, 2290 365, 2440 465 L 2440 -40 L -40 -40 Z"
              fill="url(#waterWaves)" opacity="0.85" />
        <!-- Western Canal Dock Basin -->
        <path d="M -40 430 L 210 335 L 190 560 L 265 690 L 160 850 L -40 850 Z"
              fill="url(#riverGrad)" stroke="rgba(142,232,255,0.24)" stroke-width="2" />
        <!-- River Name Watermark -->
        <text x="1180" y="130" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic"
              font-size="34" letter-spacing="10" fill="rgba(142,232,255,0.28)">SÔNG BẠC · SILVERNIA RIVER</text>
        <!-- City Outer Rim Architectural Contour -->
        <ellipse cx="1250" cy="785" rx="980" ry="635" fill="none" stroke="rgba(212,175,106,0.08)" stroke-width="1.5" stroke-dasharray="10 10" />
      `;
    } else {
      el.svgGeography.innerHTML = `
        <!-- Underground Sewer Water Conduits -->
        <path d="M 160 560 L 2220 560" stroke="url(#sewerChannelGrad)" stroke-width="64" stroke-linecap="round" />
        <path d="M 1150 240 L 1150 1400" stroke="url(#sewerChannelGrad)" stroke-width="64" stroke-linecap="round" />
        <path d="M 560 560 L 1150 960 L 1840 1080" fill="none" stroke="rgba(24,86,82,0.75)" stroke-width="44" stroke-linejoin="round" />
        <path d="M 1790 510 L 1150 960" fill="none" stroke="rgba(24,86,82,0.75)" stroke-width="40" />
        <!-- Central Toroid Subterranean Reservoir Rings -->
        <circle cx="1150" cy="960" r="185" fill="rgba(11,36,44,0.85)" stroke="rgba(94,234,212,0.45)" stroke-width="3" />
        <circle cx="1150" cy="960" r="120" fill="none" stroke="rgba(142,232,255,0.28)" stroke-width="2" stroke-dasharray="8 8" />
        <text x="1200" y="140" text-anchor="middle" font-family="Cormorant Garamond, serif" font-style="italic"
              font-size="34" letter-spacing="8" fill="rgba(94,234,212,0.32)">BẢN VẼ KỸ THUẬT CỐNG NGẦM · UNDERGROUND SEWER SCHEMATIC</text>
      `;
    }

    // 3. District Polygons
    const layerDistricts = DISTRICTS.filter((d) => d.layer === state.layer);
    el.svgDistricts.innerHTML = layerDistricts
      .map(
        (d) => `
      <polygon
        class="district-poly"
        data-district-id="${d.id}"
        points="${d.polygon}"
        fill="${d.fill}"
        stroke="${d.stroke}"
        stroke-width="2.4"
        stroke-linejoin="round"
      />`
      )
      .join('');

    // 4. Arterial Streets / Underground Pipes
    if (isSurface) {
      el.svgRoads.innerHTML = `
        <!-- Morgue Street Artery (North) -->
        <path d="M 270 500 Q 640 430, 940 445 T 1620 420 T 2040 455"
              fill="none" stroke="rgba(212,175,106,0.42)" stroke-width="7" stroke-linecap="round" />
        <path d="M 270 500 Q 640 430, 940 445 T 1620 420 T 2040 455"
              fill="none" stroke="rgba(241,237,228,0.32)" stroke-width="1.5" stroke-dasharray="10 8" />

        <!-- Four Crowns Street (Central Horizontal & Cross) -->
        <path d="M 330 850 Q 820 790, 1250 785 T 1830 810"
              fill="none" stroke="rgba(212,175,106,0.52)" stroke-width="9" stroke-linecap="round" />
        <path d="M 1250 380 L 1250 1320"
              fill="none" stroke="rgba(212,175,106,0.36)" stroke-width="6" />

        <!-- Central Toroid Iconic Ring Road -->
        <circle cx="1250" cy="785" r="118" fill="rgba(14,19,31,0.72)" stroke="rgba(240,211,153,0.75)" stroke-width="5" />
        <circle cx="1250" cy="785" r="76" fill="none" stroke="rgba(142,232,255,0.45)" stroke-width="2" stroke-dasharray="5 5" />
        <circle cx="1250" cy="785" r="26" fill="rgba(142,232,255,0.16)" stroke="rgba(142,232,255,0.8)" stroke-width="2" filter="url(#softGlow)" />

        <!-- Dayfair Way (East Vertical Avenue) -->
        <path d="M 1920 440 Q 1985 780, 1890 1320"
              fill="none" stroke="rgba(212,175,106,0.48)" stroke-width="8" stroke-linecap="round" />

        <!-- Street Banner Callouts -->
        <g font-family="JetBrains Mono, monospace" font-size="13" fill="rgba(240,211,153,0.72)" letter-spacing="2.2">
          <text x="1150" y="422" text-anchor="middle">── PHỐ MORGUE · MORGUE STREET ──</text>
          <text x="860" y="818" text-anchor="middle">PHỐ TỨ VƯƠNG MIỆN · FOUR CROWNS ST.</text>
          <text x="2005" y="1028" text-anchor="middle">ĐẠI LỘ DAYFAIR</text>
        </g>

        <!-- Bridgehead Western Bridges -->
        <g stroke="#d4af6a" stroke-width="5" stroke-linecap="round">
          <line x1="255" y1="315" x2="295" y2="375" />
          <line x1="785" y1="210" x2="805" y2="270" />
          <line x1="1585" y1="215" x2="1585" y2="275" />
        </g>
      `;
    } else {
      el.svgRoads.innerHTML = `
        <g stroke="rgba(94,234,212,0.48)" stroke-width="2.5" stroke-dasharray="10 8" fill="none">
          <path d="M 560 560 L 1150 960 L 1790 510" />
          <path d="M 1150 960 L 1840 1080" />
          <path d="M 560 560 L 1790 510" opacity="0.45" />
        </g>
      `;
    }

    // 5. District Labels
    el.svgDistrictLabels.innerHTML = layerDistricts
      .map((d) => {
        const [cx, cy] = d.labelPos || d.center;
        return `
        <g class="district-label-group" pointer-events="none">
          <text x="${cx}" y="${cy - 6}" text-anchor="middle" font-size="23" class="district-label-vi">${d.nameVi.toUpperCase()}</text>
          ${
            state.showEnglish
              ? `<text x="${cx}" y="${cy + 14}" text-anchor="middle" font-size="12" class="district-label-en">${d.nameEn.toUpperCase()}</text>`
              : ''
          }
        </g>`;
      })
      .join('');

    // 6. Ornate Victorian Compass Rose (Bottom Left of Map Canvas)
    el.svgCompass.innerHTML = `
      <g transform="translate(220, 1370)" opacity="0.72" pointer-events="none">
        <circle cx="0" cy="0" r="72" fill="rgba(10,13,20,0.55)" stroke="${isSurface ? '#d4af6a' : '#5eead4'}" stroke-width="1.4" />
        <circle cx="0" cy="0" r="60" fill="none" stroke="${isSurface ? 'rgba(212,175,106,0.35)' : 'rgba(94,234,212,0.35)'}" stroke-width="1" stroke-dasharray="3 4" />
        <polygon points="0,-64 11,-11 64,0 11,11 0,64 -11,11 -64,0 -11,-11" fill="none" stroke="${isSurface ? '#d4af6a' : '#5eead4'}" stroke-width="1.6" />
        <polygon points="0,-64 11,-11 0,0" fill="${isSurface ? '#d4af6a' : '#5eead4'}" opacity="0.85" />
        <circle cx="0" cy="0" r="5" fill="#8ee8ff" />
        <text x="0" y="-79" text-anchor="middle" font-family="Cormorant Garamond, serif" font-size="18" font-weight="700" fill="#f0d399">BẮC · N</text>
        <text x="0" y="92" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="rgba(241,237,228,0.55)">S</text>
        <text x="84" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="rgba(241,237,228,0.55)">E</text>
        <text x="-84" y="4" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="11" fill="rgba(241,237,228,0.55)">W</text>
      </g>
    `;

    // Bind hover & click on districts
    el.svgDistricts.querySelectorAll('.district-poly').forEach((poly) => {
      const id = poly.dataset.districtId;
      const dist = districtMap[id];
      poly.addEventListener('mouseenter', () => {
        el.hudHoverDistrict.textContent = state.showEnglish
          ? `${dist.nameVi} (${dist.nameEn})`
          : dist.nameVi;
      });
      poly.addEventListener('mouseleave', () => {
        el.hudHoverDistrict.textContent = 'Di chuột để xem quận';
      });
    });
  }

  // =========================================================================
  // Markers Rendering
  // =========================================================================
  function getVisibleMarkers() {
    return getAllMarkers().filter((m) => {
      if (m.layer !== state.layer) return false;
      if (!state.activeCategories.has(m.category)) return false;
      if (state.hideFound && state.foundIds.has(m.id)) return false;
      return true;
    });
  }

  function renderMarkers() {
    const visible = getVisibleMarkers();
    el.visibleCountBadge.textContent = `${visible.length} điểm`;

    const invScale = Math.max(0.62, Math.min(1.35, 1 / Math.sqrt(state.scale)));
    el.markerLayer.style.setProperty('--inv-scale', invScale.toFixed(3));

    const frag = document.createDocumentFragment();
    visible.forEach((m) => {
      const cat = catMap[m.category] || CATEGORIES[0];
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'map-marker';
      if (m.category === 'landmark') btn.classList.add('is-landmark');
      if (state.foundIds.has(m.id)) btn.classList.add('found');
      if (state.selectedMarkerId === m.id) btn.classList.add('selected');

      btn.style.left = `${m.x}px`;
      btn.style.top = `${m.y}px`;
      btn.style.setProperty('--pin-color', cat.color);
      btn.style.color = cat.color;
      btn.dataset.markerId = m.id;
      btn.setAttribute('aria-label', m.titleVi);

      btn.innerHTML = `${cat.svg}<span class="map-marker-tooltip">${escapeHtml(m.titleVi)}</span>`;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        selectMarker(m.id, false);
      });
      frag.appendChild(btn);
    });

    el.markerLayer.innerHTML = '';
    el.markerLayer.appendChild(frag);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  // =========================================================================
  // Sidebar Panels: Categories, 12 Districts, Progress, Custom Pins
  // =========================================================================
  function renderSidebar() {
    // 1. Global Progress (all official markers)
    const total = MARKERS.length;
    const foundCount = MARKERS.filter((m) => state.foundIds.has(m.id)).length;
    const pct = total ? Math.round((foundCount / total) * 100) : 0;
    el.globalProgressText.textContent = `${foundCount} / ${total} (${pct}%)`;
    el.globalProgressFill.style.width = `${pct}%`;

    // 2. Category Filters for current layer
    const layerMarkers = getAllMarkers().filter((m) => m.layer === state.layer);
    el.categoryList.innerHTML = CATEGORIES.map((cat) => {
      const items = layerMarkers.filter((m) => m.category === cat.id);
      const done = items.filter((m) => state.foundIds.has(m.id)).length;
      const active = state.activeCategories.has(cat.id);
      return `
        <div class="cat-item ${active ? '' : 'inactive'}" data-cat="${cat.id}" role="button" tabindex="0">
          <span class="cat-icon-pill" style="color:${cat.color}; background:${cat.bg}; border-color:${cat.color}55">
            ${cat.svg}
          </span>
          <div class="cat-text">
            <span class="cat-name-vi">${cat.nameVi}</span>
            ${state.showEnglish ? `<span class="cat-name-en">${cat.nameEn}</span>` : ''}
          </div>
          <span class="cat-count">${done}/${items.length}</span>
        </div>
      `;
    }).join('');

    el.categoryList.querySelectorAll('.cat-item').forEach((node) => {
      const toggle = () => {
        const cid = node.dataset.cat;
        if (state.activeCategories.has(cid)) state.activeCategories.delete(cid);
        else state.activeCategories.add(cid);
        renderSidebar();
        renderMarkers();
      };
      node.addEventListener('click', toggle);
      node.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          toggle();
        }
      });
    });

    // 3. 12 Quarters & Sewer Progress List
    el.districtList.innerHTML = STREETS.map((street) => {
      const districts = DISTRICTS.filter((d) => d.streetId === street.id);
      const cards = districts
        .map((d) => {
          const items = getAllMarkers().filter((m) => m.districtId === d.id);
          const done = items.filter((m) => state.foundIds.has(m.id)).length;
          const dPct = items.length ? Math.round((done / items.length) * 100) : 0;
          return `
            <button type="button" class="district-card" data-jump-district="${d.id}">
              <div class="district-card-top">
                <div>
                  <span class="district-card-name">${d.nameVi}</span>
                  ${state.showEnglish ? `<span class="district-card-en">(${d.nameEn})</span>` : ''}
                </div>
                <span class="district-card-pct">${done}/${items.length} · ${dPct}%</span>
              </div>
              <div class="mini-progress-track">
                <div class="mini-progress-fill" style="width:${dPct}%"></div>
              </div>
            </button>
          `;
        })
        .join('');

      return `
        <div class="street-group">
          <h3 class="street-group-title">
            <span>${street.nameVi}</span>
            <small>${street.countLabel}</small>
          </h3>
          ${cards}
        </div>
      `;
    }).join('');

    el.districtList.querySelectorAll('[data-jump-district]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dist = districtMap[btn.dataset.jumpDistrict];
        if (!dist) return;
        if (state.layer !== dist.layer) switchLayer(dist.layer, false);
        panToWorldPoint(dist.center[0], dist.center[1], 1.15);
        showToast(`Đã chuyển tới ${dist.nameVi} (${dist.nameEn})`);
        if (window.innerWidth <= 860) el.sidebar.classList.add('collapsed');
      });
    });

    // 4. Custom Pins List
    if (!state.customPins.length) {
      el.customPinsList.innerHTML = `<p class="muted" style="font-size:11.5px;margin:6px 0 0;">Chưa có ghim cá nhân nào. Nhấp chuột phải lên bản đồ để tạo nhanh!</p>`;
    } else {
      el.customPinsList.innerHTML = state.customPins
        .map((pin) => {
          const cat = catMap[pin.category] || CATEGORIES[0];
          const layerLabel = pin.layer === 'surface' ? 'Mặt Đất' : 'Cống Ngầm';
          return `
            <div class="custom-pin-row" data-custom-id="${pin.id}">
              <div>
                <strong style="font-size:12.5px;color:${cat.color}">${escapeHtml(pin.titleVi)}</strong>
                <div class="muted" style="font-size:11px;">${layerLabel} · X:${pin.x} Y:${pin.y}</div>
              </div>
              <span class="muted">→</span>
            </div>
          `;
        })
        .join('');

      el.customPinsList.querySelectorAll('[data-custom-id]').forEach((row) => {
        row.addEventListener('click', () => {
          const pin = state.customPins.find((p) => p.id === row.dataset.customId);
          if (!pin) return;
          if (state.layer !== pin.layer) switchLayer(pin.layer, false);
          selectMarker(pin.id, true);
          if (window.innerWidth <= 860) el.sidebar.classList.add('collapsed');
        });
      });
    }
  }

  // =========================================================================
  // Marker Dossier Card
  // =========================================================================
  function selectMarker(markerId, shouldCenter = true) {
    const marker = getAllMarkers().find((m) => m.id === markerId);
    if (!marker) return;

    state.selectedMarkerId = markerId;
    if (shouldCenter) {
      panToWorldPoint(marker.x, marker.y, Math.max(state.scale, 1.15));
    }

    const cat = catMap[marker.category] || CATEGORIES[0];
    const dist = districtMap[marker.districtId];
    const isFound = state.foundIds.has(marker.id);

    el.cardCategoryBadge.innerHTML = `${cat.svg}<span>${cat.nameVi}</span>`;
    el.cardCategoryBadge.style.color = cat.color;
    el.cardCategoryBadge.style.background = cat.bg;

    el.cardTitleVi.textContent = marker.titleVi;
    el.cardTitleEn.textContent = state.showEnglish && marker.titleEn ? marker.titleEn : '';
    el.cardTitleEn.classList.toggle('hidden', !(state.showEnglish && marker.titleEn));

    el.cardDistrict.textContent = dist
      ? `${dist.nameVi}${state.showEnglish ? ` · ${dist.nameEn}` : ''}`
      : marker.layer === 'surface'
      ? 'Silvernia (Mặt Đất)'
      : 'Hệ Thống Cống Ngầm';

    el.cardCoords.textContent = `X: ${marker.x} · Y: ${marker.y}`;
    el.cardDesc.textContent = marker.descVi || 'Ghim cá nhân do người chơi tự đánh dấu.';

    if (marker.tipVi) {
      el.cardTipBox.classList.remove('hidden');
      el.cardTipText.textContent = marker.tipVi;
    } else {
      el.cardTipBox.classList.add('hidden');
    }

    el.cardToggleFoundBtn.textContent = isFound ? '✓ Đã tìm thấy (Nhấn để bỏ đánh dấu)' : 'Đánh dấu đã tìm thấy';
    el.cardToggleFoundBtn.classList.toggle('is-found', isFound);

    if (marker.targetLayer) {
      el.cardJumpLayerBtn.classList.remove('hidden');
      el.cardJumpLayerBtn.textContent =
        marker.targetLayer === 'sewer' ? '↓ Xuống tầng Cống Ngầm tại đây' : '↑ Lên tầng Mặt Đất tại đây';
    } else {
      el.cardJumpLayerBtn.classList.add('hidden');
    }

    el.cardDeleteCustomBtn.classList.toggle('hidden', !marker.isCustom);
    el.markerCard.classList.remove('hidden');
    renderMarkers();
  }

  function closeMarkerCard() {
    state.selectedMarkerId = null;
    el.markerCard.classList.add('hidden');
    renderMarkers();
  }

  // =========================================================================
  // Layer Switching & Camera Pan/Zoom
  // =========================================================================
  function switchLayer(nextLayer, resetCamera = true) {
    state.layer = nextLayer;
    el.layerBtns.forEach((btn) => {
      const active = btn.dataset.layer === nextLayer;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    el.hudLayerTitle.textContent =
      nextLayer === 'surface' ? 'High Peers · Mặt Đất (12 Quận)' : 'Hệ Thống Cống Ngầm (4 Khu Vực)';
    el.hudDot.classList.toggle('sewer', nextLayer === 'sewer');

    closeMarkerCard();
    renderSvgBase();
    renderSidebar();
    renderMarkers();
    if (resetCamera) fitMapToViewport();
  }

  function applyTransform() {
    el.mapWorld.style.transform = `translate3d(${state.tx}px, ${state.ty}px, 0) scale(${state.scale})`;
    el.zoomReadout.textContent = `${Math.round(state.scale * 100)}%`;
    const invScale = Math.max(0.62, Math.min(1.35, 1 / Math.sqrt(state.scale)));
    el.markerLayer.style.setProperty('--inv-scale', invScale.toFixed(3));
  }

  function fitMapToViewport() {
    const rect = el.mapViewport.getBoundingClientRect();
    const scaleX = rect.width / MAP_SIZE.width;
    const scaleY = rect.height / MAP_SIZE.height;
    state.scale = Math.max(state.minScale, Math.min(0.95, Math.min(scaleX, scaleY) * 0.96));
    state.tx = (rect.width - MAP_SIZE.width * state.scale) / 2;
    state.ty = (rect.height - MAP_SIZE.height * state.scale) / 2;
    applyTransform();
  }

  function panToWorldPoint(wx, wy, targetScale = state.scale) {
    const rect = el.mapViewport.getBoundingClientRect();
    state.scale = Math.max(state.minScale, Math.min(state.maxScale, targetScale));
    state.tx = rect.width / 2 - wx * state.scale;
    state.ty = rect.height / 2 - wy * state.scale;
    applyTransform();
  }

  function zoomAtScreenPoint(clientX, clientY, factor) {
    const rect = el.mapViewport.getBoundingClientRect();
    const sx = clientX - rect.left;
    const sy = clientY - rect.top;

    const prevScale = state.scale;
    const nextScale = Math.max(state.minScale, Math.min(state.maxScale, prevScale * factor));
    if (nextScale === prevScale) return;

    const wx = (sx - state.tx) / prevScale;
    const wy = (sy - state.ty) / prevScale;

    state.scale = nextScale;
    state.tx = sx - wx * nextScale;
    state.ty = sy - wy * nextScale;
    applyTransform();
  }

  function screenToWorld(clientX, clientY) {
    const rect = el.mapViewport.getBoundingClientRect();
    const x = Math.round((clientX - rect.left - state.tx) / state.scale);
    const y = Math.round((clientY - rect.top - state.ty) / state.scale);
    return {
      x: Math.max(0, Math.min(MAP_SIZE.width, x)),
      y: Math.max(0, Math.min(MAP_SIZE.height, y))
    };
  }

  // =========================================================================
  // Pointer, Wheel & Pinch Interactions
  // =========================================================================
  function setupMapInteractions() {
    let isDragging = false;
    let moved = false;
    let startX = 0;
    let startY = 0;
    let startTx = 0;
    let startTy = 0;

    // Touch pinch tracking
    const activePointers = new Map();
    let lastPinchDist = 0;

    el.mapViewport.addEventListener('pointerdown', (e) => {
      if (e.button === 2) return; // Right-click handled by contextmenu
      activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });

      if (activePointers.size === 1) {
        isDragging = true;
        moved = false;
        startX = e.clientX;
        startY = e.clientY;
        startTx = state.tx;
        startTy = state.ty;
        el.mapViewport.classList.add('dragging');
      } else if (activePointers.size === 2) {
        isDragging = false;
        const pts = [...activePointers.values()];
        lastPinchDist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
      }
    });

    window.addEventListener('pointermove', (e) => {
      if (activePointers.has(e.pointerId)) {
        activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
      }

      // Live coordinates readout
      const rect = el.mapViewport.getBoundingClientRect();
      if (e.clientX >= rect.left && e.clientX <= rect.right && e.clientY >= rect.top && e.clientY <= rect.bottom) {
        const w = screenToWorld(e.clientX, e.clientY);
        el.coordReadout.textContent = `X: ${w.x} · Y: ${w.y}`;
      }

      if (activePointers.size === 2) {
        const pts = [...activePointers.values()];
        const dist = Math.hypot(pts[0].x - pts[1].x, pts[0].y - pts[1].y);
        if (lastPinchDist > 0) {
          const midX = (pts[0].x + pts[1].x) / 2;
          const midY = (pts[0].y + pts[1].y) / 2;
          zoomAtScreenPoint(midX, midY, dist / lastPinchDist);
        }
        lastPinchDist = dist;
        return;
      }

      if (!isDragging) return;
      const dx = e.clientX - startX;
      const dy = e.clientY - startY;
      if (Math.abs(dx) > 4 || Math.abs(dy) > 4) moved = true;
      state.tx = startTx + dx;
      state.ty = startTy + dy;
      applyTransform();
    });

    const endPointer = (e) => {
      activePointers.delete(e.pointerId);
      if (activePointers.size < 2) lastPinchDist = 0;

      if (isDragging) {
        isDragging = false;
        el.mapViewport.classList.remove('dragging');
        if (!moved && state.pinMode && e.target.closest('#mapViewport') && !e.target.closest('.map-marker')) {
          const pos = screenToWorld(e.clientX, e.clientY);
          openCustomPinModal(pos.x, pos.y);
        }
      }
    };

    window.addEventListener('pointerup', endPointer);
    window.addEventListener('pointercancel', endPointer);

    // Wheel zoom centered at cursor
    el.mapViewport.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        const factor = e.deltaY < 0 ? 1.14 : 1 / 1.14;
        zoomAtScreenPoint(e.clientX, e.clientY, factor);
      },
      { passive: false }
    );

    // Right-click to drop custom detective pin
    el.mapViewport.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      const pos = screenToWorld(e.clientX, e.clientY);
      openCustomPinModal(pos.x, pos.y);
    });
  }

  // =========================================================================
  // Custom Pin Modal
  // =========================================================================
  function setPinMode(enabled) {
    state.pinMode = enabled;
    el.mapViewport.classList.toggle('pin-mode', enabled);
    el.pinModeBanner.classList.toggle('hidden', !enabled);
    el.togglePinModeBtn.textContent = enabled
      ? 'Đang bật chế độ đặt ghim (Nhấn để hủy)'
      : '+ Bật chế độ đặt ghim trên bản đồ';
  }

  function openCustomPinModal(x, y) {
    state.pendingPinCoords = { x, y };
    el.customPinCoordsPreview.textContent = `Tầng: ${state.layer === 'surface' ? 'Mặt Đất' : 'Cống Ngầm'} · Tọa độ X: ${x}, Y: ${y}`;
    el.pinTitleInput.value = '';
    el.pinNoteInput.value = '';
    el.customPinModal.classList.remove('hidden');
    setTimeout(() => el.pinTitleInput.focus(), 40);
  }

  function closeCustomPinModal() {
    el.customPinModal.classList.add('hidden');
    state.pendingPinCoords = null;
  }

  // =========================================================================
  // Search & URL Deep-Link Sharing
  // =========================================================================
  function handleSearch() {
    const q = normalizeVi(el.searchInput.value);
    state.searchQuery = q;
    el.clearSearchBtn.classList.toggle('hidden', !q);

    if (!q) {
      el.searchResults.classList.add('hidden');
      el.searchResults.innerHTML = '';
      return;
    }

    const matches = getAllMarkers()
      .filter((m) => {
        const dist = districtMap[m.districtId];
        const cat = catMap[m.category];
        const haystack = normalizeVi(
          `${m.titleVi} ${m.titleEn || ''} ${m.descVi || ''} ${dist ? dist.nameVi + ' ' + dist.nameEn : ''} ${cat ? cat.nameVi + ' ' + cat.nameEn : ''}`
        );
        return haystack.includes(q);
      })
      .slice(0, 14);

    if (!matches.length) {
      el.searchResults.innerHTML = `<div class="muted" style="padding:10px;font-size:12px;">Không tìm thấy điểm nào khớp với "${escapeHtml(el.searchInput.value)}".</div>`;
    } else {
      el.searchResults.innerHTML = matches
        .map((m) => {
          const cat = catMap[m.category] || CATEGORIES[0];
          const dist = districtMap[m.districtId];
          return `
            <button type="button" class="search-result-item" data-search-id="${m.id}">
              <div>
                <strong>${escapeHtml(m.titleVi)}</strong>
                <small>${dist ? dist.nameVi : m.layer} · ${cat.nameVi}</small>
              </div>
              <span style="color:${cat.color};font-size:11px;">Đi tới →</span>
            </button>
          `;
        })
        .join('');

      el.searchResults.querySelectorAll('[data-search-id]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const m = getAllMarkers().find((item) => item.id === btn.dataset.searchId);
          if (!m) return;
          if (!state.activeCategories.has(m.category)) state.activeCategories.add(m.category);
          if (state.hideFound && state.foundIds.has(m.id)) {
            state.hideFound = false;
            el.hideFoundToggle.checked = false;
          }
          if (state.layer !== m.layer) switchLayer(m.layer, false);
          renderSidebar();
          selectMarker(m.id, true);
          el.searchResults.classList.add('hidden');
          if (window.innerWidth <= 860) el.sidebar.classList.add('collapsed');
        });
      });
    }

    el.searchResults.classList.remove('hidden');
  }

  function applyHashLink() {
    const hash = window.location.hash.replace(/^#/, '');
    if (!hash) return false;
    const params = new URLSearchParams(hash);
    const pinId = params.get('pin');
    const layer = params.get('layer');
    const x = Number(params.get('x'));
    const y = Number(params.get('y'));

    if (pinId) {
      const m = getAllMarkers().find((item) => item.id === pinId);
      if (m) {
        switchLayer(m.layer, false);
        selectMarker(m.id, true);
        return true;
      }
    }
    if (layer === 'surface' || layer === 'sewer') {
      switchLayer(layer, false);
      if (!Number.isNaN(x) && !Number.isNaN(y) && x > 0 && y > 0) {
        panToWorldPoint(x, y, 1.25);
        return true;
      }
    }
    return false;
  }

  // =========================================================================
  // Event Bindings & Bootstrap
  // =========================================================================
  function bindEvents() {
    // Sidebar toggle
    el.sidebarToggleBtn.addEventListener('click', () => el.sidebar.classList.toggle('collapsed'));
    el.closeSidebarMobile.addEventListener('click', () => el.sidebar.classList.add('collapsed'));

    // Layer switch buttons
    el.layerBtns.forEach((btn) => {
      btn.addEventListener('click', () => switchLayer(btn.dataset.layer, true));
    });
    el.quickLayerBtn.addEventListener('click', () => {
      switchLayer(state.layer === 'surface' ? 'sewer' : 'surface', true);
    });

    // Sidebar tabs
    el.tabBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        el.tabBtns.forEach((b) => {
          b.classList.toggle('active', b === btn);
          b.setAttribute('aria-selected', String(b === btn));
        });
        el.tabPanels.forEach((p) => p.classList.toggle('active', p.id === `tab-${btn.dataset.tab}`));
      });
    });

    // Search
    el.searchInput.addEventListener('input', handleSearch);
    el.clearSearchBtn.addEventListener('click', () => {
      el.searchInput.value = '';
      handleSearch();
      el.searchInput.focus();
    });

    // Category quick actions
    el.showAllBtn.addEventListener('click', () => {
      CATEGORIES.forEach((c) => state.activeCategories.add(c.id));
      renderSidebar();
      renderMarkers();
    });
    el.hideAllBtn.addEventListener('click', () => {
      state.activeCategories.clear();
      renderSidebar();
      renderMarkers();
    });
    el.hideFoundToggle.addEventListener('change', () => {
      state.hideFound = el.hideFoundToggle.checked;
      saveState();
      renderMarkers();
    });
    el.showEnglishToggle.addEventListener('change', () => {
      state.showEnglish = el.showEnglishToggle.checked;
      saveState();
      renderSvgBase();
      renderSidebar();
      if (state.selectedMarkerId) selectMarker(state.selectedMarkerId, false);
    });

    // Zoom & Reset controls
    el.zoomInBtn.addEventListener('click', () => {
      const r = el.mapViewport.getBoundingClientRect();
      zoomAtScreenPoint(r.left + r.width / 2, r.top + r.height / 2, 1.25);
    });
    el.zoomOutBtn.addEventListener('click', () => {
      const r = el.mapViewport.getBoundingClientRect();
      zoomAtScreenPoint(r.left + r.width / 2, r.top + r.height / 2, 1 / 1.25);
    });
    el.resetViewBtn.addEventListener('click', fitMapToViewport);

    // Marker Detail Card actions
    el.closeCardBtn.addEventListener('click', closeMarkerCard);
    el.cardToggleFoundBtn.addEventListener('click', () => {
      if (!state.selectedMarkerId) return;
      if (state.foundIds.has(state.selectedMarkerId)) {
        state.foundIds.delete(state.selectedMarkerId);
        showToast('Đã bỏ đánh dấu điểm này.');
      } else {
        state.foundIds.add(state.selectedMarkerId);
        showToast('Đã đánh dấu hoàn thành!');
      }
      saveState();
      renderSidebar();
      selectMarker(state.selectedMarkerId, false);
    });

    el.cardJumpLayerBtn.addEventListener('click', () => {
      const m = getAllMarkers().find((item) => item.id === state.selectedMarkerId);
      if (!m || !m.targetLayer) return;
      switchLayer(m.targetLayer, false);
      panToWorldPoint(m.targetX || 1200, m.targetY || 800, 1.15);
      showToast(m.targetLayer === 'sewer' ? 'Đã xuống tầng Cống Ngầm' : 'Đã trở lại tầng Mặt Đất');
    });

    el.cardShareBtn.addEventListener('click', () => {
      const m = getAllMarkers().find((item) => item.id === state.selectedMarkerId);
      if (!m) return;
      const hash = `#pin=${encodeURIComponent(m.id)}&layer=${m.layer}&x=${m.x}&y=${m.y}`;
      const shareUrl = `${window.location.origin}${window.location.pathname}${hash}`;
      window.history.replaceState(null, '', hash);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(shareUrl).then(
          () => showToast('Đã sao chép liên kết tọa độ!'),
          () => showToast('Đã cập nhật liên kết trên thanh địa chỉ.')
        );
      } else {
        showToast('Đã cập nhật liên kết trên thanh địa chỉ.');
      }
    });

    el.cardDeleteCustomBtn.addEventListener('click', () => {
      if (!state.selectedMarkerId) return;
      state.customPins = state.customPins.filter((p) => p.id !== state.selectedMarkerId);
      state.foundIds.delete(state.selectedMarkerId);
      saveState();
      closeMarkerCard();
      renderSidebar();
      renderMarkers();
      showToast('Đã xóa ghim cá nhân.');
    });

    // Custom Pin mode & modal
    el.togglePinModeBtn.addEventListener('click', () => setPinMode(!state.pinMode));
    el.cancelPinModeBtn.addEventListener('click', () => setPinMode(false));
    el.closePinModalBtn.addEventListener('click', closeCustomPinModal);
    el.cancelCustomPinForm.addEventListener('click', closeCustomPinModal);

    el.customPinForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!state.pendingPinCoords) return;
      const titleVi = el.pinTitleInput.value.trim();
      if (!titleVi) return;
      const newPin = {
        id: `custom-${Date.now()}`,
        isCustom: true,
        layer: state.layer,
        districtId: findNearestDistrictId(state.pendingPinCoords.x, state.pendingPinCoords.y, state.layer),
        category: el.pinCategorySelect.value,
        x: state.pendingPinCoords.x,
        y: state.pendingPinCoords.y,
        titleVi,
        titleEn: 'Custom Pin',
        descVi: el.pinNoteInput.value.trim() || 'Ghim cá nhân được tạo bởi người chơi.'
      };
      state.customPins.push(newPin);
      if (!state.activeCategories.has(newPin.category)) state.activeCategories.add(newPin.category);
      saveState();
      closeCustomPinModal();
      setPinMode(false);
      renderSidebar();
      selectMarker(newPin.id, false);
      showToast('Đã lưu ghim cá nhân lên bản đồ!');
    });

    // Export / Import / Reset
    el.exportDataBtn.addEventListener('click', () => {
      const payload = {
        app: 'silver-palace-map-vn',
        exportedAt: new Date().toISOString(),
        foundIds: [...state.foundIds],
        customPins: state.customPins
      };
      const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'silver-palace-vn-progress.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Đã tải xuống file sao lưu tiến độ (.json)');
    });

    el.importDataBtn.addEventListener('click', () => el.importFileInput.click());
    el.importFileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed.foundIds)) state.foundIds = new Set(parsed.foundIds);
          if (Array.isArray(parsed.customPins)) state.customPins = parsed.customPins;
          saveState();
          renderSidebar();
          renderMarkers();
          showToast('Đã nhập dữ liệu tiến độ thành công!');
        } catch (_) {
          showToast('File JSON không hợp lệ.');
        }
      };
      reader.readAsText(file);
      e.target.value = '';
    });

    el.resetProgressBtn.addEventListener('click', () => {
      if (!window.confirm('Bạn có chắc muốn xóa toàn bộ dấu tích đã tìm và ghim cá nhân?')) return;
      state.foundIds.clear();
      state.customPins = [];
      saveState();
      closeMarkerCard();
      renderSidebar();
      renderMarkers();
      showToast('Đã đặt lại toàn bộ tiến độ khám phá.');
    });

    // Keyboard shortcuts
    window.addEventListener('keydown', (e) => {
      if (e.target.matches('input, textarea, select')) return;
      if (e.key === 'Escape') {
        closeCustomPinModal();
        setPinMode(false);
        closeMarkerCard();
      } else if (e.key === ' ') {
        e.preventDefault();
        fitMapToViewport();
      } else if (e.key === '+' || e.key === '=') {
        el.zoomInBtn.click();
      } else if (e.key === '-') {
        el.zoomOutBtn.click();
      } else if (e.key.toLowerCase() === 'l') {
        el.quickLayerBtn.click();
      }
    });

    window.addEventListener('resize', () => applyTransform());
  }

  function findNearestDistrictId(x, y, layer) {
    let best = null;
    let minDist = Infinity;
    DISTRICTS.filter((d) => d.layer === layer).forEach((d) => {
      const dist = Math.hypot(d.center[0] - x, d.center[1] - y);
      if (dist < minDist) {
        minDist = dist;
        best = d.id;
      }
    });
    return best;
  }

  function init() {
    loadState();
    el.hideFoundToggle.checked = state.hideFound;
    el.showEnglishToggle.checked = state.showEnglish;

    // Populate custom pin category select
    el.pinCategorySelect.innerHTML = CATEGORIES.map(
      (c) => `<option value="${c.id}">${c.nameVi} (${c.nameEn})</option>`
    ).join('');

    // Collapse sidebar automatically on narrow screens
    if (window.innerWidth <= 860) {
      el.sidebar.classList.add('collapsed');
    }

    renderSvgBase();
    renderSidebar();
    renderMarkers();
    setupMapInteractions();
    bindEvents();

    if (!applyHashLink()) {
      fitMapToViewport();
    }
  }

  init();
})();
