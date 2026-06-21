// ─────────────────────────────────────────────
//  Süper Kahraman Baba — Dynamic Card Generator
//  Kart, meslek ve hobiye göre tamamen değişir
// ─────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {

  const formSection   = document.getElementById('formSection');
  const resultSection = document.getElementById('resultSection');
  const generateBtn   = document.getElementById('generateBtn');
  const downloadBtn   = document.getElementById('downloadBtn');
  const backBtn       = document.getElementById('backBtn');
  const canvas        = document.getElementById('heroCard');
  const ctx           = canvas.getContext('2d');

  initParticles();

  /* ══════════════════════════════════════════════════
     MESLEK VE HOBİ VERİTABANI
     ══════════════════════════════════════════════════ */
  const JOB_THEMES = {
    mühendis:    { color1: '#4facfe', color2: '#00f2fe', accent: '#0984e3', powers: ['Analitik Düşünce', 'Problem Çözme', 'Teknik Zeka'], accessory: 'wrench',       scene: 'city' },
    doktor:      { color1: '#43e97b', color2: '#38f9d7', accent: '#00b894', powers: ['Şifa Gücü', 'Empati', 'Soğukkanlılık'], accessory: 'stethoscope',  scene: 'city' },
    öğretmen:    { color1: '#fa709a', color2: '#fee140', accent: '#e17055', powers: ['Sabır', 'İlham Verme', 'Bilgelik'], accessory: 'book',          scene: 'sunset' },
    avukat:      { color1: '#a18cd1', color2: '#fbc2eb', accent: '#6c5ce7', powers: ['Adalet Kalkanı', 'İkna', 'Strateji'], accessory: 'scale',        scene: 'city' },
    polis:       { color1: '#667eea', color2: '#764ba2', accent: '#5f27cd', powers: ['Koruma', 'Cesaret', 'Adalet'], accessory: 'shield',        scene: 'city' },
    asker:       { color1: '#636e72', color2: '#4ca1af', accent: '#2d3436', powers: ['Dayanıklılık', 'Disiplin', 'Kahramanlık'], accessory: 'star',    scene: 'mountain' },
    şoför:       { color1: '#f7971e', color2: '#ffd200', accent: '#e67e22', powers: ['Yol Bilgisi', 'Refleks', 'Sabır'], accessory: 'wheel',        scene: 'sunset' },
    aşçı:        { color1: '#ff9a9e', color2: '#fecfef', accent: '#fd79a8', powers: ['Lezzet Ustası', 'Yaratıcılık', 'Damak Tadı'], accessory: 'chef',  scene: 'sunset' },
    esnaf:       { color1: '#ffecd2', color2: '#fcb69f', accent: '#e17055', powers: ['Ticaret Zekası', 'Pazarlık', 'Girişimcilik'], accessory: 'coin',  scene: 'city' },
    çiftçi:      { color1: '#56ab2f', color2: '#a8e063', accent: '#27ae60', powers: ['Doğa Gücü', 'Dayanıklılık', 'Sabır'], accessory: 'leaf',        scene: 'forest' },
    pilot:       { color1: '#0052d4', color2: '#65c7f7', accent: '#0984e3', powers: ['Göklerin Efendisi', 'Soğukkanlılık', 'Hassasiyet'], accessory: 'wing', scene: 'sky' },
    mimar:       { color1: '#c471f5', color2: '#fa71cd', accent: '#a55eea', powers: ['Vizyon', 'Yaratıcılık', 'Estetik'], accessory: 'ruler',        scene: 'city' },
    programcı:   { color1: '#00c9ff', color2: '#92fe9d', accent: '#00cec9', powers: ['Kod Büyücüsü', 'Mantık', 'Hız'], accessory: 'code',          scene: 'cyber' },
    yazılımcı:   { color1: '#00c9ff', color2: '#92fe9d', accent: '#00cec9', powers: ['Kod Büyücüsü', 'Mantık', 'Hız'], accessory: 'code',          scene: 'cyber' },
    memur:       { color1: '#74b9ff', color2: '#a29bfe', accent: '#0984e3', powers: ['Düzen', 'Sorumluluk', 'Titizlik'], accessory: 'document',      scene: 'city' },
    emekli:      { color1: '#f9d423', color2: '#ff4e50', accent: '#fdcb6e', powers: ['Tecrübe', 'Hikaye Anlatma', 'Bilgelik'], accessory: 'star',    scene: 'sunset' },
    işçi:        { color1: '#f7971e', color2: '#ffd200', accent: '#e67e22', powers: ['Güç', 'Dayanıklılık', 'Azim'], accessory: 'wrench',            scene: 'city' },
    müdür:       { color1: '#667eea', color2: '#764ba2', accent: '#5f27cd', powers: ['Liderlik', 'Strateji', 'Vizyon'], accessory: 'star',            scene: 'city' },
    berber:      { color1: '#e17055', color2: '#fab1a0', accent: '#d63031', powers: ['Ustalık', 'Estetik', 'Sabır'], accessory: 'scissors',          scene: 'sunset' },
    tamirci:     { color1: '#fdcb6e', color2: '#f39c12', accent: '#e67e22', powers: ['Altın Eller', 'Çözüm Odaklılık', 'Teknik Zeka'], accessory: 'wrench', scene: 'city' },
    kaptan:      { color1: '#0984e3', color2: '#74b9ff', accent: '#0652DD', powers: ['Deniz Bilgisi', 'Liderlik', 'Cesaret'], accessory: 'anchor',    scene: 'sea' },
    balıkçı:     { color1: '#0984e3', color2: '#74b9ff', accent: '#0652DD', powers: ['Sabır', 'Doğa Bilgisi', 'Dayanıklılık'], accessory: 'fishrod',  scene: 'sea' },
    default:     { color1: '#ff6b6b', color2: '#ffd93d', accent: '#e74c3c', powers: ['Süper Güç', 'Liderlik', 'Cesaret'], accessory: 'star',          scene: 'default' },
  };

  const HOBBY_SCENES = {
    balık:       'sea',     futbol:      'stadium',  basketbol:   'stadium',  yüzme:       'sea',
    müzik:       'sunset',  gitar:       'sunset',   satranç:     'cyber',    yürüyüş:    'mountain',
    bisiklet:    'mountain', bahçe:      'forest',   yemek:       'sunset',   okuma:       'sunset',
    fotoğraf:    'sunset',  avcılık:     'forest',   araba:       'city',     koşu:        'mountain',
    kamp:        'forest',  doğa:        'mountain', seyahat:     'sky',      tenis:       'stadium',
    golf:        'forest',  yoga:        'sunset',   oyun:        'cyber',    sinema:      'city',
    resim:       'sunset',  dağcılık:    'mountain', tiyatro:     'city',     dans:        'city',
  };

  const HOBBY_ITEMS = {
    balık:     { emoji: '🎣', objects: 'fish' },
    futbol:    { emoji: '⚽', objects: 'ball' },
    basketbol: { emoji: '🏀', objects: 'ball' },
    yüzme:     { emoji: '🏊', objects: 'waves' },
    müzik:     { emoji: '🎵', objects: 'notes' },
    gitar:     { emoji: '🎸', objects: 'notes' },
    satranç:   { emoji: '♟️', objects: 'chess' },
    yürüyüş:  { emoji: '🥾', objects: 'trail' },
    bisiklet:  { emoji: '🚴', objects: 'trail' },
    bahçe:     { emoji: '🌻', objects: 'flowers' },
    yemek:     { emoji: '🍳', objects: 'food' },
    okuma:     { emoji: '📖', objects: 'books' },
    fotoğraf:  { emoji: '📷', objects: 'camera' },
    avcılık:   { emoji: '🏹', objects: 'target' },
    araba:     { emoji: '🏎️', objects: 'speed' },
    koşu:      { emoji: '🏃', objects: 'trail' },
    kamp:      { emoji: '⛺', objects: 'campfire' },
    doğa:      { emoji: '🏔️', objects: 'trail' },
    seyahat:   { emoji: '🌍', objects: 'globe' },
    tenis:     { emoji: '🎾', objects: 'ball' },
    golf:      { emoji: '⛳', objects: 'flag' },
    yoga:      { emoji: '🧘', objects: 'zen' },
    oyun:      { emoji: '🎮', objects: 'gamepad' },
    sinema:    { emoji: '🎬', objects: 'film' },
    resim:     { emoji: '🎨', objects: 'palette' },
    dağcılık:  { emoji: '🧗', objects: 'trail' },
  };

  function getJobTheme(job) {
    const key = job.toLowerCase().trim();
    for (const [k, v] of Object.entries(JOB_THEMES)) {
      if (key.includes(k) || k.includes(key)) return v;
    }
    return JOB_THEMES.default;
  }

  function getHobbyInfo(hobby) {
    const key = hobby.toLowerCase().trim();
    for (const [k, v] of Object.entries(HOBBY_ITEMS)) {
      if (key.includes(k) || k.includes(key)) return v;
    }
    return { emoji: '⭐', objects: 'stars' };
  }

  function getHobbyScene(hobby) {
    const key = hobby.toLowerCase().trim();
    for (const [k, v] of Object.entries(HOBBY_SCENES)) {
      if (key.includes(k) || k.includes(key)) return v;
    }
    return null;
  }

  function rand(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }

  /* ══════════════════════════════════════════════════
     ANA KART ÇİZİMİ — YATAY LAYOUT
     Sol: Kahraman  |  Sağ: Bilgiler
     ══════════════════════════════════════════════════ */
  function drawCard(name, job, hobby) {
    const W = 1100, H = 600;
    canvas.width = W;
    canvas.height = H;

    const theme     = getJobTheme(job);
    const hobbyInfo = getHobbyInfo(hobby);
    const sceneType = getHobbyScene(hobby) || theme.scene || 'default';

    // Sol panel genişliği (kahraman alanı)
    const LEFT = W * 0.42;
    // Sağ panel başlangıcı
    const RX = LEFT + 30;
    // Sağ panel genişliği
    const RW = W - RX - 40;
    // Sağ panel merkezi
    const RC = RX + RW / 2;

    // ─── 1. ARKA PLAN SAHNESİ ───
    drawScene(W, H, sceneType, theme);

    // ─── 2. Sol alan: Glow + Burst + Kahraman ───
    const heroCX = LEFT / 2 + 10;
    const heroCY = H / 2 - 10;

    drawActionBurst(heroCX, heroCY, 180, theme.color1);
    drawGlow(ctx, heroCX, heroCY, 200, theme.color1, 0.18);
    drawGlow(ctx, heroCX, heroCY + 20, 140, theme.color2, 0.12);

    // Hobi objeleri sol panele
    drawHobbyObjects(LEFT, H, hobbyInfo.objects, theme);

    // Süper Kahraman
    drawSuperhero(heroCX, heroCY, theme, name);

    // ─── 3. Dikey ayırıcı ───
    const divGrad = ctx.createLinearGradient(LEFT, 30, LEFT, H - 30);
    divGrad.addColorStop(0, 'rgba(255,255,255,0)');
    divGrad.addColorStop(0.3, theme.color1 + '44');
    divGrad.addColorStop(0.5, theme.color1 + '66');
    divGrad.addColorStop(0.7, theme.color2 + '44');
    divGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = divGrad;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(LEFT, 30);
    ctx.lineTo(LEFT, H - 30);
    ctx.stroke();

    // ─── 4. Sağ panel: İsim ───
    ctx.textAlign = 'center';
    ctx.textBaseline = 'alphabetic';

    // "SÜPER KAHRAMAN BABA" üst başlık
    ctx.font = '700 13px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.fillText('⚡ SÜPER KAHRAMAN BABA ⚡', RC, 50);

    // İsim
    ctx.font = '900 40px "Inter", sans-serif';
    const nameGrad = ctx.createLinearGradient(RX, 60, RX + RW, 100);
    nameGrad.addColorStop(0, theme.color1);
    nameGrad.addColorStop(1, theme.color2);
    ctx.fillStyle = nameGrad;
    ctx.fillText(name.toUpperCase(), RC, 95);

    // İsim altı çizgisi
    const underW = Math.min(ctx.measureText(name.toUpperCase()).width + 20, RW);
    const ulGrad = ctx.createLinearGradient(RC - underW / 2, 0, RC + underW / 2, 0);
    ulGrad.addColorStop(0, 'transparent');
    ulGrad.addColorStop(0.5, theme.color1 + '88');
    ulGrad.addColorStop(1, 'transparent');
    ctx.strokeStyle = ulGrad;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(RC - underW / 2, 105);
    ctx.lineTo(RC + underW / 2, 105);
    ctx.stroke();

    // ─── 5. Meslek & Hobi etiketleri ───
    const tagY = 125;
    const jobText = `💼 ${job}`;
    const hobbyText = `${hobbyInfo.emoji} ${hobby}`;
    ctx.font = '600 13px "Inter", sans-serif';
    const jobW = ctx.measureText(jobText).width + 24;
    const hobbyW = ctx.measureText(hobbyText).width + 24;
    const totalTagW = jobW + 10 + hobbyW;
    const tagStartX = RC - totalTagW / 2;

    drawPillTag(ctx, tagStartX, tagY, jobText, theme.color1);
    drawPillTag(ctx, tagStartX + jobW + 10, tagY, hobbyText, theme.color2);

    // ─── 6. Ayırıcı çizgi ───
    drawDivider(ctx, RX, 170, RW);

    // ─── 7. SÜPER GÜÇLER başlığı ───
    ctx.font = '800 12px "Inter", sans-serif';
    ctx.fillStyle = theme.color1;
    ctx.textAlign = 'center';
    ctx.fillText('━━ SÜPER GÜÇLER ━━', RC, 195);

    // ─── 8. Güç barları ───
    // Büyük baba güçleri havuzu — her seferinde rastgele 3 tanesi seçilir
    const BABA_POWERS_POOL = [
      'Her Şeyi Tamir Etme',
      'Kumandayı Bulma',
      'Pazarlık Yapma',
      'Mangal Yakma',
      'Yol Tarifi Bilme',
      'Araç Park Etme',
      'Erken Kalkma',
      'Uyuyakalma',
      'Koltukta Uyuma',
      'Fıkra Anlatma',
      'Nasihat Verme',
      'Çay Demleme',
      'TV Uzaktan Kumanda',
      'Hesap Ödeme',
      'Kapıyı Kilitleme Kontrolü',
      'Haber İzleme Gücü',
      'Dolap Tamir Etme',
      'Bahçe Sulama',
      'Ampul Değiştirme',
      'Eşyaları Bulma',
      'Sabır Gücü',
      'Koruyucu Kalkan',
      'Süper Hafıza',
      'Strateji Üretme',
      'Battaniye Çalma',
      'Son Sözü Söyleme',
      'Otopark Bulma',
      'WiFi Şifresini Bilme',
      'Doğru Yolu Bilme',
      'Buzdolabını Kontrol',
    ];
    // Havuzdan rastgele 3 tane seç
    const shuffled = [...BABA_POWERS_POOL].sort(() => Math.random() - 0.5);
    const pickedBaba = shuffled.slice(0, 3);

    const powers = [
      { label: theme.powers[0], value: rand(90, 100) },
      { label: theme.powers[1], value: rand(85, 99) },
      { label: theme.powers[2], value: rand(88, 100) },
      { label: pickedBaba[0], value: rand(90, 100) },
      { label: pickedBaba[1], value: rand(88, 99) },
      { label: pickedBaba[2], value: rand(92, 100) },
    ];

    let py = 220;
    powers.forEach(p => {
      drawPowerBar(ctx, RX, py, RW, p.label, p.value, theme.color1, theme.color2);
      py += 38;
    });

    // ─── 9. Footer ───
    ctx.font = '600 12px "Inter", sans-serif';
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.textAlign = 'center';
    ctx.fillText('💛 Babalar Günün Kutlu Olsun! · 2026 💛', RC, H - 35);

    // ─── 10. Dekoratif glow sağ panelde ───
    drawGlow(ctx, RX + RW, H - 80, 100, theme.color2, 0.06);
    drawGlow(ctx, RX, 60, 80, theme.color1, 0.05);

    // ─── 11. Kart kenarlığı ───
    ctx.strokeStyle = theme.color1 + '33';
    ctx.lineWidth = 2;
    roundRect(ctx, 1, 1, W - 2, H - 2, 30, false, true);
  }

  /* ══════════════════════════════════════════════════
     ARKA PLAN SAHNELERİ (Hobi / Mesleğe göre)
     ══════════════════════════════════════════════════ */
  function drawScene(W, H, type, theme) {
    ctx.save();

    switch (type) {
      case 'sea': {
        // Deniz sahnesi
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0c2461');
        bg.addColorStop(0.35, '#1e3799');
        bg.addColorStop(0.5, '#4a69bd');
        bg.addColorStop(0.55, '#1e90ff');
        bg.addColorStop(1, '#0a0a2e');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        // Dalgalar
        for (let i = 0; i < 5; i++) {
          const waveY = H * 0.48 + i * 15;
          ctx.beginPath();
          ctx.moveTo(0, waveY);
          for (let x = 0; x < W; x += 30) {
            ctx.quadraticCurveTo(x + 15, waveY - 8 - Math.random() * 6, x + 30, waveY);
          }
          ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
          ctx.fillStyle = `rgba(30,144,255,${0.06 - i * 0.01})`;
          ctx.fill();
        }
        // Ay
        ctx.beginPath();
        ctx.arc(W - 100, 80, 35, 0, Math.PI * 2);
        ctx.fillStyle = '#ffeaa7';
        ctx.shadowColor = '#ffeaa7';
        ctx.shadowBlur = 30;
        ctx.fill();
        ctx.shadowBlur = 0;
        // Yıldızlar
        drawStars(W, H * 0.4);
        break;
      }

      case 'mountain': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0f0c29');
        bg.addColorStop(0.4, '#302b63');
        bg.addColorStop(1, '#0f0c29');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        // Dağlar
        ctx.fillStyle = '#1a1a4e';
        drawMountain(0, H * 0.42, W * 0.4, 180);
        ctx.fillStyle = '#252560';
        drawMountain(W * 0.25, H * 0.44, W * 0.5, 200);
        ctx.fillStyle = '#1e1e50';
        drawMountain(W * 0.55, H * 0.43, W * 0.5, 170);
        // Kar başlıkları
        ctx.fillStyle = 'rgba(255,255,255,0.15)';
        drawSnowCap(W * 0.2, H * 0.42 - 180, 40);
        drawSnowCap(W * 0.5, H * 0.44 - 200, 50);
        drawSnowCap(W * 0.8, H * 0.43 - 170, 35);
        drawStars(W, H * 0.35);
        break;
      }

      case 'forest': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0a1a0a');
        bg.addColorStop(0.3, '#1a3a1a');
        bg.addColorStop(0.5, '#0d2b0d');
        bg.addColorStop(1, '#0a0a1a');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        // Ağaçlar
        for (let i = 0; i < 8; i++) {
          const tx = rand(20, W - 20);
          const tHeight = rand(80, 150);
          drawTree(tx, H * 0.45, tHeight, i % 2 === 0 ? '#1a5c1a' : '#0d3d0d');
        }
        // Ateş böcekleri
        for (let i = 0; i < 20; i++) {
          ctx.beginPath();
          ctx.arc(rand(20, W - 20), rand(30, H * 0.45), Math.random() * 2 + 0.5, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(200,255,100,${Math.random() * 0.4 + 0.1})`;
          ctx.fill();
        }
        break;
      }

      case 'stadium': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0a1628');
        bg.addColorStop(0.4, '#1a2a4a');
        bg.addColorStop(1, '#0a0a1a');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        // Işık kuleleri
        for (const lx of [80, W - 80]) {
          ctx.fillStyle = '#333';
          ctx.fillRect(lx - 4, 40, 8, 120);
          ctx.fillStyle = '#555';
          roundRect(ctx, lx - 18, 30, 36, 20, 4, true);
          // Işık huzmesi
          ctx.beginPath();
          ctx.moveTo(lx - 15, 50);
          ctx.lineTo(lx < W / 2 ? lx + 100 : lx - 100, H * 0.45);
          ctx.lineTo(lx < W / 2 ? lx + 140 : lx - 140, H * 0.45);
          ctx.lineTo(lx + 15, 50);
          ctx.closePath();
          ctx.fillStyle = 'rgba(255,255,200,0.04)';
          ctx.fill();
        }
        // Seyirci
        for (let i = 0; i < 100; i++) {
          ctx.beginPath();
          ctx.arc(rand(20, W - 20), rand(H * 0.38, H * 0.45), 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${rand(150,255)},${rand(150,255)},${rand(100,255)},0.3)`;
          ctx.fill();
        }
        break;
      }

      case 'sky': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#000428');
        bg.addColorStop(0.3, '#004e92');
        bg.addColorStop(0.6, '#000428');
        bg.addColorStop(1, '#0a0a1a');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        drawStars(W, H * 0.5);
        // Bulutlar
        for (let i = 0; i < 5; i++) {
          drawCloud(rand(30, W - 80), rand(60, H * 0.35), rand(40, 70), 'rgba(255,255,255,0.06)');
        }
        break;
      }

      case 'sunset': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#2d1b69');
        bg.addColorStop(0.25, '#b44593');
        bg.addColorStop(0.4, '#f09819');
        bg.addColorStop(0.5, '#ff512f');
        bg.addColorStop(0.55, '#1a1a40');
        bg.addColorStop(1, '#0a0a1a');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        // Güneş
        ctx.beginPath();
        ctx.arc(W / 2, H * 0.42, 50, 0, Math.PI * 2);
        ctx.fillStyle = '#ff6348';
        ctx.shadowColor = '#ff6348';
        ctx.shadowBlur = 40;
        ctx.fill();
        ctx.shadowBlur = 0;
        drawStars(W, H * 0.2);
        break;
      }

      case 'cyber': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0a0a2e');
        bg.addColorStop(0.4, '#0d0d3a');
        bg.addColorStop(1, '#0a0a1a');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        // Grid çizgileri
        ctx.strokeStyle = 'rgba(0,200,255,0.06)';
        ctx.lineWidth = 1;
        for (let x = 0; x < W; x += 40) {
          ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H * 0.5); ctx.stroke();
        }
        for (let y = 0; y < H * 0.5; y += 40) {
          ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }
        // Veri parçacıkları
        for (let i = 0; i < 30; i++) {
          ctx.font = `${rand(8, 14)}px monospace`;
          ctx.fillStyle = `rgba(0,255,200,${Math.random() * 0.2 + 0.05})`;
          ctx.textAlign = 'left';
          ctx.fillText(Math.random() > 0.5 ? '1' : '0', rand(10, W - 20), rand(10, H * 0.48));
        }
        ctx.textAlign = 'center';
        break;
      }

      case 'city': {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0a0a1f');
        bg.addColorStop(0.4, '#12123a');
        bg.addColorStop(1, '#0a0a1f');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        drawStars(W, H * 0.35);
        // Binalar
        const bColors = ['#15153d', '#1a1a4e', '#121240', '#18184a'];
        for (let i = 0; i < 12; i++) {
          const bw = rand(30, 60);
          const bh = rand(60, 180);
          const bx = rand(10, W - 40);
          const by = H * 0.44 - bh;
          ctx.fillStyle = bColors[i % bColors.length];
          ctx.fillRect(bx, by, bw, bh + 10);
          // Pencereler
          for (let wy = by + 8; wy < by + bh; wy += 14) {
            for (let wx = bx + 6; wx < bx + bw - 6; wx += 10) {
              ctx.fillStyle = Math.random() > 0.4 ? 'rgba(255,230,100,0.25)' : 'rgba(100,150,255,0.1)';
              ctx.fillRect(wx, wy, 5, 7);
            }
          }
        }
        break;
      }

      default: {
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#0a0a1f');
        bg.addColorStop(0.4, '#12123a');
        bg.addColorStop(1, '#0a0a1f');
        ctx.fillStyle = bg;
        roundRect(ctx, 0, 0, W, H, 30, true);
        drawStars(W, H * 0.45);
        break;
      }
    }

    ctx.restore();
  }

  /* ── Sahne yardımcıları ── */
  function drawStars(W, maxY) {
    for (let i = 0; i < 50; i++) {
      ctx.beginPath();
      ctx.arc(rand(10, W - 10), rand(10, maxY), Math.random() * 1.5 + 0.3, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.5 + 0.1})`;
      ctx.fill();
    }
  }

  function drawMountain(x, baseY, width, height) {
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(x + width / 2, baseY - height);
    ctx.lineTo(x + width, baseY);
    ctx.closePath();
    ctx.fill();
  }

  function drawSnowCap(peakX, peakY, size) {
    ctx.beginPath();
    ctx.moveTo(peakX, peakY);
    ctx.lineTo(peakX - size / 2, peakY + size * 0.4);
    ctx.quadraticCurveTo(peakX, peakY + size * 0.25, peakX + size / 2, peakY + size * 0.4);
    ctx.closePath();
    ctx.fill();
  }

  function drawTree(x, baseY, height, color) {
    // Gövde
    ctx.fillStyle = '#3d2b1f';
    ctx.fillRect(x - 4, baseY - height * 0.3, 8, height * 0.3);
    // Yapraklar (üçgen katmanlar)
    ctx.fillStyle = color;
    for (let i = 0; i < 3; i++) {
      const layerY = baseY - height * 0.3 - i * (height * 0.25);
      const layerW = 30 - i * 6;
      ctx.beginPath();
      ctx.moveTo(x, layerY - height * 0.25);
      ctx.lineTo(x - layerW, layerY);
      ctx.lineTo(x + layerW, layerY);
      ctx.closePath();
      ctx.fill();
    }
  }

  function drawCloud(x, y, size, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, size * 0.5, 0, Math.PI * 2);
    ctx.arc(x + size * 0.4, y - size * 0.15, size * 0.4, 0, Math.PI * 2);
    ctx.arc(x + size * 0.8, y, size * 0.45, 0, Math.PI * 2);
    ctx.fill();
  }

  /* ══════════════════════════════════════════════════
     HOBİ OBJELERİ (sahneye serpiştirilir)
     ══════════════════════════════════════════════════ */
  function drawHobbyObjects(W, H, objectType, theme) {
    ctx.save();

    switch (objectType) {
      case 'fish':
        for (let i = 0; i < 6; i++) drawFish(rand(30, W - 30), rand(H * 0.48, H * 0.55), rand(15, 25), theme.color2);
        break;
      case 'ball':
        for (let i = 0; i < 4; i++) {
          ctx.beginPath();
          ctx.arc(rand(40, W - 40), rand(60, H * 0.4), rand(10, 18), 0, Math.PI * 2);
          ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.1 + 0.05})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(255,255,255,0.1)`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        break;
      case 'notes':
        const noteSymbols = ['♪', '♫', '♬', '🎵'];
        for (let i = 0; i < 8; i++) {
          ctx.font = `${rand(16, 28)}px serif`;
          ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.15 + 0.05})`;
          ctx.textAlign = 'center';
          ctx.fillText(noteSymbols[i % noteSymbols.length], rand(20, W - 20), rand(40, H * 0.45));
        }
        break;
      case 'flowers':
        for (let i = 0; i < 10; i++) drawFlower(rand(20, W - 20), rand(H * 0.4, H * 0.5));
        break;
      case 'campfire':
        drawCampfire(W / 2, H * 0.46);
        break;
      case 'books':
        for (let i = 0; i < 5; i++) {
          const bx = rand(30, W - 50), by = rand(50, H * 0.4);
          ctx.fillStyle = `rgba(${rand(150,255)},${rand(80,180)},${rand(80,180)},0.12)`;
          roundRect(ctx, bx, by, rand(12, 20), rand(22, 32), 2, true);
        }
        break;
      case 'chess':
        const pieces = ['♚', '♛', '♜', '♝', '♞', '♟'];
        for (let i = 0; i < 6; i++) {
          ctx.font = `${rand(18, 30)}px serif`;
          ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.1 + 0.04})`;
          ctx.textAlign = 'center';
          ctx.fillText(pieces[i], rand(20, W - 20), rand(40, H * 0.42));
        }
        break;
      case 'gamepad':
        ctx.font = '60px serif';
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.textAlign = 'center';
        ctx.fillText('🎮', W * 0.15, H * 0.2);
        ctx.fillText('🕹️', W * 0.85, H * 0.3);
        ctx.font = '30px serif';
        for (let i = 0; i < 8; i++) {
          ctx.fillStyle = `rgba(0,255,200,${Math.random() * 0.06 + 0.02})`;
          ctx.fillText(Math.random() > 0.5 ? '⬆' : '⬇', rand(20, W - 20), rand(30, H * 0.45));
        }
        break;
      case 'palette':
        const colors = ['#e74c3c', '#3498db', '#2ecc71', '#f39c12', '#9b59b6'];
        for (let i = 0; i < 12; i++) {
          ctx.beginPath();
          ctx.arc(rand(20, W - 20), rand(30, H * 0.45), rand(4, 12), 0, Math.PI * 2);
          ctx.fillStyle = colors[i % colors.length] + '22';
          ctx.fill();
        }
        break;
      case 'waves':
        for (let i = 0; i < 8; i++) {
          const wy = H * 0.42 + i * 12;
          ctx.beginPath();
          ctx.moveTo(0, wy);
          for (let x = 0; x < W; x += 25) {
            ctx.quadraticCurveTo(x + 12, wy - 5, x + 25, wy);
          }
          ctx.strokeStyle = `rgba(100,180,255,${0.1 - i * 0.01})`;
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }
        break;
      case 'speed':
        for (let i = 0; i < 10; i++) {
          const sy = rand(60, H * 0.45);
          const sw = rand(30, 80);
          ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.06 + 0.02})`;
          ctx.fillRect(rand(20, W - 100), sy, sw, 2);
        }
        break;
      case 'globe':
        ctx.beginPath();
        ctx.arc(W - 90, 100, 40, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(100,200,255,0.1)';
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(W - 90, 100, 20, 40, 0, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(W - 130, 100);
        ctx.lineTo(W - 50, 100);
        ctx.stroke();
        break;
      case 'zen':
        for (let i = 0; i < 3; i++) {
          ctx.beginPath();
          ctx.arc(W / 2, H * 0.15 + i * 50, 30 + i * 15, 0, Math.PI * 2);
          ctx.strokeStyle = `rgba(200,150,255,${0.06 - i * 0.015})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
        break;
      case 'film':
        // Film şeridi
        ctx.fillStyle = 'rgba(255,255,255,0.04)';
        ctx.fillRect(20, 50, 30, H * 0.4);
        ctx.fillRect(W - 50, 50, 30, H * 0.4);
        for (let y = 55; y < H * 0.43; y += 20) {
          ctx.fillStyle = 'rgba(0,0,0,0.15)';
          ctx.fillRect(22, y, 10, 10);
          ctx.fillRect(W - 48, y, 10, 10);
        }
        break;
      case 'target':
        ctx.beginPath();
        ctx.arc(W - 80, 130, 30, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,50,50,0.12)';
        ctx.lineWidth = 3;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(W - 80, 130, 18, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(W - 80, 130, 5, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,50,50,0.15)';
        ctx.fill();
        break;
      case 'flag':
        ctx.fillStyle = 'rgba(255,255,255,0.08)';
        ctx.fillRect(W - 70, 80, 3, 60);
        ctx.fillStyle = 'rgba(255,50,50,0.12)';
        ctx.beginPath();
        ctx.moveTo(W - 67, 80);
        ctx.lineTo(W - 40, 90);
        ctx.lineTo(W - 67, 100);
        ctx.fill();
        break;
      case 'food':
        const foodEmojis = ['🍕', '🍔', '🌮', '🍣', '🥘'];
        for (let i = 0; i < 5; i++) {
          ctx.font = `${rand(20, 32)}px serif`;
          ctx.fillStyle = `rgba(255,255,255,${Math.random() * 0.08 + 0.03})`;
          ctx.textAlign = 'center';
          ctx.fillText(foodEmojis[i], rand(30, W - 30), rand(40, H * 0.42));
        }
        break;
      case 'camera':
        ctx.strokeStyle = 'rgba(255,255,255,0.08)';
        ctx.lineWidth = 2;
        roundRect(ctx, W - 100, 80, 50, 35, 6, false, true);
        ctx.beginPath();
        ctx.arc(W - 75, 97, 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillRect(W - 85, 75, 15, 6);
        break;
      default: // stars (zaten drawStars ile çizildi)
        break;
    }

    ctx.restore();
  }

  function drawFish(x, y, size, color) {
    ctx.save();
    ctx.fillStyle = color + '25';
    ctx.beginPath();
    ctx.ellipse(x, y, size, size * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Kuyruk
    ctx.beginPath();
    ctx.moveTo(x + size, y);
    ctx.lineTo(x + size + 8, y - 6);
    ctx.lineTo(x + size + 8, y + 6);
    ctx.closePath();
    ctx.fill();
    // Göz
    ctx.beginPath();
    ctx.arc(x - size * 0.4, y - 2, 2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.3)';
    ctx.fill();
    ctx.restore();
  }

  function drawFlower(x, y) {
    const petalColors = ['rgba(255,100,150,0.15)', 'rgba(255,200,50,0.15)', 'rgba(150,100,255,0.15)', 'rgba(100,200,255,0.15)'];
    const c = petalColors[rand(0, petalColors.length - 1)];
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      const angle = (Math.PI * 2 / 5) * i;
      ctx.arc(x + Math.cos(angle) * 6, y + Math.sin(angle) * 6, 4, 0, Math.PI * 2);
      ctx.fillStyle = c;
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(x, y, 3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,220,50,0.2)';
    ctx.fill();
  }

  function drawCampfire(x, y) {
    // Odunlar
    ctx.fillStyle = 'rgba(100,60,30,0.2)';
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.3);
    ctx.fillRect(-20, -3, 40, 6);
    ctx.rotate(0.6);
    ctx.fillRect(-20, -3, 40, 6);
    ctx.restore();
    // Alevler
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      const fx = x + rand(-8, 8);
      const fh = rand(15, 30);
      ctx.moveTo(fx - 5, y);
      ctx.quadraticCurveTo(fx, y - fh, fx + 5, y);
      ctx.fillStyle = i < 2 ? 'rgba(255,100,0,0.12)' : 'rgba(255,200,0,0.1)';
      ctx.fill();
    }
  }

  /* ══════════════════════════════════════════════════
     SÜPER KAHRAMAN FİGÜRÜ
     ══════════════════════════════════════════════════ */
  function drawSuperhero(cx, cy, theme, name) {
    ctx.save();

    // ── CAPE ──
    ctx.beginPath();
    ctx.moveTo(cx - 60, cy - 30);
    ctx.quadraticCurveTo(cx - 100, cy + 80, cx - 85, cy + 150);
    ctx.quadraticCurveTo(cx - 70, cy + 160, cx - 50, cy + 140);
    ctx.lineTo(cx - 30, cy + 50);
    ctx.closePath();
    const capeGrad1 = ctx.createLinearGradient(cx - 100, cy - 30, cx - 50, cy + 150);
    capeGrad1.addColorStop(0, theme.accent);
    capeGrad1.addColorStop(1, darkenColor(theme.accent, 40));
    ctx.fillStyle = capeGrad1;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 60, cy - 30);
    ctx.quadraticCurveTo(cx + 100, cy + 80, cx + 85, cy + 150);
    ctx.quadraticCurveTo(cx + 70, cy + 160, cx + 50, cy + 140);
    ctx.lineTo(cx + 30, cy + 50);
    ctx.closePath();
    const capeGrad2 = ctx.createLinearGradient(cx + 50, cy - 30, cx + 100, cy + 150);
    capeGrad2.addColorStop(0, theme.accent);
    capeGrad2.addColorStop(1, darkenColor(theme.accent, 40));
    ctx.fillStyle = capeGrad2;
    ctx.fill();

    // ── BODY ──
    ctx.beginPath();
    ctx.moveTo(cx - 45, cy - 20);
    ctx.quadraticCurveTo(cx - 50, cy + 30, cx - 40, cy + 100);
    ctx.lineTo(cx - 25, cy + 130);
    ctx.lineTo(cx + 25, cy + 130);
    ctx.lineTo(cx + 40, cy + 100);
    ctx.quadraticCurveTo(cx + 50, cy + 30, cx + 45, cy - 20);
    ctx.closePath();
    const bodyGrad = ctx.createLinearGradient(cx, cy - 20, cx, cy + 130);
    bodyGrad.addColorStop(0, theme.color1);
    bodyGrad.addColorStop(1, theme.color2);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Emblem
    ctx.beginPath();
    ctx.arc(cx, cy + 30, 22, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fill();
    ctx.font = '900 24px "Inter", sans-serif';
    ctx.fillStyle = '#fff';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(name.charAt(0).toUpperCase(), cx, cy + 32);

    // ── BELT ──
    ctx.fillStyle = '#ffd93d';
    roundRect(ctx, cx - 40, cy + 85, 80, 12, 6, true);
    ctx.fillStyle = '#f9ca24';
    ctx.strokeStyle = '#f0932b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx, cy + 91, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.font = '900 10px "Inter", sans-serif';
    ctx.fillText('B', cx, cy + 93);

    // ── ARMS ──
    ctx.beginPath();
    ctx.moveTo(cx - 45, cy - 10);
    ctx.quadraticCurveTo(cx - 75, cy + 15, cx - 80, cy + 55);
    ctx.quadraticCurveTo(cx - 82, cy + 70, cx - 68, cy + 70);
    ctx.quadraticCurveTo(cx - 60, cy + 65, cx - 55, cy + 50);
    ctx.quadraticCurveTo(cx - 45, cy + 20, cx - 35, cy);
    ctx.closePath();
    ctx.fillStyle = theme.color1;
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 45, cy - 10);
    ctx.quadraticCurveTo(cx + 80, cy - 5, cx + 90, cy - 35);
    ctx.quadraticCurveTo(cx + 95, cy - 50, cx + 80, cy - 55);
    ctx.quadraticCurveTo(cx + 70, cy - 50, cx + 70, cy - 30);
    ctx.quadraticCurveTo(cx + 65, cy - 10, cx + 35, cy);
    ctx.closePath();
    ctx.fillStyle = theme.color1;
    ctx.fill();

    drawGlow(ctx, cx + 85, cy - 45, 25, theme.color2, 0.3);

    // ── GLOVES ──
    ctx.beginPath();
    ctx.arc(cx - 74, cy + 62, 10, 0, Math.PI * 2);
    ctx.fillStyle = darkenColor(theme.color1, 30);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx + 85, cy - 45, 10, 0, Math.PI * 2);
    ctx.fillStyle = darkenColor(theme.color1, 30);
    ctx.fill();

    // ── LEGS ──
    ctx.beginPath();
    ctx.moveTo(cx - 25, cy + 125);
    ctx.lineTo(cx - 30, cy + 185);
    ctx.lineTo(cx - 35, cy + 195);
    ctx.lineTo(cx - 5, cy + 195);
    ctx.lineTo(cx - 5, cy + 185);
    ctx.lineTo(cx - 10, cy + 125);
    ctx.closePath();
    ctx.fillStyle = darkenColor(theme.accent, 20);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 10, cy + 125);
    ctx.lineTo(cx + 5, cy + 185);
    ctx.lineTo(cx + 5, cy + 195);
    ctx.lineTo(cx + 35, cy + 195);
    ctx.lineTo(cx + 30, cy + 185);
    ctx.lineTo(cx + 25, cy + 125);
    ctx.closePath();
    ctx.fillStyle = darkenColor(theme.accent, 20);
    ctx.fill();

    // ── BOOTS ──
    ctx.fillStyle = darkenColor(theme.accent, 50);
    roundRect(ctx, cx - 38, cy + 185, 36, 14, 5, true);
    roundRect(ctx, cx + 2, cy + 185, 36, 14, 5, true);

    // ── NECK ──
    ctx.fillStyle = '#f5c6a0';
    ctx.fillRect(cx - 10, cy - 40, 20, 25);

    // ── HEAD ──
    ctx.beginPath();
    ctx.arc(cx, cy - 65, 38, 0, Math.PI * 2);
    ctx.fillStyle = '#f5c6a0';
    ctx.fill();

    // ── MASK ──
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy - 72);
    ctx.quadraticCurveTo(cx, cy - 100, cx + 38, cy - 72);
    ctx.lineTo(cx + 35, cy - 58);
    ctx.quadraticCurveTo(cx + 15, cy - 52, cx, cy - 60);
    ctx.quadraticCurveTo(cx - 15, cy - 52, cx - 35, cy - 58);
    ctx.closePath();
    const maskGrad = ctx.createLinearGradient(cx - 38, cy - 100, cx + 38, cy - 58);
    maskGrad.addColorStop(0, theme.color1);
    maskGrad.addColorStop(1, theme.accent);
    ctx.fillStyle = maskGrad;
    ctx.fill();

    // ── EYES ──
    ctx.beginPath();
    ctx.ellipse(cx - 14, cy - 64, 10, 6, -0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.shadowColor = '#fff';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;

    ctx.beginPath();
    ctx.ellipse(cx + 14, cy - 64, 10, 6, 0.15, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.shadowColor = '#fff';
    ctx.shadowBlur = 12;
    ctx.fill();
    ctx.shadowBlur = 0;

    // ── SMILE ──
    ctx.beginPath();
    ctx.arc(cx, cy - 45, 14, 0.1, Math.PI - 0.1, false);
    ctx.strokeStyle = '#d4956b';
    ctx.lineWidth = 2.5;
    ctx.lineCap = 'round';
    ctx.stroke();

    // ── MUSTACHE ──
    ctx.beginPath();
    ctx.moveTo(cx - 15, cy - 50);
    ctx.quadraticCurveTo(cx - 8, cy - 55, cx, cy - 51);
    ctx.quadraticCurveTo(cx + 8, cy - 55, cx + 15, cy - 50);
    ctx.quadraticCurveTo(cx + 8, cy - 48, cx, cy - 50);
    ctx.quadraticCurveTo(cx - 8, cy - 48, cx - 15, cy - 50);
    ctx.fillStyle = '#5a3825';
    ctx.fill();

    // ── Accessory ──
    drawAccessory(ctx, cx, cy, theme.accessory, theme);

    ctx.restore();
  }

  /* ── Mesleğe göre aksesuar ── */
  function drawAccessory(ctx, cx, cy, type, theme) {
    ctx.save();
    switch(type) {
      case 'wrench':
        ctx.translate(cx - 80, cy + 40);
        ctx.rotate(-0.6);
        ctx.fillStyle = '#b0b0b0';
        ctx.fillRect(-3, -25, 6, 50);
        ctx.beginPath();
        ctx.arc(0, -25, 10, 0, Math.PI, true);
        ctx.fillStyle = '#888';
        ctx.fill();
        break;
      case 'stethoscope':
        ctx.strokeStyle = '#555';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cx - 15, cy - 15);
        ctx.quadraticCurveTo(cx - 25, cy + 20, cx - 10, cy + 50);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(cx - 10, cy + 55, 6, 0, Math.PI * 2);
        ctx.fillStyle = '#c0c0c0';
        ctx.fill();
        break;
      case 'book':
        ctx.translate(cx - 82, cy + 45);
        ctx.rotate(-0.3);
        ctx.fillStyle = '#e74c3c';
        roundRect(ctx, -12, -18, 24, 36, 3, true);
        ctx.fillStyle = '#fff';
        ctx.fillRect(-8, -14, 16, 28);
        ctx.fillStyle = '#e74c3c';
        ctx.font = '600 8px "Inter"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('A+', 0, 0);
        break;
      case 'shield':
        ctx.translate(cx - 82, cy + 35);
        ctx.beginPath();
        ctx.moveTo(0, -18);
        ctx.lineTo(18, -8);
        ctx.lineTo(18, 8);
        ctx.lineTo(0, 22);
        ctx.lineTo(-18, 8);
        ctx.lineTo(-18, -8);
        ctx.closePath();
        ctx.fillStyle = theme.color1;
        ctx.fill();
        ctx.strokeStyle = '#fff';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = '900 14px "Inter"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('★', 0, 2);
        break;
      case 'scale':
        ctx.translate(cx + 85, cy - 20);
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(0, -15); ctx.lineTo(0, 10);
        ctx.moveTo(-12, -15); ctx.lineTo(12, -15);
        ctx.stroke();
        ctx.beginPath(); ctx.arc(-12, -10, 5, 0, Math.PI); ctx.stroke();
        ctx.beginPath(); ctx.arc(12, -10, 5, 0, Math.PI); ctx.stroke();
        break;
      case 'chef':
        ctx.fillStyle = '#fff';
        ctx.beginPath();
        ctx.arc(cx, cy - 108, 25, Math.PI, 0, false);
        ctx.lineTo(cx + 22, cy - 90);
        ctx.lineTo(cx - 22, cy - 90);
        ctx.closePath();
        ctx.fill();
        ctx.beginPath();
        ctx.arc(cx - 12, cy - 112, 12, 0, Math.PI * 2);
        ctx.arc(cx + 12, cy - 112, 12, 0, Math.PI * 2);
        ctx.arc(cx, cy - 118, 12, 0, Math.PI * 2);
        ctx.fill();
        break;
      case 'code':
        ctx.font = '700 16px monospace';
        ctx.fillStyle = theme.color2 + 'bb';
        ctx.textAlign = 'center';
        ctx.fillText('< / >', cx + 88, cy - 30);
        ctx.fillText('{ }', cx - 88, cy + 30);
        ctx.font = '600 12px monospace';
        ctx.fillStyle = theme.color1 + '88';
        ctx.fillText('01010', cx + 80, cy);
        break;
      case 'wheel':
        ctx.translate(cx - 82, cy + 45);
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.strokeStyle = '#555';
        ctx.lineWidth = 4;
        ctx.stroke();
        for (let i = 0; i < 4; i++) {
          const a = (Math.PI / 2) * i;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.lineTo(Math.cos(a) * 12, Math.sin(a) * 12);
          ctx.stroke();
        }
        break;
      case 'leaf':
        ctx.translate(cx + 88, cy - 25);
        ctx.beginPath();
        ctx.moveTo(0, -15);
        ctx.quadraticCurveTo(15, -5, 0, 15);
        ctx.quadraticCurveTo(-15, -5, 0, -15);
        ctx.fillStyle = '#27ae60';
        ctx.fill();
        ctx.strokeStyle = '#2ecc71';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -12);
        ctx.lineTo(0, 12);
        ctx.stroke();
        break;
      case 'wing':
        ctx.fillStyle = '#ffd93d88';
        ctx.beginPath();
        ctx.moveTo(cx - 38, cy + 185);
        ctx.quadraticCurveTo(cx - 55, cy + 170, cx - 50, cy + 185);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(cx + 38, cy + 185);
        ctx.quadraticCurveTo(cx + 55, cy + 170, cx + 50, cy + 185);
        ctx.fill();
        break;
      case 'scissors':
        ctx.translate(cx - 80, cy + 40);
        ctx.rotate(-0.4);
        ctx.strokeStyle = '#c0c0c0';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(-5, -15); ctx.lineTo(3, 15);
        ctx.moveTo(5, -15); ctx.lineTo(-3, 15);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(-7, -18, 5, 0, Math.PI * 2);
        ctx.arc(7, -18, 5, 0, Math.PI * 2);
        ctx.strokeStyle = '#aaa';
        ctx.stroke();
        break;
      case 'coin':
        ctx.translate(cx + 88, cy - 20);
        ctx.beginPath();
        ctx.arc(0, 0, 14, 0, Math.PI * 2);
        ctx.fillStyle = '#f1c40f';
        ctx.fill();
        ctx.strokeStyle = '#f39c12';
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.fillStyle = '#e67e22';
        ctx.font = '900 14px "Inter"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('₺', 0, 1);
        break;
      case 'ruler':
        ctx.translate(cx - 85, cy + 30);
        ctx.rotate(-0.5);
        ctx.fillStyle = '#f0e68c';
        ctx.fillRect(-4, -30, 8, 60);
        for (let i = -25; i < 30; i += 8) {
          ctx.fillStyle = '#333';
          ctx.fillRect(-4, i, 4, 1);
        }
        break;
      case 'document':
        ctx.translate(cx - 82, cy + 38);
        ctx.fillStyle = '#fff';
        roundRect(ctx, -10, -14, 20, 28, 2, true);
        ctx.fillStyle = '#bbb';
        for (let i = -8; i < 8; i += 5) {
          ctx.fillRect(-6, i, 12, 2);
        }
        break;
      case 'anchor':
        ctx.translate(cx - 80, cy + 40);
        ctx.strokeStyle = '#888';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, -15); ctx.lineTo(0, 20);
        ctx.moveTo(-12, -10); ctx.lineTo(12, -10);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(0, 20, 8, 0, Math.PI);
        ctx.stroke();
        break;
      case 'fishrod':
        ctx.translate(cx - 78, cy + 30);
        ctx.rotate(-0.8);
        ctx.strokeStyle = '#8B7355';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(0, -60);
        ctx.stroke();
        ctx.strokeStyle = '#aaa';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, -60);
        ctx.quadraticCurveTo(15, -50, 10, -30);
        ctx.stroke();
        break;
      default:
        drawStar(ctx, cx + 90, cy - 30, 5, 14, 7, theme.color2);
        break;
    }
    ctx.restore();
  }

  function drawStar(ctx, cx, cy, spikes, outerR, innerR, color) {
    let rot = Math.PI / 2 * 3;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerR);
    for (let i = 0; i < spikes; i++) {
      ctx.lineTo(cx + Math.cos(rot) * outerR, cy + Math.sin(rot) * outerR);
      rot += step;
      ctx.lineTo(cx + Math.cos(rot) * innerR, cy + Math.sin(rot) * innerR);
      rot += step;
    }
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.shadowColor = color;
    ctx.shadowBlur = 15;
    ctx.fill();
    ctx.shadowBlur = 0;
  }

  /* ── Yardımcılar ── */
  function darkenColor(hex, amount) {
    hex = hex.replace('#', '');
    let r = parseInt(hex.substring(0, 2), 16);
    let g = parseInt(hex.substring(2, 4), 16);
    let b = parseInt(hex.substring(4, 6), 16);
    r = Math.max(0, r - amount);
    g = Math.max(0, g - amount);
    b = Math.max(0, b - amount);
    return `rgb(${r},${g},${b})`;
  }

  function drawActionBurst(cx, cy, radius, color) {
    ctx.save();
    ctx.globalAlpha = 0.08;
    ctx.strokeStyle = color;
    ctx.lineWidth = 2;
    for (let i = 0; i < 36; i++) {
      const angle = (Math.PI * 2 / 36) * i;
      const innerR = radius * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
      ctx.lineTo(cx + Math.cos(angle) * radius, cy + Math.sin(angle) * radius);
      ctx.stroke();
    }
    ctx.restore();
  }

  function roundRect(ctx, x, y, w, h, r, fill, stroke) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill) ctx.fill();
    if (stroke) ctx.stroke();
  }

  function drawGlow(ctx, x, y, r, color, alpha) {
    const grad = ctx.createRadialGradient(x, y, 0, x, y, r);
    grad.addColorStop(0, color + Math.round(alpha * 255).toString(16).padStart(2, '0'));
    grad.addColorStop(1, 'transparent');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawPillTag(ctx, x, y, text, color) {
    ctx.font = '600 13px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const tm = ctx.measureText(text);
    const pw = tm.width + 24;
    const ph = 28;
    ctx.fillStyle = color + '22';
    roundRect(ctx, x, y, pw, ph, 14, true);
    ctx.strokeStyle = color + '55';
    ctx.lineWidth = 1;
    roundRect(ctx, x, y, pw, ph, 14, false, true);
    ctx.fillStyle = color;
    ctx.fillText(text, x + 12, y + 19);
    ctx.textAlign = 'center';
  }

  function drawDivider(ctx, x, y, w) {
    const grad = ctx.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, 'rgba(255,255,255,0)');
    grad.addColorStop(0.5, 'rgba(255,255,255,0.2)');
    grad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.strokeStyle = grad;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + w, y);
    ctx.stroke();
  }

  function drawPowerBar(ctx, x, y, w, label, value, c1, c2) {
    ctx.font = '600 12px "Inter", sans-serif';
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = 'rgba(255,255,255,0.7)';
    ctx.fillText(label, x, y);
    ctx.textAlign = 'right';
    ctx.fillStyle = c1;
    ctx.fillText(`%${value}`, x + w, y);
    const barY = y + 6;
    const barH = 7;
    ctx.fillStyle = 'rgba(255,255,255,0.07)';
    roundRect(ctx, x, barY, w, barH, 3.5, true);
    const fillW = (value / 100) * w;
    const barGrad = ctx.createLinearGradient(x, barY, x + fillW, barY);
    barGrad.addColorStop(0, c1);
    barGrad.addColorStop(1, c2);
    ctx.fillStyle = barGrad;
    roundRect(ctx, x, barY, fillW, barH, 3.5, true);
    ctx.beginPath();
    ctx.arc(x + fillW, barY + barH / 2, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff';
    ctx.shadowColor = c1;
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;
    ctx.textAlign = 'center';
  }

  /* ── Particle Background ── */
  function initParticles() {
    const c = document.getElementById('particleBg');
    const pCtx = c.getContext('2d');
    let particles = [];
    function resize() { c.width = window.innerWidth; c.height = window.innerHeight; }
    resize();
    window.addEventListener('resize', resize);
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * c.width, y: Math.random() * c.height,
        r: Math.random() * 2 + 0.3,
        dx: (Math.random() - 0.5) * 0.35, dy: (Math.random() - 0.5) * 0.35,
        alpha: Math.random() * 0.35 + 0.1,
      });
    }
    (function draw() {
      pCtx.clearRect(0, 0, c.width, c.height);
      particles.forEach(p => {
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0 || p.x > c.width) p.dx *= -1;
        if (p.y < 0 || p.y > c.height) p.dy *= -1;
        pCtx.beginPath();
        pCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        pCtx.fillStyle = `rgba(255,200,100,${p.alpha})`;
        pCtx.fill();
      });
      requestAnimationFrame(draw);
    })();
  }

  /* ── Custom Modal ── */
  const alertModal    = document.getElementById('alertModal');
  const modalIcon     = document.getElementById('modalIcon');
  const modalMessage  = document.getElementById('modalMessage');
  const modalCloseBtn = document.getElementById('modalCloseBtn');

  function showModal(message, icon = '⚠️') {
    modalIcon.textContent = icon;
    modalMessage.textContent = message;
    alertModal.classList.remove('hidden');
    const box = alertModal.querySelector('.modal-box');
    box.style.animation = 'none';
    void box.offsetWidth;
    box.style.animation = 'modalBounce 0.45s cubic-bezier(.34, 1.56, .64, 1) forwards';
  }

  function hideModal() {
    alertModal.classList.add('hidden');
  }

  modalCloseBtn.addEventListener('click', hideModal);
  alertModal.addEventListener('click', (e) => {
    if (e.target === alertModal) hideModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !alertModal.classList.contains('hidden')) hideModal();
  });

  /* ── Events ── */
  generateBtn.addEventListener('click', () => {
    const name  = document.getElementById('nameInput').value.trim();
    const job   = document.getElementById('jobInput').value.trim();
    const hobby = document.getElementById('hobbyInput').value.trim();

    if (!name || !job || !hobby) {
      showModal('Lütfen tüm alanları doldurun!', '✏️');
      return;
    }

    drawCard(name, job, hobby);
    formSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
  });

  downloadBtn.addEventListener('click', () => {
    const link = document.createElement('a');
    link.download = 'super_kahraman_baba.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  });

  backBtn.addEventListener('click', () => {
    resultSection.classList.add('hidden');
    formSection.classList.remove('hidden');
  });

  document.querySelectorAll('.form-group input').forEach(inp => {
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') generateBtn.click(); });
  });
});
