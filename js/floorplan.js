(function (global) {
  'use strict';

  function renderBrandLogo(size) {
    const px = size || 96;
    return `
      <svg width="${px}" height="${px}" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="Yurt Etüt Randevu Sistemi Logosu">
        <circle cx="60" cy="60" r="56" fill="#FFFFFF" stroke="#F59E0B" stroke-width="5"/>
        <circle cx="60" cy="60" r="50" fill="#FFFFFF" stroke="#1E3A8A" stroke-width="1.5" stroke-dasharray="3 3" opacity="0.35"/>
        <!-- Çatı -->
        <path d="M27 48L58 24L89 48" stroke="#1E293B" stroke-width="4.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M68 29V23H75V35" fill="#F59E0B"/>
        <!-- Açık Kitap -->
        <path d="M34 51C42 48 52 50 58 54C64 50 74 48 82 51V63C74 60 64 62 58 66C52 62 42 60 34 63V51Z" fill="#EFF6FF" stroke="#1E3A8A" stroke-width="2.5" stroke-linejoin="round"/>
        <line x1="58" y1="54" x2="58" y2="66" stroke="#1E3A8A" stroke-width="2"/>
        <!-- Saat İkonu -->
        <circle cx="88" cy="48" r="10" fill="#FFFBEB" stroke="#1E3A8A" stroke-width="2.2"/>
        <path d="M88 43V48L91.5 50" stroke="#F59E0B" stroke-width="2.2" stroke-linecap="round"/>
        <!-- Yazı -->
        <text x="60" y="81" text-anchor="middle" fill="#1E3A8A" font-family="Inter, Arial, sans-serif" font-size="11.5" font-weight="800" letter-spacing="0.4">YURT ETÜT</text>
        <text x="60" y="92" text-anchor="middle" fill="#64748B" font-family="Inter, Arial, sans-serif" font-size="6.4" font-weight="700" letter-spacing="0.8">RANDEVU SİSTEMİ</text>
        <!-- Kep ikonu -->
        <path d="M60 98L50 102L60 106L70 102L60 98Z" fill="#1E3A8A"/>
      </svg>
    `;
  }

  function renderDeskIllustration(status, isSelected, hasOutlet) {
    const effective = isSelected ? 'selected' : status;

    let deskFill = '#1e3a8a';
    let deskStroke = '#10b981';
    let chairFill = '#0f766e';
    let propSvg = '';

    if (effective === 'available') {
      deskFill = '#1e40af';
      deskStroke = '#10b981';
      chairFill = '#10b981';
      propSvg = `
        <rect x="34" y="18" width="28" height="3" rx="1.5" fill="rgba(255,255,255,0.22)"/>
      `;
    } else if (effective === 'selected') {
      deskFill = '#f59e0b';
      deskStroke = '#fef08a';
      chairFill = '#fbbf24';
      propSvg = `
        <circle cx="48" cy="24" r="9" fill="#0b1f44"/>
        <path d="M44 24.5L47 27.5L53 21.5" stroke="#ffc107" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>
      `;
    } else if (effective === 'occupied') {
      deskFill = '#7f1d1d';
      deskStroke = '#ef4444';
      chairFill = '#ef4444';
      // Laptop + kitap görseli
      propSvg = `
        <rect x="27" y="15" width="22" height="15" rx="2.5" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.2"/>
        <rect x="30" y="17.5" width="16" height="9.5" rx="1" fill="#38bdf8"/>
        <rect x="54" y="16" width="13" height="14" rx="1.5" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>
        <line x1="57" y1="20" x2="64" y2="20" stroke="#92400e" stroke-width="1.2"/>
        <line x1="57" y1="24" x2="64" y2="24" stroke="#92400e" stroke-width="1.2"/>
      `;
    } else if (effective === 'on_break') {
      deskFill = '#164e63';
      deskStroke = '#06b6d4';
      chairFill = '#06b6d4';
      // Kahve fincanı + defter görseli
      propSvg = `
        <rect x="26" y="17" width="18" height="13" rx="2" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.2"/>
        <circle cx="58" cy="23" r="6.5" fill="#fef3c7" stroke="#0891b2" stroke-width="1.5"/>
        <circle cx="58" cy="23" r="3.5" fill="#78350f"/>
        <path d="M64.5 23H67" stroke="#fef3c7" stroke-width="2" stroke-linecap="round"/>
      `;
    } else if (effective === 'closed') {
      deskFill = '#334155';
      deskStroke = '#64748b';
      chairFill = '#475569';
      propSvg = `
        <line x1="20" y1="14" x2="76" y2="34" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <line x1="76" y1="14" x2="20" y2="34" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
      `;
    }

    return `
      <svg class="desk-svg-box" viewBox="0 0 96 64" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <!-- Masa gölgesi -->
        <rect x="13" y="10" width="70" height="29" rx="6" fill="rgba(0,0,0,0.28)"/>
        <!-- Çalışma masası tablası -->
        <rect x="11" y="8" width="74" height="29" rx="6" fill="${deskFill}" stroke="${deskStroke}" stroke-width="2.2"/>
        <!-- İç ahşap / çalışma yüzeyi çizgisi -->
        <rect x="16" y="12" width="64" height="21" rx="3.5" fill="rgba(255,255,255,0.06)"/>
        ${propSvg}
        <!-- Sandalye oturma yeri -->
        <rect x="33" y="40" width="30" height="11" rx="4" fill="${chairFill}" opacity="0.9"/>
        <!-- Sandalye sırtlığı -->
        <rect x="30" y="51" width="36" height="6" rx="3" fill="${chairFill}" stroke="rgba(255,255,255,0.45)" stroke-width="1"/>
        ${hasOutlet ? '<circle cx="80" cy="13" r="4.5" fill="#ffc107"/><path d="M80.5 10L78 13.5H80.2L79.5 16L82 12.5H79.8L80.5 10Z" fill="#0b1f44"/>' : ''}
      </svg>
    `;
  }

  function statusLabelText(status, isSelected) {
    if (isSelected) return 'Seçili';
    switch (status) {
      case 'available': return 'Boş';
      case 'occupied': return 'Dolu';
      case 'on_break': return 'Molada';
      case 'closed': return 'Kapalı';
      default: return 'Boş';
    }
  }

  /**
   * Öğrenci ve Admin ekranları için ortak görsel kat planı & kart görünümü render edici
   * @param {Object} opts
   *  - hall, date, startHour, duration
   *  - onlyOutlets (boolean)
   *  - viewMode ('floorplan' | 'grid')
   *  - selectedDeskId
   *  - isAdmin (boolean) -> admin kapalı/dolu masalara da tıklayabilir
   */
  function renderDeskMap(opts) {
    const {
      hall,
      date,
      startHour,
      duration,
      onlyOutlets = false,
      viewMode = 'floorplan',
      selectedDeskId = null,
      isAdmin = false
    } = opts;

    const desksWithStatus = hall.desks.map(desk => {
      const slot = global.YurtStore.getDeskStatusForSlot(hall.id, desk.id, date, startHour, duration);
      const matchesOutletFilter = !onlyOutlets || desk.hasOutlet;
      return {
        desk,
        status: slot.status,
        reason: slot.reason || '',
        reservation: slot.reservation || null,
        matchesOutletFilter
      };
    });

    if (onlyOutlets && !isAdmin) {
      const hasAvailableOutlet = desksWithStatus.some(
        item => item.desk.hasOutlet && item.status === 'available'
      );
      if (!hasAvailableOutlet) {
        return `
          <div class="alert-box warning" style="text-align:center; padding: 26px 18px;">
            <div style="font-size:1.5rem; margin-bottom:6px;">⚡</div>
            <strong>Uygun prizli masa bulunamadı</strong>
            <p class="muted-note" style="margin:6px 0 0;">
              Seçtiğiniz tarih ve saat aralığında boş prizli masa kalmamış. Priz filtresini kapatabilir veya farklı saat/salon seçebilirsiniz.
            </p>
          </div>
        `;
      }
    }

    if (viewMode === 'grid') {
      return `
        <div class="desk-card-grid">
          ${desksWithStatus.map(({ desk, status, reason, matchesOutletFilter }) => {
            const isSelected = selectedDeskId === desk.id;
            const clickable = isAdmin || (status === 'available' && matchesOutletFilter);
            const dimmed = !matchesOutletFilter ? 'dimmed' : '';
            const cls = isSelected ? 'selected' : status;
            const label = statusLabelText(status, isSelected);
            const title = isAdmin
              ? `${desk.code} · ${desk.zone} · ${desk.hasOutlet ? 'Prizli' : 'Prizsiz'} (${label})`
              : (status === 'available'
                  ? `${desk.code} · ${desk.zone} · ${desk.hasOutlet ? 'Prizli' : 'Prizsiz'}`
                  : `${desk.code} · ${label}${reason ? ' (' + reason + ')' : ''}`);

            return `
              <button
                type="button"
                class="desk-chip ${cls} ${dimmed}"
                data-desk-id="${desk.id}"
                ${!clickable ? 'disabled' : ''}
                title="${escapeHtml(title)}"
              >
                ${desk.hasOutlet ? '<span class="outlet-bolt" title="Prizli masa">⚡</span>' : ''}
                <span class="desk-code">${desk.code}</span>
                <span class="desk-state">${label}</span>
              </button>
            `;
          }).join('')}
        </div>
      `;
    }

    // Görsel Kat Planı (Kroki) Görünümü
    return `
      <div class="floorplan-shell">
        <div class="room-landmarks-top">
          <div class="whiteboard-bar">YAZI TAHTASI · SESSİZ ÇALIŞMA BÖLGESİ</div>
        </div>

        <div class="room-body-layout">
          <div class="wall-strip-left" title="Duvar priz hattı">
            <span class="wall-label-vertical">⚡ DUVAR PRİZ HATTI</span>
          </div>

          <div class="visual-desk-grid">
            ${desksWithStatus.map(({ desk, status, reason, matchesOutletFilter }) => {
              const isSelected = selectedDeskId === desk.id;
              const clickable = isAdmin || (status === 'available' && matchesOutletFilter);
              const dimmed = !matchesOutletFilter ? 'dimmed' : '';
              const cls = isSelected ? 'selected' : status;
              const label = statusLabelText(status, isSelected);
              const tooltip = isAdmin
                ? `${desk.code} (${desk.zone}) - ${label}`
                : `${desk.code} · ${desk.zone} · ${desk.hasOutlet ? 'Prizli' : 'Prizsiz'}${reason ? ' · ' + reason : ''}`;

              return `
                <button
                  type="button"
                  class="visual-desk-unit ${cls} ${dimmed}"
                  data-desk-id="${desk.id}"
                  ${!clickable ? 'disabled' : ''}
                  title="${escapeHtml(tooltip)}"
                >
                  ${desk.hasOutlet ? '<span class="outlet-pill-mini" title="Prizli">⚡</span>' : ''}
                  ${renderDeskIllustration(status, isSelected, desk.hasOutlet)}
                  <div class="visual-desk-meta">
                    <span class="visual-desk-code">${desk.code}</span>
                    <span class="visual-desk-badge ${cls}">${label}</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>

          <div class="wall-strip-right" title="Doğal havalandırma pencereleri">
            <div class="window-pane"><span>PENCERE 1</span></div>
            <div class="window-pane"><span>PENCERE 2</span></div>
          </div>
        </div>

        <div class="room-landmarks-bottom">
          <span class="door-tag">🚪 GİRİŞ KAPISI</span>
          <span>${escapeHtml(hall.hasVentilationNote)} · ${hall.desks.filter(d => d.hasOutlet).length} prizli masa</span>
        </div>
      </div>
    `;
  }

  function renderQrSvg(codeText, size, fgColor) {
    const px = size || 120;
    const fg = fgColor || '#0f2554';
    const dim = 21;
    const rects = [];

    function drawFinder(ox, oy) {
      for (let r = 0; r < 7; r++) {
        for (let c = 0; c < 7; c++) {
          const border = r === 0 || r === 6 || c === 0 || c === 6;
          const center = r >= 2 && r <= 4 && c >= 2 && c <= 4;
          if (border || center) {
            rects.push(`<rect x="${ox + c}" y="${oy + r}" width="1" height="1" fill="${fg}"/>`);
          }
        }
      }
    }

    drawFinder(0, 0);
    drawFinder(dim - 7, 0);
    drawFinder(0, dim - 7);

    // Deterministik veri modülleri
    let hash = 2166136261;
    const str = String(codeText || 'YURT-ETUT');
    for (let i = 0; i < str.length; i++) {
      hash ^= str.charCodeAt(i);
      hash = Math.imul(hash, 16777619);
    }

    for (let r = 0; r < dim; r++) {
      for (let c = 0; c < dim; c++) {
        const inTopLeft = r < 8 && c < 8;
        const inTopRight = r < 8 && c >= dim - 8;
        const inBottomLeft = r >= dim - 8 && c < 8;
        if (inTopLeft || inTopRight || inBottomLeft) continue;

        hash ^= (r * 31 + c * 17);
        hash = Math.imul(hash, 16777619);
        if ((hash >>> 0) % 2 === 0) {
          rects.push(`<rect x="${c}" y="${r}" width="1" height="1" fill="${fg}"/>`);
        }
      }
    }

    return `
      <svg width="${px}" height="${px}" viewBox="0 0 ${dim} ${dim}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges" aria-label="QR Kod ${escapeHtml(str)}">
        <rect width="${dim}" height="${dim}" fill="transparent"/>
        ${rects.join('')}
      </svg>
    `;
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  global.YurtFloorPlan = {
    renderBrandLogo,
    renderDeskMap,
    renderQrSvg,
    escapeHtml
  };
})(window);
