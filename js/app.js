(function (global) {
  'use strict';

  const { escapeHtml, renderBrandLogo } = global.YurtFloorPlan;
  const { renderStudentView, formatCountdown } = global.YurtStudentUI;
  const { renderAdminView } = global.YurtAdminUI;

  const appRoot = document.getElementById('app');
  const modalRoot = document.getElementById('modal-root');
  const toastContainer = document.getElementById('toast-container');

  // Login form lokal durumu
  const authFormState = {
    loginRoleTab: 'student', // 'student' | 'admin'
    username: '240710666',
    password: '',
    showPassword: false,
    errorMsg: '',
    isLocked: false
  };

  function showToast(message, type = 'info') {
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    toastContainer.appendChild(el);
    setTimeout(() => {
      el.remove();
    }, 4200);
  }

  function renderAuthScreen() {
    const lockInfo = global.YurtStore.getAuthLockStatus(authFormState.username);
    const locked = authFormState.isLocked || lockInfo.locked;
    const isAdminTab = authFormState.loginRoleTab === 'admin';

    return `
      <div class="auth-wrapper">
        <div class="auth-container">
          <div class="auth-logo-wrap">
            ${renderBrandLogo(104)}
          </div>

          <h1 class="auth-heading">Giriş Yap</h1>
          <p class="auth-sub">
            ${isAdminTab ? 'Yurt görevlisi hesabınla yönetim paneline giriş yap' : 'Öğrenci numaran ve şifrenle giriş yap'}
          </p>

          <div class="role-switch-tabs" role="tablist">
            <button
              type="button"
              class="role-switch-btn ${!isAdminTab ? 'active' : ''}"
              data-action="auth-role-tab"
              data-role="student"
            >
              🎓 Öğrenci
            </button>
            <button
              type="button"
              class="role-switch-btn ${isAdminTab ? 'active' : ''}"
              data-action="auth-role-tab"
              data-role="admin"
            >
              🛡️ Yurt Görevlisi
            </button>
          </div>

          <form id="login-form">
            <div class="form-group">
              <label class="form-label" for="auth-username">
                ${isAdminTab ? 'Görevli Kullanıcı Adı' : 'Öğrenci numarası'}
              </label>
              <input
                id="auth-username"
                name="username"
                type="text"
                class="form-input"
                value="${escapeHtml(authFormState.username)}"
                placeholder="${isAdminTab ? 'gorevli' : '240710666'}"
                required
              />
            </div>

            <div class="form-group">
              <label class="form-label" for="auth-password">Şifre</label>
              <div class="input-box">
                <input
                  id="auth-password"
                  name="password"
                  type="${authFormState.showPassword ? 'text' : 'password'}"
                  class="form-input ${authFormState.errorMsg ? 'error' : ''}"
                  value="${escapeHtml(authFormState.password)}"
                  placeholder="••••••••"
                  style="padding-right: 44px;"
                  required
                />
                <button
                  type="button"
                  class="input-eye-btn"
                  data-action="toggle-pw-vis"
                  aria-label="Şifreyi göster/gizle"
                >
                  ${authFormState.showPassword ? '🙈' : '👁️'}
                </button>
              </div>
            </div>

            ${(authFormState.errorMsg || locked) ? `
              <div class="auth-error-msg" role="alert">
                <span>⚠️</span>
                <span>${escapeHtml(locked ? 'Hesabınız 15 dakika süreyle kilitlendi.' : authFormState.errorMsg)}</span>
              </div>
            ` : ''}

            <button type="submit" class="btn btn-primary btn-full" ${locked ? 'disabled' : ''}>
              Giriş Yap
            </button>
          </form>

          <div class="demo-quick-box">
            <div class="demo-quick-title">Hızlı Demo Girişi (Sunum İçin)</div>
            <div class="demo-quick-grid">
              <button type="button" class="demo-chip-btn" data-action="quick-login" data-user="240710666" data-pass="123456">
                <strong>🎓 Öğrenci (240710666)</strong>
                <span>Şifre: 123456</span>
              </button>
              <button type="button" class="demo-chip-btn" data-action="quick-login" data-user="gorevli" data-pass="admin123">
                <strong>🛡️ Yurt Görevlisi</strong>
                <span>gorevli / admin123</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderHeader(state) {
    const user = state.currentUser;
    const isAdmin = user.role === 'admin';
    const unreadCount = state.notifications.filter(n => n.userId === user.id && !n.read).length;

    return `
      <header class="app-header">
        <div class="app-header-inner">
          <div class="brand-row">
            ${renderBrandLogo(38)}
            <div class="brand-title">
              <strong>Yurt Etüt Randevu</strong>
              <span>${isAdmin ? 'Yurt Görevlisi Yönetim Paneli' : 'Grup Pentabyte · Öğrenci Portalı'}</span>
            </div>
          </div>

          <div class="header-actions">
            <span class="role-pill ${isAdmin ? 'admin' : ''}">
              ${isAdmin ? '🛡️ Görevli' : `🎓 ${escapeHtml(user.studentNo)}`}
            </span>

            ${!isAdmin ? `
              <button type="button" class="icon-btn" data-action="open-notifications" title="Bildirimler">
                🔔
                ${unreadCount > 0 ? `<span class="notif-badge">${unreadCount}</span>` : ''}
              </button>
            ` : ''}

            <button
              type="button"
              class="icon-btn"
              data-action="switch-demo-role"
              title="${isAdmin ? 'Öğrenci Görünümüne Geç' : 'Admin Paneline Geç'}"
            >
              ${isAdmin ? '🎓' : '🛡️'}
            </button>

            <button type="button" class="icon-btn" data-action="logout" title="Çıkış Yap">
              🚪
            </button>
          </div>
        </div>
      </header>
    `;
  }

  function renderNavigation(state) {
    const isAdmin = state.currentUser.role === 'admin';

    if (isAdmin) {
      const tabs = [
        { id: 'overview', icon: '📊', label: 'Genel Bakış' },
        { id: 'halls', icon: '🪑', label: 'Salon & Masalar' },
        { id: 'closures', icon: '🔒', label: 'Kapatma & Aralıklar' },
        { id: 'qrlabels', icon: '🏷️', label: 'QR Etiketler' },
        { id: 'sessions', icon: '⏱', label: 'Oturumlar' },
        { id: 'logs', icon: '📜', label: 'Kayıtlar' }
      ];
      return `
        <nav class="desktop-nav-bar" aria-label="Yönetici menüsü">
          ${tabs.map(t => `
            <button type="button" class="nav-tab-btn ${state.ui.adminTab === t.id ? 'active' : ''}" data-action="admin-tab" data-tab="${t.id}">
              <span>${t.icon}</span><span>${t.label}</span>
            </button>
          `).join('')}
        </nav>
        <nav class="mobile-bottom-nav" aria-label="Yönetici alt menü">
          ${tabs.map(t => `
            <button type="button" class="mobile-nav-item ${state.ui.adminTab === t.id ? 'active' : ''}" data-action="admin-tab" data-tab="${t.id}">
              <span style="font-size:1.1rem;">${t.icon}</span>
              <span>${t.label}</span>
            </button>
          `).join('')}
        </nav>
      `;
    }

    const stuTabs = [
      { id: 'home', icon: '🏠', label: 'Ana Sayfa' },
      { id: 'appointments', icon: '📅', label: 'Randevularım' },
      { id: 'profile', icon: '👤', label: 'Profil' }
    ];

    return `
      <nav class="desktop-nav-bar" aria-label="Öğrenci menüsü">
        ${stuTabs.map(t => `
          <button type="button" class="nav-tab-btn ${state.ui.studentTab === t.id ? 'active' : ''}" data-action="student-tab" data-tab="${t.id}">
            <span>${t.icon}</span><span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
      <nav class="mobile-bottom-nav" aria-label="Öğrenci alt menü">
        ${stuTabs.map(t => `
          <button type="button" class="mobile-nav-item ${state.ui.studentTab === t.id ? 'active' : ''}" data-action="student-tab" data-tab="${t.id}">
            <span style="font-size:1.15rem;">${t.icon}</span>
            <span>${t.label}</span>
          </button>
        `).join('')}
      </nav>
    `;
  }

  function render() {
    const state = global.YurtStore.getState();

    if (!state.currentUser) {
      appRoot.innerHTML = renderAuthScreen();
      return;
    }

    const isAdmin = state.currentUser.role === 'admin';
    const bodyHtml = isAdmin ? renderAdminView(state) : renderStudentView(state);

    appRoot.innerHTML = `
      ${renderHeader(state)}
      <main class="main-shell">
        ${renderNavigation(state)}
        ${bodyHtml}
      </main>
    `;
  }

  function openNotificationsModal() {
    const state = global.YurtStore.getState();
    const userId = state.currentUser.id;
    global.YurtStore.markNotificationsRead(userId);
    const list = state.notifications.filter(n => n.userId === userId);

    modalRoot.innerHTML = `
      <div class="modal-card" role="dialog" aria-modal="true" aria-label="Bildirimler">
        <div class="modal-header">
          <h3>🔔 Bildirimler</h3>
          <button type="button" class="icon-btn" data-action="close-modal" aria-label="Kapat">✕</button>
        </div>
        <div class="card-stack">
          ${list.length === 0 ? '<p class="muted-note">Bildiriminiz bulunmuyor.</p>' : list.map(n => `
            <div class="alert-box ${n.type === 'warning' ? 'danger' : 'info'}" style="margin:0;">
              <strong style="display:block; margin-bottom:4px;">${escapeHtml(n.title)}</strong>
              <p class="muted-note" style="margin:0;">${escapeHtml(n.message)}</p>
              <small style="display:block; margin-top:6px; color:var(--text-dim);">
                ${new Date(n.createdAt).toLocaleTimeString('tr-TR', { hour: '2-digit', minute: '2-digit' })}
              </small>
            </div>
          `).join('')}
        </div>
      </div>
    `;
    modalRoot.hidden = false;
  }

  function closeModal() {
    modalRoot.hidden = true;
    modalRoot.innerHTML = '';
  }

  // Olay delegasyonu
  document.addEventListener('click', function (e) {
    // Segmented button kontrolü (Mobil-17 Görevli Paneli)
    const segBtn = e.target.closest('[data-seg-val]');
    if (segBtn) {
      const group = segBtn.closest('[data-seg-target]');
      if (group) {
        const inputId = group.dataset.segTarget;
        const hiddenInput = document.getElementById(inputId);
        if (hiddenInput) {
          hiddenInput.value = segBtn.dataset.segVal;
        }
        group.querySelectorAll('.seg-btn').forEach(b => b.classList.remove('active'));
        segBtn.classList.add('active');
        if (inputId === 'cls-target-type') {
          const deskGroup = document.getElementById('cls-desk-group');
          if (deskGroup) deskGroup.style.display = segBtn.dataset.segVal === 'desk' ? 'block' : 'none';
        }
      }
      return;
    }

    const actionEl = e.target.closest('[data-action]');
    if (!actionEl) {
      const deskBtn = e.target.closest('[data-desk-id]');
      if (deskBtn && !deskBtn.disabled) {
        const state = global.YurtStore.getState();
        const deskId = deskBtn.dataset.deskId;
        if (state.currentUser?.role === 'admin') {
          global.YurtStore.updateUI({ adminSelectedDeskId: deskId });
        } else if (state.currentUser?.role === 'student') {
          global.YurtStore.updateUI({ selectedDeskId: deskId, bookingConflictError: false });
        }
        return;
      }
      if (e.target === modalRoot) closeModal();
      return;
    }

    const action = actionEl.dataset.action;
    const state = global.YurtStore.getState();

    switch (action) {
      case 'auth-role-tab': {
        const role = actionEl.dataset.role;
        authFormState.loginRoleTab = role;
        authFormState.username = role === 'admin' ? 'gorevli' : '240710666';
        authFormState.password = '';
        authFormState.errorMsg = '';
        authFormState.isLocked = false;
        render();
        break;
      }
      case 'toggle-pw-vis': {
        authFormState.showPassword = !authFormState.showPassword;
        render();
        break;
      }
      case 'quick-login': {
        const u = actionEl.dataset.user;
        const p = actionEl.dataset.pass;
        const res = global.YurtStore.login(u, p);
        if (!res.ok) {
          authFormState.errorMsg = res.message;
          authFormState.isLocked = !!res.locked;
          render();
        } else {
          authFormState.errorMsg = '';
          authFormState.isLocked = false;
          showToast(`Hoş geldin, ${res.user.name}!`, 'success');
        }
        break;
      }
      case 'switch-demo-role': {
        if (!state.currentUser) break;
        const target = state.currentUser.role === 'admin'
          ? { u: '240710666', p: '123456' }
          : { u: 'gorevli', p: 'admin123' };
        const res = global.YurtStore.login(target.u, target.p);
        if (res.ok) {
          showToast(`${res.user.role === 'admin' ? 'Yurt Görevlisi Admin Paneline' : 'Öğrenci Görünümüne'} geçildi.`, 'info');
        }
        break;
      }
      case 'logout': {
        global.YurtStore.logout();
        authFormState.password = '';
        authFormState.errorMsg = '';
        break;
      }
      case 'open-notifications': {
        openNotificationsModal();
        break;
      }
      case 'close-modal': {
        closeModal();
        break;
      }

      // Öğrenci Navigasyonu & Randevu Akışı
      case 'student-tab': {
        global.YurtStore.updateUI({ studentTab: actionEl.dataset.tab });
        break;
      }
      case 'new-booking-shortcut': {
        global.YurtStore.updateUI({ studentTab: 'home', bookingStep: 'halls', bookingConflictError: false });
        break;
      }
      case 'select-hall': {
        global.YurtStore.updateUI({
          selectedHallId: actionEl.dataset.hallId,
          selectedDeskId: null,
          bookingStep: 'datetime',
          bookingConflictError: false
        });
        break;
      }
      case 'goto-step': {
        const step = actionEl.dataset.step;
        global.YurtStore.updateUI({
          bookingStep: step,
          bookingConflictError: false
        });
        break;
      }
      case 'select-date': {
        global.YurtStore.updateUI({ selectedDate: actionEl.dataset.date, selectedDeskId: null });
        break;
      }
      case 'select-hour': {
        global.YurtStore.updateUI({ selectedStartHour: Number(actionEl.dataset.hour), selectedDeskId: null });
        break;
      }
      case 'select-duration': {
        global.YurtStore.updateUI({ selectedDuration: Number(actionEl.dataset.duration), selectedDeskId: null });
        break;
      }
      case 'set-desk-view': {
        global.YurtStore.updateUI({ deskViewMode: actionEl.dataset.mode });
        break;
      }
      case 'confirm-booking': {
        const res = global.YurtStore.createReservation({
          hallId: state.ui.selectedHallId,
          deskId: state.ui.selectedDeskId,
          date: state.ui.selectedDate,
          startHour: state.ui.selectedStartHour,
          duration: state.ui.selectedDuration
        });
        if (res.ok) {
          showToast('Randevun onaylandı! 15 dakika içinde check-in yapmayı unutma.', 'success');
        } else {
          showToast(res.message, 'error');
        }
        break;
      }
      case 'open-qr-scanner': {
        global.YurtStore.updateUI({
          qrFlow: { resId: actionEl.dataset.resId, step: 'scan', scannedCode: '' }
        });
        break;
      }
      case 'qr-simulate': {
        const resId = actionEl.dataset.resId;
        const code = actionEl.dataset.code;
        const locOk = actionEl.dataset.loc === '1';
        const r = global.YurtStore.verifyQrCheckIn(resId, {
          scannedCode: code,
          locationVerified: locOk,
          wifiVerified: locOk
        });
        if (r.ok) {
          showToast('QR Check-in tamamlandı! İyi çalışmalar.', 'success');
        } else {
          showToast(r.message, 'error');
        }
        break;
      }
      case 'qr-retry': {
        if (state.ui.qrFlow) {
          global.YurtStore.updateUI({
            qrFlow: { ...state.ui.qrFlow, step: 'scan' }
          });
        }
        break;
      }
      case 'qr-close': {
        global.YurtStore.updateUI({ qrFlow: null });
        break;
      }
      case 'checkin-res': {
        global.YurtStore.checkInReservation(actionEl.dataset.resId);
        showToast('Check-in başarılı! İyi çalışmalar.', 'success');
        break;
      }
      case 'cancel-res': {
        const r = global.YurtStore.cancelReservation(actionEl.dataset.resId);
        if (r.earlyCheckout && r.refundedHours > 0) {
          showToast(`Erken çıkış yapıldı · ${r.refundedHours} saat günlük kotana iade edildi.`, 'success');
        } else {
          showToast('Rezervasyon sonlandırıldı.', 'info');
        }
        break;
      }
      case 'cancel-res-late': {
        global.YurtStore.cancelReservation(actionEl.dataset.resId, { forceLatePenalty: true });
        showToast('Son 30 dakikada iptal edildiği için bu seansın kotası yandı.', 'error');
        break;
      }
      case 'start-break': {
        const r = global.YurtStore.startBreak(actionEl.dataset.resId);
        if (r.ok) showToast('15 dakikalık molan başladı. Masan "Molada" olarak işaretlendi.', 'info');
        break;
      }
      case 'end-break': {
        global.YurtStore.endBreak(actionEl.dataset.resId);
        showToast('Moladan dönüldü! Çalışma oturumun devam ediyor.', 'success');
        break;
      }
      case 'demo-expire-res': {
        global.YurtStore.simulateTimeoutForReservation(actionEl.dataset.resId);
        showToast('Süre dolumu simüle edildi! Otomatik işlem uygulandı.', 'info');
        break;
      }
      case 'demo-reminder-preview': {
        global.YurtStore.triggerReminderPreview();
        showToast('15 dk öncesi hatırlatma bildirimi tetiklendi.', 'info');
        break;
      }
      case 'dismiss-reminder-preview': {
        global.YurtStore.updateUI({ pushReminderBanner: null });
        break;
      }

      // Admin Aksiyonları
      case 'admin-tab': {
        global.YurtStore.updateUI({ adminTab: actionEl.dataset.tab });
        break;
      }
      case 'admin-open-hall': {
        const hall = state.halls.find(h => h.id === actionEl.dataset.hallId);
        global.YurtStore.updateUI({
          adminTab: 'halls',
          adminSelectedHallId: actionEl.dataset.hallId,
          adminSelectedDeskId: hall?.desks[0]?.id || null
        });
        break;
      }
      case 'admin-select-hall': {
        const hall = state.halls.find(h => h.id === actionEl.dataset.hallId);
        global.YurtStore.updateUI({
          adminSelectedHallId: actionEl.dataset.hallId,
          adminSelectedDeskId: hall?.desks[0]?.id || null
        });
        break;
      }
      case 'admin-set-view': {
        global.YurtStore.updateUI({ adminDeskViewMode: actionEl.dataset.mode });
        break;
      }
      case 'admin-toggle-hall': {
        const r = global.YurtStore.toggleHallMaintenance(actionEl.dataset.hallId, 'Temizlik / Bakım nedeniyle görevli tarafından kapatıldı');
        if (r.ok) {
          showToast(
            r.closed
              ? `Salon kapatıldı.${r.cancelledCount > 0 ? ' Etkilenen ' + r.cancelledCount + ' randevu iptal edildi.' : ''}`
              : 'Salon tekrar kullanıma açıldı.',
            r.closed ? 'info' : 'success'
          );
        }
        break;
      }
      case 'admin-toggle-desk': {
        const reasonEl = document.getElementById('desk-close-reason');
        const reason = reasonEl ? reasonEl.value.trim() : '';
        const r = global.YurtStore.toggleDeskMaintenance(actionEl.dataset.hallId, actionEl.dataset.deskId, reason);
        if (r.ok) {
          showToast(
            r.closed
              ? `Masa bakıma kapatıldı.${r.cancelledCount > 0 ? ' ' + r.cancelledCount + ' aktif randevu iptal edildi.' : ''}`
              : 'Masa tekrar kullanıma açıldı.',
            'info'
          );
        }
        break;
      }
      case 'admin-toggle-outlet': {
        global.YurtStore.toggleDeskOutlet(actionEl.dataset.hallId, actionEl.dataset.deskId);
        showToast('Masa priz özelliği güncellendi.', 'success');
        break;
      }
      case 'admin-end-res': {
        global.YurtStore.adminForceEndReservation(actionEl.dataset.resId);
        showToast('Öğrenci oturumu sonlandırıldı ve masa boşa çıkarıldı.', 'info');
        break;
      }
      case 'admin-remove-closure': {
        global.YurtStore.removeClosure(actionEl.dataset.closureId);
        showToast('Planlı kapatma kaydı kaldırıldı.', 'info');
        break;
      }
      case 'admin-run-sweep': {
        const changed = global.YurtStore.processExpirations();
        showToast(changed ? 'Süresi dolan randevu/molalar otomatik iptal edildi.' : 'Süresi dolmuş kayıt bulunamadı.', 'info');
        break;
      }
      case 'admin-reset-penalty': {
        global.YurtStore.adminResetPenalty(actionEl.dataset.studentId);
        showToast('Öğrencinin ceza puanları ve askı durumu sıfırlandı.', 'success');
        break;
      }
      case 'print-qr-labels': {
        window.print();
        break;
      }
      case 'reset-demo': {
        global.YurtStore.resetDemo();
        showToast('Tüm demo verileri başlangıç durumuna sıfırlandı.', 'success');
        break;
      }
    }
  });

  // Checkbox & select değişiklikleri
  document.addEventListener('change', function (e) {
    const target = e.target;
    if (target.dataset.action === 'toggle-outlets') {
      global.YurtStore.updateUI({ onlyOutlets: target.checked, selectedDeskId: null });
    } else if (target.dataset.action === 'toggle-race-sim') {
      global.YurtStore.updateUI({ simulateRaceConflict: target.checked });
    } else if (target.id === 'cls-target-type') {
      const deskGroup = document.getElementById('cls-desk-group');
      if (deskGroup) deskGroup.style.display = target.value === 'desk' ? 'block' : 'none';
    } else if (target.id === 'cls-hall') {
      const state = global.YurtStore.getState();
      const hall = state.halls.find(h => h.id === target.value);
      const deskSelect = document.getElementById('cls-desk');
      if (hall && deskSelect) {
        deskSelect.innerHTML = hall.desks.map(d => `<option value="${d.id}">${d.code} · ${escapeHtml(d.zone)}</option>`).join('');
      }
    }
  });

  // Input sync (login input değerlerinin re-render'da korunması)
  document.addEventListener('input', function (e) {
    if (e.target.id === 'auth-username') {
      authFormState.username = e.target.value;
    } else if (e.target.id === 'auth-password') {
      authFormState.password = e.target.value;
    }
  });

  // Form submit olayları
  document.addEventListener('submit', function (e) {
    if (e.target.id === 'login-form') {
      e.preventDefault();
      const username = e.target.username.value;
      const password = e.target.password.value;
      authFormState.username = username;
      authFormState.password = password;

      const res = global.YurtStore.login(username, password);
      if (!res.ok) {
        authFormState.errorMsg = res.message;
        authFormState.isLocked = !!res.locked;
        render();
      } else {
        authFormState.errorMsg = '';
        authFormState.isLocked = false;
        showToast(`Giriş başarılı · ${res.user.name}`, 'success');
      }
    } else if (e.target.id === 'closure-form') {
      e.preventDefault();
      const fd = new FormData(e.target);
      const res = global.YurtStore.addScheduledClosure({
        targetType: fd.get('targetType'),
        hallId: fd.get('hallId'),
        deskId: fd.get('deskId'),
        date: fd.get('date'),
        startHour: fd.get('startHour'),
        endHour: fd.get('endHour'),
        allDay: fd.get('allDay') === 'on',
        reasonType: fd.get('reasonType'),
        reason: fd.get('reasonType')
      });
      if (res.ok) {
        showToast(
          `Kapatma aralığı kaydedildi.${res.cancelledCount > 0 ? ' Çakışan ' + res.cancelledCount + ' randevu iptal edildi ve öğrencilere bildirildi.' : ''}`,
          'success'
        );
      }
    }
  });

  // 1 saniyelik canlı sayaç güncelleyici + otomatik süre aşımı kontrolü
  setInterval(function () {
    global.YurtStore.processExpirations();
    const now = Date.now();
    document.querySelectorAll('[data-countdown-target]').forEach(el => {
      const target = Number(el.dataset.countdownTarget);
      if (!Number.isNaN(target)) {
        el.textContent = formatCountdown(target - now);
      }
    });
  }, 1000);

  global.YurtStore.subscribe(render);
  global.YurtStore.processExpirations();
  render();
})(window);
