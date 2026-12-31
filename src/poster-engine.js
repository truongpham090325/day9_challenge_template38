/**
 * VITA DREAM: RULE TO VISUAL — SMART POSTER GENERATOR ENGINE
 * Template ID: VITA-R2V-4x5-v1.0
 *
 * Single locked poster layout & rule-analysis engine shared identically across:
 *   1. Batch headless 1600×2000 (4:5) PNG export for all 9 test briefs
 *   2. Interactive Smart Poster Studio web app for live testing & new brands
 *
 * Core Philosophy: "Một quy tắc – Một hình ảnh – Một thông điệp."
 */
(function (root, factory) {
  if (typeof module === 'object' && module.exports) {
    module.exports = factory();
  } else {
    root.VitaPosterEngine = factory();
  }
}(typeof self !== 'undefined' ? self : this, function () {
  'use strict';

  const TEMPLATE_ID = 'VITA-R2V-4x5-v1.0';

  const MASTER_VISUAL_PROMPT_TEMPLATE =
    'Modern minimalist 3D editorial illustration in refined matte architectural clay and smooth satin vinyl textures, clean geometric proportions, studio-quality soft natural global illumination. Central hero scene: {{HERO_SCENE_ACTION}}. Visual rule signal: {{VISUAL_RULE_CUE}}. Uncluttered minimalist backdrop representing {{ENVIRONMENT_BACKDROP}}. Harmonious corporate palette led by {{BRAND_PALETTE}}, generous breathing room around the focal subject so the message is understood within 2 seconds without any words. 4:3 landscape framing, sharp focus, museum-grade corporate design quality. STRICT NEGATIVE CONSTRAINTS: Absolutely NO text, NO letters, NO words, NO numbers, NO signage words, NO watermarks, NO brand logos, NO fake emblems, NO messy clutter.';

  /**
   * High-contrast vector safety & etiquette pictograms (viewBox 0 0 64 64)
   * Designed for instant recognition from 5–10 meters away.
   */
  const ICONS = {
    'quiet-bus': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M14 34V31C14 21.0589 22.0589 13 32 13C41.9411 13 50 21.0589 50 31V34" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>
        <rect x="10" y="32" width="10" height="18" rx="5" fill="currentColor"/>
        <rect x="44" y="32" width="10" height="18" rx="5" fill="currentColor"/>
        <path d="M26 39C27.8 37.3 29.8 36.5 32 36.5C34.2 36.5 36.2 37.3 38 39" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
        <path d="M29 45C29.9 44.2 30.9 43.8 32 43.8C33.1 43.8 34.1 44.2 35 45" stroke="currentColor" stroke-width="3.6" stroke-linecap="round"/>
        <circle cx="32" cy="50" r="2.2" fill="currentColor"/>
      </svg>`,

    'priority-seat': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M40 13.5C37.2 13.5 35.1 15.2 34 17.1C32.9 15.2 30.8 13.5 28 13.5C24.2 13.5 21.5 16.5 21.5 20.1C21.5 25.4 28.4 29.6 34 33C39.6 29.6 46.5 25.4 46.5 20.1C46.5 16.5 43.8 13.5 40 13.5Z" fill="currentColor"/>
        <path d="M18 27V44.5C18 46.4 19.6 48 21.5 48H43.5" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M43.5 48L47 55" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
        <path d="M23 48L20 55" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>
      </svg>`,

    'no-smelly-food': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M25 14C23.5 17 26.5 19 25 22" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M33 12C31.5 15 34.5 17 33 20" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M41 14C39.5 17 42.5 19 41 22" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"/>
        <path d="M16 37C22 29 36 28 45 36.5C36 45 22 44 16 37Z" fill="currentColor"/>
        <path d="M44 36.5L53 30.5V42.5L44 36.5Z" fill="currentColor"/>
        <circle cx="24.5" cy="35.5" r="2.1" fill="#DC2626"/>
        <line x1="12" y1="52" x2="52" y2="12" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
      </svg>`,

    'hard-hat': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M12 40C12 27.8 20.5 18 32 18C43.5 18 52 27.8 52 40H12Z" fill="currentColor"/>
        <rect x="28" y="14" width="8" height="19" rx="4" fill="currentColor"/>
        <rect x="8" y="39" width="48" height="7" rx="3.5" fill="currentColor"/>
        <path d="M21 48C23.5 52.5 27.5 55 32 55C36.5 55 40.5 52.5 43 48" stroke="currentColor" stroke-width="3.8" stroke-linecap="round"/>
      </svg>`,

    'no-phone': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <rect x="20" y="10" width="24" height="44" rx="5" stroke="currentColor" stroke-width="4.5"/>
        <circle cx="32" cy="46.5" r="2.4" fill="currentColor"/>
        <line x1="28" y1="16" x2="36" y2="16" stroke="currentColor" stroke-width="3" stroke-linecap="round"/>
        <line x1="12" y1="52" x2="52" y2="12" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
      </svg>`,

    'restricted-area': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width="5.5"/>
        <rect x="19" y="27.5" width="26" height="9" rx="4.5" fill="currentColor"/>
      </svg>`,

    'no-running': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="37.5" cy="15.5" r="5" fill="currentColor"/>
        <path d="M24 27L31.5 23.5L39 27.5L46 24" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M33.5 25L29 37.5L21 44" stroke="currentColor" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M31 36L40 41L42 51" stroke="currentColor" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="12" y1="52" x2="52" y2="12" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
      </svg>`,

    'adult-supervision': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="22.5" cy="15.5" r="5.5" fill="currentColor"/>
        <path d="M13 49V31.5C13 26.8 16.8 23.5 22.5 23.5C28.2 23.5 31.5 26.8 31.5 31.5V49" stroke="currentColor" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M31.5 34.5L39.5 39" stroke="currentColor" stroke-width="4.2" stroke-linecap="round"/>
        <circle cx="45.5" cy="27.5" r="4.5" fill="currentColor"/>
        <path d="M39.5 49V38.5C39.5 35.5 42 33.5 45.5 33.5C49 33.5 51.5 35.5 51.5 38.5V49" stroke="currentColor" stroke-width="4.4" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

    'no-glass': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M21 12H43L40.5 28.5C39.8 33.4 36.2 37 32 37C27.8 37 24.2 33.4 23.5 28.5L21 12Z" stroke="currentColor" stroke-width="4.4" stroke-linejoin="round"/>
        <line x1="32" y1="37" x2="32" y2="51" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/>
        <line x1="23" y1="51" x2="41" y2="51" stroke="currentColor" stroke-width="4.4" stroke-linecap="round"/>
        <line x1="12" y1="52" x2="52" y2="12" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
      </svg>`,

    'prohibition-generic': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <circle cx="32" cy="32" r="22" stroke="currentColor" stroke-width="5.5"/>
        <line x1="16.5" y1="47.5" x2="47.5" y2="16.5" stroke="currentColor" stroke-width="5.5" stroke-linecap="round"/>
      </svg>`,

    'mandatory-generic': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 10L50 17.5V31.5C50 43.2 42.1 51.5 32 55C21.9 51.5 14 43.2 14 31.5V17.5L32 10Z" stroke="currentColor" stroke-width="4.6" stroke-linejoin="round"/>
        <path d="M23.5 32.5L29.5 38.5L41.5 26" stroke="currentColor" stroke-width="4.8" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>`,

    'etiquette-generic': `
      <svg viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <path d="M32 52C32 52 12 39.8 12 24.5C12 17.8 17.2 13 23.4 13C27.4 13 30.4 15.1 32 18.2C33.6 15.1 36.6 13 40.6 13C46.8 13 52 17.8 52 24.5C52 39.8 32 52 32 52Z" stroke="currentColor" stroke-width="4.6" stroke-linejoin="round"/>
      </svg>`
  };

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  /**
   * Builds the exact Stage 3 Master Visual Prompt by substituting variables
   * into the locked template without modifying a single template clause.
   */
  function buildVisualPrompt(visualVariables, brand) {
    return MASTER_VISUAL_PROMPT_TEMPLATE
      .replace('{{HERO_SCENE_ACTION}}', visualVariables.HERO_SCENE_ACTION || '')
      .replace('{{VISUAL_RULE_CUE}}', visualVariables.VISUAL_RULE_CUE || '')
      .replace('{{ENVIRONMENT_BACKDROP}}', visualVariables.ENVIRONMENT_BACKDROP || '')
      .replace('{{BRAND_PALETTE}}', brand.visualPalettePrompt || `${brand.colors.primary} and clean white`);
  }

  /**
   * Official typographic wordmark lockups (ZERO hallucinated/fake AI logos).
   * Supports drop-in official SVG/PNG logo upload via brand.customLogoDataUrl.
   */
  function renderBrandWordmark(brand) {
    if (brand.customLogoDataUrl) {
      return `<div class="vp-brand-lockup vp-brand-custom-img">
        <img src="${brand.customLogoDataUrl}" alt="${escapeHtml(brand.displayName)}" class="vp-custom-logo-img" />
      </div>`;
    }

    const style = brand.wordmarkStyle || 'custom';
    if (style === 'vinbus') {
      return `
        <div class="vp-brand-lockup vp-brand-vinbus" aria-label="VinBus">
          <span class="vp-vinbus-pill"></span>
          <span class="vp-vinbus-word"><span class="vp-vb-vin">Vin</span><span class="vp-vb-bus">Bus</span></span>
        </div>`;
    }
    if (style === 'vinfast') {
      return `
        <div class="vp-brand-lockup vp-brand-vinfast" aria-label="VINFAST">
          <span class="vp-vinfast-word">VINFAST</span>
          <span class="vp-vinfast-bar"></span>
        </div>`;
    }
    if (style === 'vinhomes') {
      return `
        <div class="vp-brand-lockup vp-brand-vinhomes" aria-label="VINHOMES">
          <span class="vp-vinhomes-word">VINHOMES</span>
          <span class="vp-vinhomes-rule"><span class="vp-vinhomes-diamond"></span></span>
        </div>`;
    }
    return `
      <div class="vp-brand-lockup vp-brand-generic" aria-label="${escapeHtml(brand.displayName)}">
        <span class="vp-generic-bar" style="background:${escapeHtml(brand.colors.primary)}"></span>
        <span class="vp-generic-word" style="color:${escapeHtml(brand.colors.dark)}">${escapeHtml(brand.displayName)}</span>
      </div>`;
  }

  /**
   * Reusable Stage 2 Rule Analyzer for ANY custom brief entered in the live studio.
   * Preserves rule meaning faithfully, selects category, icon, headline (≤ 8 words),
   * 1 concise submessage, and structured Stage 3 prompt variables.
   */
  function analyzeCustomBrief(input, brand) {
    const rawRule = (input.rule || '').trim().replace(/\s+/g, ' ');
    const lower = rawRule.toLowerCase();
    const contextText = (input.context || brand.sector || 'KHÔNG GIAN CHUNG').trim();

    let ruleType = 'ETIQUETTE';
    if (/(không được|tuyệt đối không|nghiêm cấm|cấm |không |tránh )/.test(lower)) {
      ruleType = 'PROHIBITION';
    } else if (/(bắt buộc|phải |cần có|luôn luôn|luôn |đội |đeo |mặc |giám sát|tuân thủ)/.test(lower)) {
      ruleType = 'MANDATORY';
    }

    let iconKey =
      ruleType === 'PROHIBITION' ? 'prohibition-generic'
      : ruleType === 'MANDATORY' ? 'mandatory-generic'
      : 'etiquette-generic';

    if (/(điện thoại|di động|smartphone)/.test(lower)) iconKey = 'no-phone';
    else if (/(mũ bảo hộ|nón bảo hộ|bảo hộ)/.test(lower)) iconKey = 'hard-hat';
    else if (/(chạy nhảy|chạy|trơn trượt)/.test(lower)) iconKey = 'no-running';
    else if (/(thủy tinh|ly thủy tinh|chai lọ)/.test(lower)) iconKey = 'no-glass';
    else if (/(thực phẩm|đồ ăn|có mùi|sầu riêng|tươi sống)/.test(lower)) iconKey = 'no-smelly-food';
    else if (/(hạn chế|cấm vào|phận sự|khu vực kỹ thuật)/.test(lower)) iconKey = 'restricted-area';
    else if (/(trật tự|yên tĩnh|ồn ào|tai nghe)/.test(lower)) iconKey = 'quiet-bus';
    else if (/(ưu tiên|nhường ghế|phụ nữ có thai|người già|người cao tuổi)/.test(lower)) iconKey = 'priority-seat';
    else if (/(trẻ em|giám sát|người lớn|phụ huynh)/.test(lower)) iconKey = 'adult-supervision';

    const cleanSentence = rawRule.replace(/[.!?]+$/, '');
    const words = cleanSentence.split(' ').filter(Boolean);
    const headline = (words.length <= 7 ? words.join(' ') : words.slice(0, 7).join(' ')).toUpperCase();

    let submessage = cleanSentence.endsWith('.') ? cleanSentence : `${cleanSentence}.`;
    if (words.length <= 7) {
      if (ruleType === 'PROHIBITION') {
        submessage = `Vui lòng tuân thủ quy định ${cleanSentence.toLowerCase()} tại khu vực ${contextText.toLowerCase()}.`;
      } else if (ruleType === 'MANDATORY') {
        submessage = `Đảm bảo ${cleanSentence.toLowerCase()} để giữ an toàn tuyệt đối tại ${contextText.toLowerCase()}.`;
      } else {
        submessage = `Cùng chung tay ${cleanSentence.toLowerCase()} vì môi trường văn minh tại ${contextText.toLowerCase()}.`;
      }
    }

    const visualRuleCue =
      ruleType === 'PROHIBITION'
        ? 'A crisp, bold matte-crimson 3D geometric prohibition circle with diagonal slash cleanly framing the prohibited action/item'
        : ruleType === 'MANDATORY'
          ? `A luminous ${brand.name} signature brand-color protective highlight ring framing the required safety action`
          : `Soft welcoming ${brand.name} brand-color ambient harmony cue highlighting polite, civilized behavior`;

    const visualVariables = {
      HERO_SCENE_ACTION: `Clear single focal editorial scene visually illustrating: "${cleanSentence}" for ${input.audience || brand.defaultAudience}`,
      VISUAL_RULE_CUE: visualRuleCue,
      ENVIRONMENT_BACKDROP: `Clean, sunlit minimalist architectural environment of ${contextText} styled for ${brand.displayName}`
    };

    return {
      ruleType,
      coreInsight: `Truyền đạt trực quan quy định "${cleanSentence}" trong 3–5 giây.`,
      headline,
      headlineWordCount: headline.split(' ').filter(Boolean).length,
      submessage,
      iconKey,
      visualVariables
    };
  }

  /**
   * Returns CSS stylesheet for the locked 1600×2000 (4:5) Poster Template.
   * Identical layout geometry across ALL brands — only CSS custom properties change.
   */
  function getPosterStylesCSS() {
    return `
      .vita-poster-canvas {
        --vp-primary: #1464F4;
        --vp-primary-deep: #0D47B8;
        --vp-dark: #0A1628;
        --vp-accent: #38BDF8;
        --vp-surface: #FFFFFF;
        --vp-canvas-tint: #F8FAFC;
        --vp-soft: #EFF6FF;
        --vp-border: #CBD5E1;
        --vp-muted: #475569;
        --vp-badge-bg: #1464F4;
        --vp-badge-fg: #FFFFFF;
        --vp-chip-bg: #EFF6FF;
        --vp-chip-fg: #0A1628;
        --vp-chip-border: #BFDBFE;

        position: relative;
        width: 1600px;
        height: 2000px;
        background: linear-gradient(180deg, var(--vp-surface) 0%, var(--vp-surface) 64%, var(--vp-canvas-tint) 100%);
        font-family: 'Be Vietnam Pro', 'Segoe UI', 'Bahnschrift', Arial, sans-serif;
        color: var(--vp-dark);
        overflow: hidden;
        box-sizing: border-box;
        display: flex;
        flex-direction: column;
        -webkit-font-smoothing: antialiased;
        text-rendering: geometricPrecision;
      }

      .vita-poster-canvas *, .vita-poster-canvas *::before, .vita-poster-canvas *::after {
        box-sizing: border-box;
      }

      /* 1. Top Brand Accent Bar (Locked 18px) */
      .vp-top-bar {
        width: 100%;
        height: 18px;
        background: linear-gradient(90deg, var(--vp-primary) 0%, var(--vp-primary) 72%, var(--vp-accent) 100%);
        flex-shrink: 0;
      }

      /* 2. Header Zone (Locked 166px) */
      .vp-header {
        height: 166px;
        padding: 0 88px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        border-bottom: 2px solid var(--vp-border);
        flex-shrink: 0;
      }

      /* Authentic Brand Wordmark Lockups */
      .vp-brand-lockup {
        display: inline-flex;
        align-items: center;
        gap: 18px;
      }
      .vp-custom-logo-img {
        max-height: 76px;
        max-width: 360px;
        object-fit: contain;
        display: block;
      }
      /* VinBus Wordmark */
      .vp-vinbus-pill {
        width: 14px;
        height: 54px;
        border-radius: 99px;
        background: linear-gradient(180deg, #65D030 0%, #43B02A 100%);
        display: inline-block;
      }
      .vp-vinbus-word {
        font-size: 62px;
        font-weight: 800;
        letter-spacing: -0.03em;
        line-height: 1;
      }
      .vp-vb-vin { color: #0C2D27; }
      .vp-vb-bus { color: #43B02A; }

      /* VINFAST Wordmark */
      .vp-brand-vinfast {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      .vp-vinfast-word {
        font-size: 52px;
        font-weight: 800;
        letter-spacing: 0.22em;
        color: #0A1628;
        line-height: 1;
      }
      .vp-vinfast-bar {
        width: 112px;
        height: 7px;
        border-radius: 4px;
        background: linear-gradient(90deg, #1464F4 0%, #38BDF8 100%);
      }

      /* VINHOMES Wordmark */
      .vp-brand-vinhomes {
        flex-direction: column;
        align-items: flex-start;
        gap: 10px;
      }
      .vp-vinhomes-word {
        font-family: 'Playfair Display', 'Georgia', 'Cambria', serif;
        font-size: 52px;
        font-weight: 700;
        letter-spacing: 0.16em;
        color: #162B75;
        line-height: 1;
      }
      .vp-vinhomes-rule {
        position: relative;
        width: 146px;
        height: 3px;
        background: linear-gradient(90deg, #D49B1A 0%, #F1C95C 75%, transparent 100%);
        display: block;
      }
      .vp-vinhomes-diamond {
        position: absolute;
        left: 0;
        top: -4px;
        width: 11px;
        height: 11px;
        background: #D49B1A;
        transform: rotate(45deg);
      }

      /* Custom Brand Wordmark */
      .vp-generic-bar {
        width: 12px;
        height: 50px;
        border-radius: 6px;
      }
      .vp-generic-word {
        font-size: 52px;
        font-weight: 800;
        letter-spacing: 0.06em;
        line-height: 1;
      }

      /* Context Tag */
      .vp-context-pill {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        padding: 16px 32px;
        border-radius: 999px;
        background: var(--vp-soft);
        border: 2px solid var(--vp-border);
        color: var(--vp-dark);
        font-size: 28px;
        font-weight: 700;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }
      .vp-context-dot {
        width: 14px;
        height: 14px;
        border-radius: 50%;
        background: var(--vp-primary);
        flex-shrink: 0;
      }

      /* 3. Dominant Hero Visual Zone (Locked 1424 × 1010 px) */
      .vp-visual-stage {
        position: relative;
        margin: 54px 88px 0 88px;
        height: 1010px;
        flex-shrink: 0;
      }

      .vp-visual-frame {
        position: relative;
        width: 100%;
        height: 100%;
        border-radius: 36px;
        overflow: hidden;
        background: var(--vp-soft);
        border: 3px solid var(--vp-border);
        box-shadow: 0 28px 64px -20px rgba(10, 22, 40, 0.16);
      }

      .vp-hero-img {
        width: 100%;
        height: 100%;
        object-fit: cover;
        object-position: center center;
        display: block;
      }

      .vp-hero-placeholder {
        width: 100%;
        height: 100%;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        gap: 28px;
        padding: 80px;
        text-align: center;
        background: radial-gradient(circle at 50% 42%, #FFFFFF 0%, var(--vp-soft) 72%, var(--vp-border) 100%);
      }
      .vp-placeholder-icon {
        width: 240px;
        height: 240px;
        border-radius: 56px;
        background: var(--vp-badge-bg);
        color: var(--vp-badge-fg);
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 24px 48px rgba(10, 22, 40, 0.18);
      }
      .vp-placeholder-icon svg {
        width: 132px;
        height: 132px;
      }
      .vp-placeholder-caption {
        font-size: 28px;
        font-weight: 600;
        color: var(--vp-muted);
        max-width: 880px;
        line-height: 1.45;
      }

      /* Anchored Visual Recognition Icon Badge (Locked Bottom-Right) */
      .vp-icon-badge {
        position: absolute;
        right: 36px;
        bottom: -56px;
        width: 158px;
        height: 158px;
        border-radius: 40px;
        background: var(--vp-badge-bg);
        color: var(--vp-badge-fg);
        border: 12px solid #FFFFFF;
        box-shadow: 0 22px 44px rgba(10, 22, 40, 0.22);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 5;
      }
      .vp-icon-badge svg {
        width: 86px;
        height: 86px;
      }

      /* 4. Typography & Message Zone (Locked High-Contrast Hierarchy) */
      .vp-content-zone {
        flex: 1;
        padding: 46px 88px 28px 88px;
        display: flex;
        flex-direction: column;
        justify-content: center;
      }

      .vp-category-chip {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        align-self: flex-start;
        padding: 12px 26px;
        border-radius: 999px;
        background: var(--vp-chip-bg);
        border: 2px solid var(--vp-chip-border);
        color: var(--vp-chip-fg);
        font-size: 25px;
        font-weight: 800;
        letter-spacing: 0.1em;
        text-transform: uppercase;
        margin-bottom: 28px;
      }
      .vp-category-dot {
        width: 13px;
        height: 13px;
        border-radius: 50%;
        background: var(--vp-badge-bg);
      }

      .vp-headline {
        margin: 0 0 24px 0;
        font-size: 84px;
        font-weight: 800;
        line-height: 1.12;
        letter-spacing: -0.025em;
        color: var(--vp-dark);
        max-width: 1424px;
      }
      .vp-headline.vp-headline-long {
        font-size: 76px;
      }

      .vp-submessage {
        margin: 0;
        font-size: 36px;
        font-weight: 500;
        line-height: 1.42;
        color: var(--vp-muted);
        max-width: 1340px;
      }

      /* 5. Enterprise Footer Bar (Locked 106px) */
      .vp-footer {
        height: 106px;
        padding: 0 88px;
        border-top: 2px solid var(--vp-border);
        background: rgba(255, 255, 255, 0.72);
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-shrink: 0;
      }

      .vp-footer-left {
        display: flex;
        align-items: center;
        gap: 16px;
        font-size: 25px;
        font-weight: 600;
        color: var(--vp-muted);
      }
      .vp-footer-accent {
        width: 32px;
        height: 6px;
        border-radius: 99px;
        background: var(--vp-primary);
      }

      .vp-footer-right {
        display: inline-flex;
        align-items: center;
        gap: 14px;
        font-size: 23px;
        font-weight: 700;
        letter-spacing: 0.08em;
        color: var(--vp-dark);
      }
      .vp-code-tag {
        padding: 8px 20px;
        border-radius: 10px;
        background: var(--vp-soft);
        border: 1.5px solid var(--vp-border);
        color: var(--vp-dark);
      }
    `;
  }

  /**
   * Prevents awkward Vietnamese two-syllable compound word splits across lines
   * across ALL posters using a single universal typographic rule.
   */
  function protectVietnameseCompounds(text) {
    const pairs = [
      'ĐIỆN THOẠI', 'KHU VỰC', 'HẠN CHẾ', 'THỰC PHẨM', 'CÓ MÙI',
      'HỒ BƠI', 'THỦY TINH', 'BẢO HỘ', 'ƯU TIÊN', 'NGƯỜI LỚN',
      'GIÁM SÁT', 'CHẠY NHẢY', 'TRẬT TỰ', 'VẬN HÀNH', 'TRẺ EM',
      'BẮT BUỘC', 'XUỐNG HỒ', 'TRÊN XE'
    ];
    let result = String(text || '');
    for (const pair of pairs) {
      const re = new RegExp(pair.replace(' ', '\\s+'), 'gi');
      result = result.replace(re, (m) => m.replace(/\s+/g, '\u00A0'));
    }
    return result;
  }

  /**
   * Renders the single locked 1600×2000 (4:5) Poster HTML for ANY brief + brand.
   */
  function renderPosterHTML(params) {
    const brand = params.brand;
    const analysis = params.analysis;
    const contextLabel = (params.contextBadge || brand.sector || 'NỘI QUY').toUpperCase();
    const code = params.code || 'CUSTOM-01';
    const imageSrc = params.imageSrc || '';
    const isProhibition = analysis.ruleType === 'PROHIBITION';

    const badgeBg = isProhibition ? '#DC2626' : brand.colors.primary;
    const chipBg = isProhibition ? '#FEF2F2' : brand.colors.soft;
    const chipFg = isProhibition ? '#B91C1C' : brand.colors.dark;
    const chipBorder = isProhibition ? '#FECACA' : brand.colors.border;

    const categoryLabel =
      analysis.ruleType === 'PROHIBITION'
        ? 'QUY ĐỊNH CẤM'
        : analysis.ruleType === 'MANDATORY'
          ? 'BẮT BUỘC TUÂN THỦ'
          : 'VĂN MINH CHUNG';

    const iconSvg = ICONS[analysis.iconKey] || ICONS['etiquette-generic'];
    const isLongHeadline = (analysis.headline || '').length > 26;

    const cssVars = [
      `--vp-primary:${brand.colors.primary}`,
      `--vp-primary-deep:${brand.colors.primaryDeep || brand.colors.primary}`,
      `--vp-dark:${brand.colors.dark}`,
      `--vp-accent:${brand.colors.accent || brand.colors.primary}`,
      `--vp-surface:${brand.colors.surface || '#FFFFFF'}`,
      `--vp-canvas-tint:${brand.colors.canvasTint || '#F8FAFC'}`,
      `--vp-soft:${brand.colors.soft}`,
      `--vp-border:${brand.colors.border}`,
      `--vp-muted:${brand.colors.mutedText || '#475569'}`,
      `--vp-badge-bg:${badgeBg}`,
      `--vp-badge-fg:#FFFFFF`,
      `--vp-chip-bg:${chipBg}`,
      `--vp-chip-fg:${chipFg}`,
      `--vp-chip-border:${chipBorder}`
    ].join(';');

    const visualContent = imageSrc
      ? `<img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(analysis.headline)}" class="vp-hero-img" />`
      : `<div class="vp-hero-placeholder">
           <div class="vp-placeholder-icon">${iconSvg}</div>
           <div class="vp-placeholder-caption">Vùng ảnh minh họa 4:3 từ Stage 3 (Generate Visual)<br/>Tải ảnh minh họa lên hoặc dán Master Prompt vào Vita Dream</div>
         </div>`;

    return `
      <div class="vita-poster-canvas" style="${cssVars}" data-template-id="${TEMPLATE_ID}" data-brand="${escapeHtml(brand.id)}" data-rule-type="${escapeHtml(analysis.ruleType)}">
        <div class="vp-top-bar"></div>
        <header class="vp-header">
          ${renderBrandWordmark(brand)}
          <div class="vp-context-pill">
            <span class="vp-context-dot"></span>
            <span>${escapeHtml(contextLabel)}</span>
          </div>
        </header>

        <section class="vp-visual-stage">
          <div class="vp-visual-frame">
            ${visualContent}
          </div>
          <div class="vp-icon-badge" aria-label="${escapeHtml(categoryLabel)}">
            ${iconSvg}
          </div>
        </section>

        <main class="vp-content-zone">
          <div class="vp-category-chip">
            <span class="vp-category-dot"></span>
            <span>${escapeHtml(categoryLabel)}</span>
          </div>
          <h1 class="vp-headline ${isLongHeadline ? 'vp-headline-long' : ''}">${escapeHtml(protectVietnameseCompounds(analysis.headline))}</h1>
          <p class="vp-submessage">${escapeHtml(analysis.submessage)}</p>
        </main>

        <footer class="vp-footer">
          <div class="vp-footer-left">
            <span class="vp-footer-accent"></span>
            <span>${escapeHtml(brand.tagline || `${brand.displayName} • ${contextLabel}`)}</span>
          </div>
          <div class="vp-footer-right">
            <span class="vp-code-tag">${escapeHtml(code)}</span>
          </div>
        </footer>
      </div>
    `;
  }

  return {
    TEMPLATE_ID,
    MASTER_VISUAL_PROMPT_TEMPLATE,
    ICONS,
    buildVisualPrompt,
    renderBrandWordmark,
    analyzeCustomBrief,
    getPosterStylesCSS,
    renderPosterHTML
  };
}));
