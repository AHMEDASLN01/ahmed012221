import './styles.css';

const prayers = [
  { name: 'الفجر', time: '05:40', icon: '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="icon-soft" d="M8 27a12 12 0 0 1 24 0"/><path d="M5 29h30M20 5v5M9 11l3 3M31 11l-3 3"/><path class="icon-accent" d="M14 27a6 6 0 0 1 12 0"/></svg>' },
  { name: 'الظهر', time: '12:05', icon: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle class="icon-soft" cx="20" cy="20" r="8"/><circle class="icon-accent" cx="20" cy="20" r="4"/><path d="M20 3v5M20 32v5M3 20h5M32 20h5M8 8l4 4M28 28l4 4M32 8l-4 4M12 28l-4 4"/></svg>' },
  { name: 'العصر', time: '02:36', icon: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 29h30M10 29a10 10 0 0 1 20 0"/><path class="icon-soft" d="M20 7v5M9 13l4 4M31 13l-4 4"/><path class="icon-accent" d="M14 29a6 6 0 0 1 12 0"/></svg>' },
  { name: 'المغرب', time: '04:54', icon: '<svg viewBox="0 0 40 40" aria-hidden="true"><path d="M5 27h30M10 27a10 10 0 0 1 20 0"/><path class="icon-soft" d="M20 5v6M8 13l4 4M32 13l-4 4"/><path class="icon-accent" d="M5 33h30M14 27a6 6 0 0 1 12 0"/></svg>' },
  { name: 'العشاء', time: '06:21', icon: '<svg viewBox="0 0 40 40" aria-hidden="true"><path class="icon-soft" d="M25 6a14 14 0 1 0 9 24A13 13 0 0 1 25 6Z"/><path d="m9 8 1.2 3.2L13 12.5l-2.8 1.2L9 17l-1.2-3.3L5 12.5l2.8-1.3L9 8ZM30 8l.9 2.1L33 11l-2.1.9L30 14l-.9-2.1L27 11l2.1-.9L30 8Z"/><path class="icon-accent" d="m18 17 .8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8.8-2Z"/></svg>' },
];
const explore = [
  ['المصاحف', 'quran-open.jpeg', '▣', 'mushaf'],
  ['القبلة', 'mosque-light.jpeg', '◈', 'qibla'],
  ['الأذكار', 'quran-lamp.jpeg', '✦', 'adhkar'],
  ['التسبيح', 'tasbih.jpg', '◉', 'tasbih'],
  ['الحديث', 'quran-warm.jpeg', '▧', 'hadith'],
  ['التلاوات', 'mosque-prayer.jpg', '♬', 'recitations'],
  ['الختمة', 'quran-open.jpeg', '▮', 'khatma'],
];
let activeTab = 'home';
const app = document.querySelector('#app');
const navItems = [
  ['home', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m4 11 8-7 8 7v9a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/></svg>', 'الرئيسية'],
  ['quran', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v16H6.5A2.5 2.5 0 0 0 4 21z"/><path d="M4 5.5v15M8 7h8M8 10h8"/></svg>', 'القرآن'],
  ['prayer', '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20v-6a8 8 0 0 1 16 0v6M2 20h20M8 20v-4h8v4M12 6V3M9 3h6"/></svg>', 'الصلاة'],
  ['more', '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/></svg>', 'المزيد'],
];

function render() {
  app.innerHTML = `
    <main class="shell">
      <header class="topbar">
        <div class="top-actions"><button class="round-icon filter" data-action="filter">☷</button><div class="streak-card"><span class="fire">♨</span><div><strong>تتابع النشاط</strong><b>• أيام</b></div></div></div>
        <div class="brand-side"><div><strong>هلال الدين</strong><span>١٧ ديسمبر ٢٠٢٦</span></div><button class="round-icon book" data-action="quran">▤</button></div>
      </header>

      <section class="prayer-hero">
        <div class="hero-image"></div><div class="hero-shade"></div>
        <div class="hero-title"><h1>مواقيت<br>الصلاة</h1><p>الموصل <span>●</span></p></div>
        <div class="next-prayer"><div class="ring"><span>الصلاة القادمة</span><strong>العشاء</strong><b>06:21 م</b><small>بعد ٥٣ دقيقة</small></div></div>
        <div class="prayer-list">${prayers.map((p,i)=>`<button class="prayer-item ${i===4?'current':''}" data-prayer="${p.name}"><span class="prayer-symbol">${p.icon}</span><strong>${p.name}</strong><b>${p.time}</b></button>`).join('')}</div>
      </section>

      <section class="reading-card" data-action="reading"><div class="reading-image"></div><div class="reading-copy"><h2>متابعة القراءة</h2><p>سورة البقرة • الآية 1</p></div><button class="reading-arrow">←</button></section>

      <div class="explore-heading"><h2>استكشف هلال الدين</h2><span></span></div>
      <section class="explore-grid">${explore.map(x=>`<button class="explore-card ${x[3]}" style="--bg:url('/assets/${x[1]}')" data-explore="${x[0]}"><i>${x[2]}</i><b>${x[0]}</b></button>`).join('')}</section>

      <section class="track-card" data-action="track"><div class="track-image"></div><div class="track-shade"></div><div class="track-copy"><h2>تتبع الصلاة</h2><p>تابع صلواتك اليومية</p></div></section>
      <div class="bottom-space"></div>
    </main>
    <nav class="bottom-nav" aria-label="التنقل الرئيسي">${navItems.map(t=>`<button class="nav-item ${activeTab===t[0]?'active':''}" data-tab="${t[0]}"><span class="nav-icon">${t[1]}</span><b>${t[2]}</b></button>`).join('')}</nav>
    <div class="toast" aria-live="polite"></div>`;
  bind();
}
function toast(message){const el=document.querySelector('.toast');el.textContent=message;el.classList.add('show');setTimeout(()=>el.classList.remove('show'),1700)}
function bind(){
  document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{activeTab=btn.dataset.tab;toast(btn.querySelector('b').textContent+' قريبًا');render()});
  document.querySelectorAll('[data-prayer]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.prayer-item').forEach(x=>x.classList.remove('current'));btn.classList.add('current');toast(`تم اختيار صلاة ${btn.dataset.prayer}`)});
  document.querySelectorAll('[data-action]').forEach(btn=>btn.onclick=()=>toast(btn.dataset.action==='reading'?'سنكمل من الآية 1':btn.dataset.action==='track'?'سجل صلواتك اليومية':'الميزة قيد التجهيز'));
  document.querySelectorAll('[data-explore]').forEach(btn=>btn.onclick=()=>toast(`فتح قسم ${btn.dataset.explore}`));
}
render();
