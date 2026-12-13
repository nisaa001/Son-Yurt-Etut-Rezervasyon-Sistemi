(function (global) {
  'use strict';

  const TURKISH_DAYS = ['Paz', 'Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt'];
  const TURKISH_DAYS_FULL = ['Pazar', 'Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi'];
  const TURKISH_MONTHS = [
    'Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
    'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'
  ];

  // Başlangıç tarihini sistem tarihine göre üretir (7 günlük pencere)
  function buildDateWindow() {
    const base = new Date();
    base.setHours(0, 0, 0, 0);
    const list = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(base);
      d.setDate(base.getDate() + i);
      const iso = toLocalISODate(d);
      list.push({
        iso,
        shortDay: TURKISH_DAYS[d.getDay()],
        fullDay: TURKISH_DAYS_FULL[d.getDay()],
        dayNum: d.getDate(),
        monthName: TURKISH_MONTHS[d.getMonth()],
        year: d.getFullYear(),
        labelLong: `${d.getDate()} ${TURKISH_MONTHS[d.getMonth()]} ${d.getFullYear()}, ${TURKISH_DAYS_FULL[d.getDay()]}`
      });
    }
    return list;
  }

  function toLocalISODate(d) {
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${y}-${m}-${day}`;
  }

  // Tüm saat dilimleri (08:00 - 01:00; 01:00-02:00 temizlik nedeniyle kapalı)
  const TIME_SLOTS = [
    { hour: 9, label: '09:00', period: 'gunduz', cleaningLocked: false },
    { hour: 10, label: '10:00', period: 'gunduz', cleaningLocked: false },
    { hour: 11, label: '11:00', period: 'gunduz', cleaningLocked: false },
    { hour: 12, label: '12:00', period: 'gunduz', cleaningLocked: false },
    { hour: 13, label: '13:00', period: 'gunduz', cleaningLocked: false },
    { hour: 14, label: '14:00', period: 'gunduz', cleaningLocked: false },
    { hour: 15, label: '15:00', period: 'gunduz', cleaningLocked: false },
    { hour: 16, label: '16:00', period: 'gunduz', cleaningLocked: false },
    { hour: 17, label: '17:00', period: 'aksam', cleaningLocked: false },
    { hour: 18, label: '18:00', period: 'aksam', cleaningLocked: false },
    { hour: 19, label: '19:00', period: 'aksam', cleaningLocked: false },
    { hour: 20, label: '20:00', period: 'aksam', cleaningLocked: false },
    { hour: 21, label: '21:00', period: 'aksam', cleaningLocked: false },
    { hour: 22, label: '22:00', period: 'aksam', cleaningLocked: false },
    { hour: 23, label: '23:00', period: 'aksam', cleaningLocked: false },
    { hour: 0, label: '00:00', period: 'aksam', cleaningLocked: false },
    { hour: 1, label: '01:00', period: 'aksam', cleaningLocked: true }
  ];

  // Demo kullanıcı hesapları
  const DEMO_USERS = [
    {
      id: 'stu-1',
      role: 'student',
      username: '240710666',
      password: '123456',
      name: 'Nisanur Gündüz',
      initials: 'NG',
      studentNo: '240710666',
      block: 'A Blok · Oda 204'
    },
    {
      id: 'stu-2',
      role: 'student',
      username: '250710061',
      password: '123456',
      name: 'Sümeyye Kazan',
      initials: 'SK',
      studentNo: '250710061',
      block: 'A Blok · Oda 112'
    },
    {
      id: 'stu-3',
      role: 'student',
      username: '250710033',
      password: '123456',
      name: 'Furkan Samet Çayır',
      initials: 'FÇ',
      studentNo: '250710033',
      block: 'B Blok · Oda 308'
    },
    {
      id: 'admin-1',
      role: 'admin',
      username: 'gorevli',
      password: 'admin123',
      name: 'Yurt Görevlisi',
      initials: 'YG',
      staffNo: 'GÖREV-01',
      title: 'A-B-C Blok Salon Sorumlusu'
    }
  ];

  function createDesksForHall(hallId, count, outletPattern, windowCols) {
    const desks = [];
    const cols = 5;
    for (let i = 1; i <= count; i++) {
      const code = `M${String(i).padStart(2, '0')}`;
      const row = Math.floor((i - 1) / cols);
      const col = (i - 1) % cols;
      const isWindow = windowCols.includes(col);
      const hasOutlet = outletPattern(i, row, col);
      let zone = 'Orta Çalışma Alanı';
      if (col === 4) zone = 'Pencere Kenarı';
      else if (col === 0) zone = 'Duvar Priz Hattı';
      else if (row === 0) zone = 'Tahta Önü';

      desks.push({
        id: `${hallId}-${code}`,
        hallId,
        code,
        number: i,
        row,
        col,
        zone,
        hasOutlet,
        isWindow,
        maintenanceClosed: false,
        maintenanceReason: ''
      });
    }
    return desks;
  }

  // Salon tanımları (Gereksinim raporu & Figma ekranları ile birebir uyumlu)
  const INITIAL_HALLS = [
    {
      id: 'hall-a1',
      name: 'A Blok 1. Kat Etüt Salonu',
      shortName: 'A Blok · 1. Kat',
      floor: '1. Kat',
      capacity: 40,
      cols: 5,
      hasVentilationNote: '2 Pencere · Doğal Havalandırma',
      description: 'Sessiz bireysel çalışma salonu. Duvar hattı ve pencere kenarı masalarda priz bulunur.',
      maintenanceClosed: false,
      maintenanceReason: '',
      desks: createDesksForHall(
        'hall-a1',
        40,
        (i, row, col) => col === 0 || col === 4 || [3, 11, 18, 24, 28, 33, 38].includes(i),
        [4]
      )
    },
    {
      id: 'hall-b2',
      name: 'B Blok 2. Kat Etüt Salonu',
      shortName: 'B Blok · 2. Kat',
      floor: '2. Kat',
      capacity: 30,
      cols: 5,
      hasVentilationNote: 'Klima & Çift Pencere',
      description: 'Bilgisayarlı çalışma ağırlıklı salon. Masaların büyük çoğunluğu prizlidir.',
      maintenanceClosed: false,
      maintenanceReason: '',
      desks: createDesksForHall(
        'hall-b2',
        30,
        (i, row, col) => col !== 2 || row % 2 === 0,
        [4]
      )
    },
    {
      id: 'hall-c0',
      name: 'C Blok Zemin Kat Etüt Salonu',
      shortName: 'C Blok · Zemin Kat',
      floor: 'Zemin Kat',
      capacity: 40,
      cols: 5,
      hasVentilationNote: 'Geniş Çalışma Alanı',
      description: 'Yurt giriş katında yer alan yüksek kapasiteli etüt salonu.',
      maintenanceClosed: false,
      maintenanceReason: '',
      desks: createDesksForHall(
        'hall-c0',
        40,
        (i, row, col) => col === 0 || col === 3 || col === 4 || i % 4 === 0,
        [4]
      )
    }
  ];

  // A Blok M21'i Figma ekranındaki gibi varsayılan arızalı/kapalı gösterelim
  INITIAL_HALLS[0].desks.find(d => d.code === 'M21').maintenanceClosed = true;
  INITIAL_HALLS[0].desks.find(d => d.code === 'M21').maintenanceReason = 'Sandalye ayağı gevşek / Bakımda';

  // Başlangıç doluluk senaryosu (Figma görseli ile uyumlu: A Blok 28/40, B Blok 15/30, C Blok 38/40)
  function buildSeedReservations(todayIso) {
    const list = [];
    const now = Date.now();
    let seq = 1;

    function addOtherRes(hallId, deskCode, startHour, duration, status, studentNo) {
      list.push({
        id: `res-seed-${seq++}`,
        hallId,
        deskId: `${hallId}-${deskCode}`,
        deskCode,
        studentId: `other-${studentNo}`,
        studentNo,
        date: todayIso,
        startHour,
        duration,
        status, // 'pending_checkin' | 'checked_in' | 'on_break'
        createdAt: now - 25 * 60 * 1000,
        checkinDeadlineAt: now + 10 * 60 * 1000,
        checkedInAt: status === 'checked_in' || status === 'on_break' ? now - 12 * 60 * 1000 : null,
        sessionEndAt: now + (duration * 60 - 12) * 60 * 1000,
        breakUsed: status === 'on_break',
        breakStartedAt: status === 'on_break' ? now - 5 * 60 * 1000 : null,
        breakDeadlineAt: status === 'on_break' ? now + 25 * 60 * 1000 : null,
        isSeed: true
      });
    }

    // A Blok 1. Kat: Figma 07-Masa-Secimi ile uyumlu durumlar (19:00-21:00)
    // Boş olanlar: M03, M09, M11, M18, M20, M24, M28 + M31, M33, M35, M37, M39 (toplam 12 boş, 1 kapalı M21, 27 dolu/molada -> 28/40 dolu görünüm)
    const aOccupied = [
      'M01', 'M02', 'M04', 'M05', 'M06', 'M08', 'M10', 'M12', 'M13', 'M14',
      'M16', 'M17', 'M19', 'M22', 'M23', 'M25', 'M26', 'M27', 'M29',
      'M32', 'M34', 'M36', 'M38', 'M40'
    ];
    const aOnBreak = ['M07', 'M15', 'M30'];

    aOccupied.forEach((code, idx) => {
      addOtherRes('hall-a1', code, 19, 2, idx % 5 === 0 ? 'pending_checkin' : 'checked_in', `240719${String(idx + 10).padStart(3, '0')}`);
    });
    aOnBreak.forEach((code, idx) => {
      addOtherRes('hall-a1', code, 19, 2, 'on_break', `240718${String(idx + 10).padStart(3, '0')}`);
    });

    // B Blok 2. Kat: 15/30 dolu
    for (let i = 1; i <= 15; i++) {
      const code = `M${String(i * 2 - 1).padStart(2, '0')}`;
      addOtherRes('hall-b2', code, 19, 2, i % 4 === 0 ? 'on_break' : 'checked_in', `250712${String(i).padStart(3, '0')}`);
    }

    // C Blok Zemin Kat: 38/40 dolu (sadece M12 ve M29 boş)
    for (let i = 1; i <= 40; i++) {
      const code = `M${String(i).padStart(2, '0')}`;
      if (code === 'M12' || code === 'M29') continue;
      addOtherRes('hall-c0', code, 19, 2, i % 7 === 0 ? 'on_break' : 'checked_in', `230715${String(i).padStart(3, '0')}`);
    }

    return list;
  }

  global.YurtData = {
    buildDateWindow,
    toLocalISODate,
    TIME_SLOTS,
    DEMO_USERS,
    INITIAL_HALLS,
    buildSeedReservations
  };
})(window);
