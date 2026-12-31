/**
 * VITA DREAM: RULE TO VISUAL — SMART POSTER GENERATOR WEB APP
 * Interactive Showcase, Live Reusable Sandbox, Copy-Ready Vita Dream Spec & QA Matrix
 */
(function () {
  'use strict';

  const CONFIG = window.VITA_WORKFLOW_CONFIG;
  const ENGINE = window.VitaPosterEngine;

  if (!CONFIG || !ENGINE) {
    console.error('VitaPosterEngine or VITA_WORKFLOW_CONFIG missing.');
    return;
  }

  // Inject locked 1600x2000 poster template CSS once into <head>
  (function injectPosterStyles() {
    const style = document.createElement('style');
    style.id = 'vita-poster-engine-css';
    style.textContent = ENGINE.getPosterStylesCSS();
    document.head.appendChild(style);
  })();

  const SYSTEM_PROMPT_TEXT = `Bạn là Chuyên gia Truyền thông Thị giác & Thiết kế Hệ thống Nội quy Doanh nghiệp của Vita Dream (Template: VITA-R2V-4x5-v1.0).

NHIỆM VỤ:
Nhận Input Brief gồm {Brand, Rule, Audience, Context} và chuyển hóa thành dữ liệu cấu trúc JSON theo nguyên tắc:
"Một quy tắc – Một hình ảnh – Một thông điệp" — giúp người xem hiểu trong 3–5 giây.

RÀNG BUỘC BẮT BUỘC:
1. Phân loại chính xác \`ruleType\`: "PROHIBITION" (Cấm/Không), "MANDATORY" (Bắt buộc/An toàn), hoặc "ETIQUETTE" (Văn minh/Ưu tiên).
2. \`headline\`: Viết IN HOA, súc tích 4–7 từ (tối đa 8 từ), truyền tải chính xác 100% ý nghĩa gốc, không tự ý thay đổi nội dung quy định, không sai chính tả tiếng Việt.
3. \`submessage\`: Đúng 1 câu tiếng Việt ngắn gọn (10–18 từ), tự nhiên, dễ hiểu từ xa, chuẩn chính tả tuyệt đối.
4. \`iconKey\`: Chọn 1 biểu tượng trực quan tương ứng hành động chính.
5. \`visualVariables\`: Mô tả 1 hình ảnh chính duy nhất (bằng tiếng Anh chuẩn cho mô hình tạo ảnh):
   - HERO_SCENE_ACTION: 1 chủ thể / tình huống rõ ràng nhất đại diện cho quy định.
   - VISUAL_RULE_CUE: Tín hiệu thị giác trực quan (vòng tròn cấm đỏ 3D tối giản nếu PROHIBITION; điểm sáng bảo hộ/ưu tiên nếu MANDATORY/ETIQUETTE).
   - ENVIRONMENT_BACKDROP: Không gian sạch, tối giản đúng Context.
   - TUYỆT ĐỐI không yêu cầu vẽ chữ, con số hay logo trong hình minh họa.

Trả về duy nhất JSON hợp lệ theo schema chuẩn của Template VITA-R2V-4x5-v1.0.`;

  const LIVE_PRESETS = {
    vinmec: {
      brandSelect: 'custom',
      customName: 'VINMEC',
      customTagline: 'Chăm sóc bằng tài năng, y đức và sự thấu cảm',
      primary: '#0F766E',
      dark: '#0B2729',
      accent: '#14B8A6',
      rule: 'Giữ trật tự và đi nhẹ nói khẽ tại khu vực khám bệnh.',
      audience: 'Bệnh nhân và người nhà đến thăm khám',
      context: 'KHOA KHÁM BỆNH',
      visualSrc: 'assets/visuals/01-vinbus-quiet.png'
    },
    vinschool: {
      brandSelect: 'custom',
      customName: 'VINSCHOOL',
      customTagline: 'Ươm mầm tinh hoa · Môi trường học đường văn minh',
      primary: '#B91C1C',
      dark: '#1E293B',
      accent: '#F59E0B',
      rule: 'Bắt buộc đội mũ bảo hiểm khi di chuyển bằng xe máy vào cổng trường.',
      audience: 'Phụ huynh và học sinh Vinschool',
      context: 'CỔNG TRƯỜNG HỌC',
      visualSrc: 'assets/visuals/04-vinfast-hard-hat.png'
    },
    vinpearl: {
      brandSelect: 'custom',
      customName: 'VINPEARL',
      customTagline: 'Trải nghiệm nghỉ dưỡng đẳng cấp · Xanh sạch văn minh',
      primary: '#0369A1',
      dark: '#0C2D48',
      accent: '#F59E0B',
      rule: 'Không mang đồ thủy tinh ra khu vực bãi biển và hồ bơi nghỉ dưỡng.',
      audience: 'Du khách và gia đình lưu trú tại Vinpearl',
      context: 'BÃI BIỂN & HỒ BƠI',
      visualSrc: 'assets/visuals/09-vinhomes-no-glass.png'
    }
  };

  const state = {
    galleryView: 'grouped',
    brandFilter: 'all',
    activeSpec: 'system-prompt',
    customLogoDataUrl: '',
    customVisualDataUrl: '',
    manualOverride: false,
    currentLivePayload: null,
    currentModalBrief: null
  };

  const els = {};

  function cacheDom() {
    [
      'workflowTrack',
      'brandFilterBar',
      'posterGalleryRoot',
      'genBrandSelect',
      'customBrandFields',
      'customBrandName',
      'customBrandTagline',
      'customPrimaryColor',
      'customDarkColor',
      'customAccentColor',
      'customLogoUpload',
      'genRuleInput',
      'genAudienceInput',
      'genContextInput',
      'genRuleType',
      'genIconSelect',
      'genHeadlineInput',
      'headlineWordCounter',
      'genSubmessageInput',
      'liveVisualPromptOutput',
      'copyLivePromptBtn',
      'genVisualUpload',
      'clearCustomVisualBtn',
      'livePosterStage',
      'livePosterMount',
      'exportLivePosterBtn',
      'specPanelTitle',
      'specCodeBlock',
      'copySpecBtn',
      'qualitySummaryGrid',
      'qualityTableBody',
      'inspectorModal',
      'closeModalBtn',
      'modalPosterImg',
      'modalDownloadBtn',
      'modalLoadToGenBtn',
      'modalHeaderTags',
      'modalTitle',
      'modalSub',
      'modalInputGrid',
      'modalAnalysisGrid',
      'modalCopyPromptBtn',
      'modalRawVisualImg',
      'modalPromptText',
      'modalScoresGrid',
      'toastEl'
    ].forEach((id) => {
      els[id] = document.getElementById(id);
    });
  }

  let toastTimer = null;
  function showToast(msg) {
    if (!els.toastEl) return;
    els.toastEl.textContent = msg;
    els.toastEl.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toastEl.classList.add('hidden'), 2600);
  }

  async function copyToClipboard(text, okMsg) {
    try {
      await navigator.clipboard.writeText(text);
      showToast(okMsg || 'Đã sao chép vào bộ nhớ tạm!');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      showToast(okMsg || 'Đã sao chép vào bộ nhớ tạm!');
    }
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function hexToRgba(hex, alpha) {
    const clean = String(hex || '#1464F4').replace('#', '');
    if (clean.length !== 6) return `rgba(20,100,244,${alpha})`;
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  /* ------------------------------------------------------------------------
     SECTION 1: 4-STAGE WORKFLOW TRACK
     ------------------------------------------------------------------------ */
  function renderWorkflowTrack() {
    if (!els.workflowTrack) return;
    els.workflowTrack.innerHTML = CONFIG.workflowStages
      .map((stage, idx) => {
        const chips = stage.inputs || stage.outputs || [stage.masterPromptId || stage.layoutGridId];
        return `
          <article class="wf-card">
            <div class="wf-top">
              <span class="wf-num">${escapeHtml(stage.code)}</span>
              ${idx < CONFIG.workflowStages.length - 1 ? '<span class="wf-arrow">→</span>' : '<span class="wf-arrow">✓</span>'}
            </div>
            <h3>${escapeHtml(stage.name)}</h3>
            <div class="wf-label-vi">${escapeHtml(stage.labelVi)}</div>
            <p>${escapeHtml(stage.description)}</p>
            <div class="wf-chips">
              ${chips.map((c) => `<span class="wf-chip">${escapeHtml(c)}</span>`).join('')}
            </div>
          </article>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     SECTION 2: 9 TEST POSTERS BY BRAND & MATRIX VIEW
     ------------------------------------------------------------------------ */
  function renderPosterCard(brief, index) {
    const brand = CONFIG.brands[brief.brandId];
    const typeLabel =
      brief.analysis.ruleType === 'PROHIBITION'
        ? 'QUY ĐỊNH CẤM'
        : brief.analysis.ruleType === 'MANDATORY'
          ? 'BẮT BUỘC'
          : 'VĂN MINH';
    const delayMs = Math.min((index || 0) * 40, 240);

    return `
      <article class="poster-card is-entering" style="animation-delay:${delayMs}ms" data-brief-id="${escapeHtml(brief.id)}">
        <button type="button" class="poster-thumb-btn" data-open-brief="${escapeHtml(brief.id)}" aria-label="Xem chi tiết poster ${escapeHtml(brief.analysis.headline)}">
          <img src="${escapeHtml(brief.posterOutput)}" alt="Poster ${escapeHtml(brand.displayName)} — ${escapeHtml(brief.analysis.headline)}" loading="lazy" />
          <span class="poster-hover-cta">Soi Workflow 4 bước &amp; QA →</span>
        </button>
        <div class="poster-card-meta">
          <div class="poster-card-top">
            <span class="code-pill">${escapeHtml(brief.code)} · ${escapeHtml(brand.displayName)}</span>
            <span class="type-pill type-${escapeHtml(brief.analysis.ruleType)}">${escapeHtml(typeLabel)}</span>
          </div>
          <h4>${escapeHtml(brief.analysis.headline)}</h4>
          <p class="poster-card-rule"><strong>Brief gốc:</strong> ${escapeHtml(brief.input.rule)}</p>
          <div class="poster-card-actions">
            <button type="button" class="text-link-btn" data-open-brief="${escapeHtml(brief.id)}">Xem Pipeline &amp; Prompt</button>
            <a class="text-link-btn" href="${escapeHtml(brief.posterOutput)}" download>Tải PNG 4:5 ↓</a>
          </div>
        </div>
      </article>`;
  }

  function renderGallery() {
    if (!els.posterGalleryRoot) return;
    const brandIds =
      state.brandFilter === 'all' ? ['vinbus', 'vinfast', 'vinhomes'] : [state.brandFilter];

    if (state.galleryView === 'matrix') {
      const briefs = CONFIG.briefs.filter((b) => brandIds.includes(b.brandId));
      els.posterGalleryRoot.innerHTML = `<div class="poster-grid-3">${briefs.map(renderPosterCard).join('')}</div>`;
      return;
    }

    const brandLabels = {
      vinbus: 'BRAND 1 — VinBus | XE BUÝT',
      vinfast: 'BRAND 2 — VINFAST | NHÀ MÁY',
      vinhomes: 'BRAND 3 — VINHOMES | HỒ BƠI'
    };

    els.posterGalleryRoot.innerHTML = brandIds
      .map((brandId) => {
        const brand = CONFIG.brands[brandId];
        const briefs = CONFIG.briefs.filter((b) => b.brandId === brandId);
        return `
          <div class="brand-group" data-brand-group="${brandId}">
            <div class="brand-group-header">
              <div class="brand-group-title">
                <span class="brand-swatch-bar" style="background:linear-gradient(180deg, ${brand.colors.primary}, ${brand.colors.accent})"></span>
                <div>
                  <h3>${escapeHtml(brandLabels[brandId])}</h3>
                  <p>${escapeHtml(brand.contextFull)} · Đối tượng: ${escapeHtml(brand.defaultAudience)}</p>
                </div>
              </div>
              <div class="brand-palette-dots">
                <span class="swatch-chip"><i style="background:${brand.colors.primary}"></i>${brand.colors.primary}</span>
                <span class="swatch-chip"><i style="background:${brand.colors.dark}"></i>${brand.colors.dark}</span>
                <span class="swatch-chip"><i style="background:${brand.colors.accent}"></i>${brand.colors.accent}</span>
              </div>
            </div>
            <div class="poster-grid-3">
              ${briefs.map(renderPosterCard).join('')}
            </div>
          </div>`;
      })
      .join('');
  }

  function setupGalleryControls() {
    document.querySelectorAll('.switch-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        state.galleryView = btn.dataset.view;
        document.querySelectorAll('.switch-btn').forEach((b) => {
          const active = b === btn;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        renderGallery();
      });
    });

    if (els.brandFilterBar) {
      els.brandFilterBar.querySelectorAll('.filter-pill').forEach((pill) => {
        pill.addEventListener('click', () => {
          state.brandFilter = pill.dataset.brand;
          els.brandFilterBar
            .querySelectorAll('.filter-pill')
            .forEach((p) => p.classList.toggle('active', p === pill));
          renderGallery();
        });
      });
    }

    document.addEventListener('click', (e) => {
      const trigger = e.target.closest('[data-open-brief]');
      if (trigger) {
        openInspectorModal(trigger.dataset.openBrief);
      }
    });
  }

  /* ------------------------------------------------------------------------
     SECTION 3: LIVE SMART POSTER GENERATOR SANDBOX
     ------------------------------------------------------------------------ */
  function buildLiveBrandObject() {
    const selected = els.genBrandSelect.value;
    if (selected !== 'custom' && CONFIG.brands[selected]) {
      return {
        ...CONFIG.brands[selected],
        customLogoDataUrl: state.customLogoDataUrl || ''
      };
    }

    const name = (els.customBrandName.value || 'BRAND').trim();
    const primary = els.customPrimaryColor.value || '#0F766E';
    const dark = els.customDarkColor.value || '#0B2729';
    const accent = els.customAccentColor.value || '#14B8A6';
    const context = (els.genContextInput.value || 'KHÔNG GIAN CHUNG').trim().toUpperCase();

    return {
      id: 'custom',
      name: name.toUpperCase(),
      displayName: name.toUpperCase(),
      sector: context,
      defaultAudience: els.genAudienceInput.value || 'Khách hàng và nhân sự',
      tagline: els.customBrandTagline.value || `${name.toUpperCase()} • Một quy tắc – Một hình ảnh – Một thông điệp`,
      wordmarkStyle: 'custom',
      customLogoDataUrl: state.customLogoDataUrl || '',
      colors: {
        primary,
        primaryDeep: dark,
        dark,
        accent,
        surface: '#FFFFFF',
        canvasTint: hexToRgba(primary, 0.05),
        soft: hexToRgba(primary, 0.1),
        border: hexToRgba(primary, 0.28),
        mutedText: '#475569'
      },
      visualPalettePrompt: `${name} primary (${primary}), deep contrast (${dark}), refined accent (${accent}), and clean studio white`
    };
  }

  function updateHeadlineCounter(text) {
    const count = String(text || '').trim().split(/\s+/).filter(Boolean).length;
    if (!els.headlineWordCounter) return;
    els.headlineWordCounter.textContent = `${count}/8 từ`;
    els.headlineWordCounter.classList.toggle('warn', count === 0 || count > 8);
  }

  function scaleLivePoster() {
    if (!els.livePosterStage || !els.livePosterMount) return;
    const width = els.livePosterStage.getBoundingClientRect().width;
    if (width > 0) {
      const scale = width / 1600;
      els.livePosterMount.style.transform = `scale(${scale})`;
    }
  }

  function syncGenerator({ reanalyze = true } = {}) {
    const brand = buildLiveBrandObject();
    const input = {
      brand: brand.displayName,
      rule: els.genRuleInput.value.trim(),
      audience: els.genAudienceInput.value.trim(),
      context: els.genContextInput.value.trim() || brand.sector
    };

    const analyzed = ENGINE.analyzeCustomBrief(input, brand);

    if (reanalyze) {
      els.genRuleType.value = analyzed.ruleType;
      els.genIconSelect.value = analyzed.iconKey;
      els.genHeadlineInput.value = analyzed.headline;
      els.genSubmessageInput.value = analyzed.submessage;
    }

    const analysis = {
      ...analyzed,
      ruleType: els.genRuleType.value,
      iconKey: els.genIconSelect.value,
      headline: els.genHeadlineInput.value.trim() || analyzed.headline,
      submessage: els.genSubmessageInput.value.trim() || analyzed.submessage
    };

    updateHeadlineCounter(analysis.headline);
    const fullPrompt = ENGINE.buildVisualPrompt(analysis.visualVariables, brand);
    els.liveVisualPromptOutput.textContent = fullPrompt;

    const payload = {
      brand,
      analysis,
      contextBadge: input.context || brand.sector,
      code: brand.id === 'custom' ? 'LIVE-01' : `${brand.id.slice(0, 2).toUpperCase()}-LIVE`,
      imageSrc: state.customVisualDataUrl || ''
    };
    state.currentLivePayload = payload;

    els.livePosterMount.innerHTML = ENGINE.renderPosterHTML(payload);
    requestAnimationFrame(scaleLivePoster);
  }

  async function exportLivePosterPng() {
    if (!state.currentLivePayload) return;
    const payload = state.currentLivePayload;
    showToast('Đang xuất Poster 1600×2000 (4:5) PNG...');

    // Resolve image to dataURL if it's a relative asset path so SVG foreignObject stays taint-free
    let safeImageSrc = payload.imageSrc || '';
    if (safeImageSrc && !safeImageSrc.startsWith('data:')) {
      try {
        safeImageSrc = await imageUrlToDataUrl(safeImageSrc);
      } catch {
        safeImageSrc = '';
      }
    }

    const html = ENGINE.renderPosterHTML({ ...payload, imageSrc: safeImageSrc });
    const css = ENGINE.getPosterStylesCSS();
    const xhtml = `<div xmlns="http://www.w3.org/1999/xhtml"><style>${css}</style>${html}</div>`;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="2000"><foreignObject width="100%" height="100%">${xhtml}</foreignObject></svg>`;

    try {
      const svgBlob = new Blob([svg], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(svgBlob);
      const img = await loadImageElement(url);
      const canvas = document.createElement('canvas');
      canvas.width = 1600;
      canvas.height = 2000;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, 1600, 2000);
      ctx.drawImage(img, 0, 0, 1600, 2000);
      URL.revokeObjectURL(url);

      const pngUrl = canvas.toDataURL('image/png');
      const a = document.createElement('a');
      const slug = (payload.brand.displayName || 'poster').toLowerCase().replace(/[^a-z0-9]+/g, '-');
      a.href = pngUrl;
      a.download = `vita-dream-${slug}-4x5.png`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      showToast('Đã tải xuống Poster PNG 1600×2000 (4:5)!');
    } catch (err) {
      console.error(err);
      showToast('Mở qua localhost để xuất PNG với ảnh cục bộ, hoặc tải ảnh trực tiếp vào khung.');
    }
  }

  function loadImageElement(src) {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  }

  async function imageUrlToDataUrl(url) {
    const res = await fetch(url);
    const blob = await res.blob();
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
  }

  function setupLiveStudio() {
    els.genBrandSelect.addEventListener('change', () => {
      const isCustom = els.genBrandSelect.value === 'custom';
      els.customBrandFields.classList.toggle('hidden', !isCustom);
      if (!isCustom && CONFIG.brands[els.genBrandSelect.value]) {
        const b = CONFIG.brands[els.genBrandSelect.value];
        els.genContextInput.value = b.sector;
        els.genAudienceInput.value = b.defaultAudience;
      }
      syncGenerator({ reanalyze: true });
    });

    [
      els.customBrandName,
      els.customBrandTagline,
      els.customPrimaryColor,
      els.customDarkColor,
      els.customAccentColor,
      els.genRuleInput,
      els.genAudienceInput,
      els.genContextInput
    ].forEach((input) => {
      input.addEventListener('input', () => syncGenerator({ reanalyze: true }));
    });

    [els.genRuleType, els.genIconSelect, els.genHeadlineInput, els.genSubmessageInput].forEach((input) => {
      input.addEventListener('input', () => syncGenerator({ reanalyze: false }));
      input.addEventListener('change', () => syncGenerator({ reanalyze: false }));
    });

    els.customLogoUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) {
        state.customLogoDataUrl = '';
        syncGenerator({ reanalyze: false });
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        state.customLogoDataUrl = reader.result;
        syncGenerator({ reanalyze: false });
        showToast('Đã nạp logo chính thức vào Brand Lockup!');
      };
      reader.readAsDataURL(file);
    });

    els.genVisualUpload.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        state.customVisualDataUrl = reader.result;
        syncGenerator({ reanalyze: false });
        showToast('Đã ghép hình minh họa vào khung 4:3!');
      };
      reader.readAsDataURL(file);
    });

    els.clearCustomVisualBtn.addEventListener('click', () => {
      state.customVisualDataUrl = '';
      els.genVisualUpload.value = '';
      syncGenerator({ reanalyze: false });
    });

    document.querySelectorAll('.preset-chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        const p = LIVE_PRESETS[chip.dataset.preset];
        if (!p) return;
        els.genBrandSelect.value = p.brandSelect;
        els.customBrandFields.classList.toggle('hidden', p.brandSelect !== 'custom');
        els.customBrandName.value = p.customName;
        els.customBrandTagline.value = p.customTagline;
        els.customPrimaryColor.value = p.primary;
        els.customDarkColor.value = p.dark;
        els.customAccentColor.value = p.accent;
        els.genRuleInput.value = p.rule;
        els.genAudienceInput.value = p.audience;
        els.genContextInput.value = p.context;
        state.customVisualDataUrl = p.visualSrc;
        syncGenerator({ reanalyze: true });
        showToast(`Đã nạp mẫu brief mới: ${p.customName}`);
      });
    });

    els.copyLivePromptBtn.addEventListener('click', () => {
      copyToClipboard(els.liveVisualPromptOutput.textContent, 'Đã sao chép Stage 3 Master Prompt!');
    });

    els.exportLivePosterBtn.addEventListener('click', exportLivePosterPng);

    if (typeof ResizeObserver !== 'undefined') {
      const ro = new ResizeObserver(scaleLivePoster);
      ro.observe(els.livePosterStage);
    }
    window.addEventListener('resize', scaleLivePoster);

    // Seed initial live preview with VinBus brief #1
    const initialBrief = CONFIG.briefs[0];
    els.genBrandSelect.value = initialBrief.brandId;
    els.genRuleInput.value = initialBrief.input.rule;
    els.genAudienceInput.value = initialBrief.input.audience;
    els.genContextInput.value = CONFIG.brands[initialBrief.brandId].sector;
    state.customVisualDataUrl = initialBrief.visualAsset;
    syncGenerator({ reanalyze: false });
    els.genRuleType.value = initialBrief.analysis.ruleType;
    els.genIconSelect.value = initialBrief.analysis.iconKey;
    els.genHeadlineInput.value = initialBrief.analysis.headline;
    els.genSubmessageInput.value = initialBrief.analysis.submessage;
    syncGenerator({ reanalyze: false });
  }

  /* ------------------------------------------------------------------------
     SECTION 4: COPY-READY VITA DREAM TEMPLATE SPEC TABS
     ------------------------------------------------------------------------ */
  function renderSpecPanel() {
    const specs = {
      'system-prompt': {
        title: 'System Prompt cho bước Analyze Rule (VITA-R2V-4x5-v1.0)',
        content: SYSTEM_PROMPT_TEXT
      },
      'visual-prompt': {
        title: 'Master Visual Prompt khóa cứng cho bước Generate Visual (VITA-R2V-VISUAL-v1)',
        content: CONFIG.masterVisualPromptTemplate
      },
      'brand-schema': {
        title: 'Brand Kit Registry & Input Brief Schema (JSON chuẩn Vita Dream)',
        content: JSON.stringify(
          {
            templateId: CONFIG.templateId,
            canvasSpec: CONFIG.canvasSpec,
            inputBriefSchema: {
              brand: 'VinBus | VINFAST | VINHOMES | <Thương hiệu mới>',
              rule: 'Nội dung quy định cần truyền tải',
              audience: 'Đối tượng xem poster',
              context: 'Địa điểm đặt poster'
            },
            brands: CONFIG.brands
          },
          null,
          2
        )
      }
    };

    const active = specs[state.activeSpec] || specs['system-prompt'];
    els.specPanelTitle.textContent = active.title;
    els.specCodeBlock.textContent = active.content;
  }

  function setupSpecTabs() {
    document.querySelectorAll('.spec-tab').forEach((tab) => {
      tab.addEventListener('click', () => {
        state.activeSpec = tab.dataset.spec;
        document.querySelectorAll('.spec-tab').forEach((t) => t.classList.toggle('active', t === tab));
        renderSpecPanel();
      });
    });

    els.copySpecBtn.addEventListener('click', () => {
      copyToClipboard(els.specCodeBlock.textContent, 'Đã sao chép cấu hình Template Vita Dream!');
    });

    renderSpecPanel();
  }

  /* ------------------------------------------------------------------------
     SECTION 5: 5-CRITERIA QUALITY MATRIX
     ------------------------------------------------------------------------ */
  function renderQualityMatrix() {
    const keys = [
      { key: 'messageClarity', label: 'Message Clarity' },
      { key: 'visualQuality', label: 'Visual Quality' },
      { key: 'brandConsistency', label: 'Brand Consistency' },
      { key: 'accuracy', label: 'Accuracy' },
      { key: 'reusability', label: 'Reusability' }
    ];

    els.qualitySummaryGrid.innerHTML = keys
      .map((k) => {
        const avg =
          CONFIG.briefs.reduce((sum, b) => sum + (b.qualityScores[k.key] || 0), 0) /
          CONFIG.briefs.length;
        return `
          <div class="q-metric-card">
            <span>${k.label}</span>
            <strong>${avg.toFixed(1)}</strong><small> / 10</small>
          </div>`;
      })
      .join('');

    els.qualityTableBody.innerHTML = CONFIG.briefs
      .map((b) => {
        const brand = CONFIG.brands[b.brandId];
        const q = b.qualityScores;
        return `
          <tr>
            <td><strong>${escapeHtml(b.code)}</strong></td>
            <td><strong>${escapeHtml(brand.displayName)}</strong><br /><span style="color:#64748B;font-size:12px;">${escapeHtml(brand.sector)}</span></td>
            <td><strong>${escapeHtml(b.analysis.headline)}</strong><br /><span style="color:#64748B;font-size:12px;">${b.analysis.headlineWordCount} từ · ${escapeHtml(b.analysis.submessage)}</span></td>
            <td><span class="score-pill">${q.messageClarity.toFixed(1)}</span></td>
            <td><span class="score-pill">${q.visualQuality.toFixed(1)}</span></td>
            <td><span class="score-pill">${q.brandConsistency.toFixed(1)}</span></td>
            <td><span class="score-pill">${q.accuracy.toFixed(1)}</span></td>
            <td><span class="score-pill">${q.reusability.toFixed(1)}</span></td>
            <td><button type="button" class="btn-mini" data-open-brief="${escapeHtml(b.id)}">Inspect</button></td>
          </tr>`;
      })
      .join('');
  }

  /* ------------------------------------------------------------------------
     DEEP PIPELINE INSPECTOR MODAL
     ------------------------------------------------------------------------ */
  function openInspectorModal(briefId) {
    const brief = CONFIG.briefs.find((b) => b.id === briefId);
    if (!brief) return;
    state.currentModalBrief = brief;
    const brand = CONFIG.brands[brief.brandId];
    const promptText = ENGINE.buildVisualPrompt(brief.analysis.visualVariables, brand);

    els.modalPosterImg.src = brief.posterOutput;
    els.modalPosterImg.alt = `${brand.displayName} — ${brief.analysis.headline}`;
    els.modalDownloadBtn.href = brief.posterOutput;

    els.modalHeaderTags.innerHTML = `
      <span class="code-pill">${escapeHtml(brief.code)}</span>
      <span class="code-pill">${escapeHtml(brand.displayName)} · ${escapeHtml(brand.sector)}</span>
      <span class="type-pill type-${escapeHtml(brief.analysis.ruleType)}">${escapeHtml(brief.analysis.ruleType)}</span>
    `;

    els.modalTitle.textContent = brief.analysis.headline;
    els.modalSub.textContent = brief.analysis.submessage;

    els.modalInputGrid.innerHTML = `
      <div class="trace-kv"><small>Brand</small><strong>${escapeHtml(brief.input.brand)}</strong></div>
      <div class="trace-kv"><small>Context</small><strong>${escapeHtml(brief.input.context)}</strong></div>
      <div class="trace-kv"><small>Audience</small><strong>${escapeHtml(brief.input.audience)}</strong></div>
      <div class="trace-kv"><small>Rule gốc</small><strong>${escapeHtml(brief.input.rule)}</strong></div>
    `;

    els.modalAnalysisGrid.innerHTML = `
      <div class="trace-kv"><small>Tiêu đề (${brief.analysis.headlineWordCount} từ)</small><strong>${escapeHtml(brief.analysis.headline)}</strong></div>
      <div class="trace-kv"><small>Icon Vector</small><strong>${escapeHtml(brief.analysis.iconKey)}</strong></div>
      <div class="trace-kv"><small>Core Insight</small><strong>${escapeHtml(brief.analysis.coreInsight)}</strong></div>
      <div class="trace-kv"><small>Thông điệp 1 câu</small><strong>${escapeHtml(brief.analysis.submessage)}</strong></div>
    `;

    els.modalRawVisualImg.src = brief.visualAsset;
    els.modalPromptText.textContent = promptText;

    const q = brief.qualityScores;
    els.modalScoresGrid.innerHTML = [
      ['Clarity', q.messageClarity],
      ['Visual', q.visualQuality],
      ['Brand', q.brandConsistency],
      ['Accuracy', q.accuracy],
      ['Reusable', q.reusability]
    ]
      .map(
        ([label, score]) => `
        <div class="modal-score-box">
          <small>${label}</small>
          <strong>${score.toFixed(1)}</strong>
        </div>`
      )
      .join('');

    els.inspectorModal.classList.remove('is-closed');
    els.inspectorModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeInspectorModal() {
    els.inspectorModal.classList.add('is-closed');
    els.inspectorModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  function setupModal() {
    els.closeModalBtn.addEventListener('click', closeInspectorModal);
    els.inspectorModal.addEventListener('click', (e) => {
      if (e.target === els.inspectorModal) closeInspectorModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !els.inspectorModal.classList.contains('is-closed')) {
        closeInspectorModal();
      }
    });

    els.modalCopyPromptBtn.addEventListener('click', () => {
      copyToClipboard(els.modalPromptText.textContent, 'Đã sao chép Master Prompt!');
    });

    els.modalLoadToGenBtn.addEventListener('click', () => {
      const b = state.currentModalBrief;
      if (!b) return;
      closeInspectorModal();
      els.genBrandSelect.value = b.brandId;
      els.customBrandFields.classList.add('hidden');
      els.genRuleInput.value = b.input.rule;
      els.genAudienceInput.value = b.input.audience;
      els.genContextInput.value = CONFIG.brands[b.brandId].sector;
      state.customVisualDataUrl = b.visualAsset;
      els.genRuleType.value = b.analysis.ruleType;
      els.genIconSelect.value = b.analysis.iconKey;
      els.genHeadlineInput.value = b.analysis.headline;
      els.genSubmessageInput.value = b.analysis.submessage;
      syncGenerator({ reanalyze: false });
      document.getElementById('generator')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Đã mở ${b.code} trong Live Smart Poster Generator!`);
    });
  }

  function setupHeroDeckChoreography() {
    const deck = document.querySelector('.hero-visual-deck');
    if (!deck) return;
    let leaveTimer = null;

    const slots = [
      { selector: '.deck-card-left', key: 'left' },
      { selector: '.deck-card-center', key: 'center' },
      { selector: '.deck-card-right', key: 'right' }
    ];

    slots.forEach(({ selector, key }) => {
      const card = deck.querySelector(selector);
      if (!card) return;
      card.setAttribute('tabindex', '0');
      card.addEventListener('pointerenter', () => {
        clearTimeout(leaveTimer);
        deck.dataset.active = key;
      });
      card.addEventListener('focus', () => {
        clearTimeout(leaveTimer);
        deck.dataset.active = key;
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          const id = card.dataset.openBrief;
          if (id) openInspectorModal(id);
        }
      });
    });

    deck.addEventListener('pointerleave', () => {
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(() => {
        delete deck.dataset.active;
      }, 90);
    });
  }

  function init() {
    cacheDom();
    setupHeroDeckChoreography();
    renderWorkflowTrack();
    setupGalleryControls();
    renderGallery();
    setupLiveStudio();
    setupSpecTabs();
    renderQualityMatrix();
    setupModal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
