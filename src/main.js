import './styles.css';

const prayers = [
  { name: 'الفجر', time: '05:40', icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M7 33h34M12 33a12 12 0 0 1 24 0"/><path d="M24 5v6M10 14l4 4M38 14l-4 4M6 25h5M37 25h5" opacity=".8"/><path d="M17 33a7 7 0 0 1 14 0" class="icon-accent"/><path d="M9 39h30" opacity=".45"/></svg>' },
  { name: 'الظهر', time: '12:05', icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="9"/><circle cx="24" cy="24" r="4" class="icon-accent"/><path d="M24 3v6M24 39v6M3 24h6M39 24h6M9 9l5 5M34 34l5 5M39 9l-5 5M14 34l-5 5M14 5l2 5M34 5l-2 5M14 43l2-5M34 43l-2-5" /></svg>' },
  { name: 'العصر', time: '02:36', icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 34h36M12 34a12 12 0 0 1 24 0"/><path d="M24 7v6M11 15l4 4M37 15l-4 4M7 26h6M35 26h6" opacity=".8"/><path d="M17 34a7 7 0 0 1 14 0" class="icon-accent"/><path d="M11 40h26" opacity=".45"/></svg>' },
  { name: 'المغرب', time: '04:54', icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M6 29h36M13 29a11 11 0 0 1 22 0"/><path d="M24 5v7M11 12l4 4M37 12l-4 4M7 21h6M35 21h6"/><path d="M16 29a8 8 0 0 0 16 0" class="icon-accent"/><path d="M8 37h32M13 42h22" opacity=".55"/></svg>' },
  { name: 'العشاء', time: '06:21', icon: '<svg viewBox="0 0 48 48" aria-hidden="true"><path d="M29 5a16 16 0 1 0 13 27A15 15 0 0 1 29 5Z"/><path d="m12 9 1.5 4L17 14.5 13.5 16 12 20l-1.5-4L7 14.5 10.5 13 12 9Z" class="icon-accent"/><path d="m36 8 1 2.5 2.5 1-2.5 1-1 2.5-1-2.5-2.5-1 2.5-1 1-2.5ZM27 22l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2 1.2-3Z"/><circle cx="11" cy="30" r="1.2" fill="currentColor" stroke="none"/></svg>' },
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
  ['home', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m4 14 12-10 12 10v13a1.8 1.8 0 0 1-1.8 1.8H5.8A1.8 1.8 0 0 1 4 27z"/><path d="M11 29v-8a5 5 0 0 1 10 0v8"/><path class="nav-accent" d="M16 4v5M13 9h6"/></svg>', 'الرئيسية'],
  ['quran', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 7.5A3.5 3.5 0 0 1 7.5 4H28v23H7.5A3.5 3.5 0 0 0 4 30z"/><path d="M4 7.5V30M8 9h15M8 13h12M8 17h14"/><path class="nav-accent" d="M18 22h6M21 19v6"/></svg>', 'القرآن'],
  ['prayer', '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 28V17l4-4 4 4v11M20 28V17l4-4 4 4v11M2 28h28"/><path d="M9 13a7 7 0 0 1 14 0v15H9z"/><path d="M13 28v-7a3 3 0 0 1 6 0v7"/><path class="nav-accent" d="M16 3v5M13 5h6"/></svg>', 'الصلاة'],
  ['more', '<svg viewBox="0 0 32 32" aria-hidden="true"><rect x="4" y="4" width="9" height="9" rx="2.5"/><rect x="19" y="4" width="9" height="9" rx="2.5"/><rect x="4" y="19" width="9" height="9" rx="2.5"/><rect x="19" y="19" width="9" height="9" rx="2.5"/><path class="nav-accent" d="M16 13v6M13 16h6"/></svg>', 'المزيد'],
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
        <div class="next-prayer"><div class="digital-clock"><span>الساعة الآن</span><strong id="liveClock">--:--</strong><small class="clock-next-label">الصلاة القادمة</small></div><div class="countdown-card"><span>الصلاة القادمة: <b id="nextPrayerName">العشاء</b></span><strong id="prayerCountdown">--:--:--</strong></div></div>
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
// Keep the complete app (including its bottom navigation) hidden until the intro finishes.
document.documentElement.classList.add('intro-active');
document.body.classList.add('intro-active');
render();

// Cinematic branded welcome screen shown once when the app opens.
const welcome = document.createElement('section');
welcome.className = 'welcome-screen welcome-pending';
welcome.innerHTML = `
  <div class="welcome-stars"></div>
  <div class="welcome-orbit orbit-one"></div><div class="welcome-orbit orbit-two"></div>
  <div class="welcome-emblem"><span>H</span><i>✦</i></div>
  <div class="welcome-brand"><strong>هلال الدين</strong><span>HILAL ALDEEN</span></div>
  <div class="welcome-rule"><i></i></div>
  <p class="welcome-tagline">نورٌ يرافق يومك</p>
`;
// First show the standalone H mark, then reveal the existing full welcome screen.
const introMark = document.createElement('section');
introMark.className = 'intro-h-screen';
introMark.innerHTML = '<div class="intro-h-mark">H</div>';
document.body.appendChild(introMark);
document.body.appendChild(welcome);
window.setTimeout(()=>{
  introMark.classList.add('intro-h-exit');
  welcome.classList.remove('welcome-pending');
},1100);
window.setTimeout(()=>introMark.remove(),1650);
window.setTimeout(()=>welcome.classList.add('welcome-exit'),3650);
window.setTimeout(()=>{
  welcome.remove();
  document.documentElement.classList.remove('intro-active');
  document.body.classList.remove('intro-active');
},3350);

// Live digital clock and countdown to the next scheduled prayer.
function updatePrayerClock(){
  const now = new Date();
  const clock = document.getElementById('liveClock');
  const name = document.getElementById('nextPrayerName');
  const countdown = document.getElementById('prayerCountdown');
  if(!clock || !name || !countdown) return;
  clock.textContent = new Intl.DateTimeFormat('ar-EG',{hour:'2-digit',minute:'2-digit',hour12:true}).format(now);
  const schedule = [
    {name:'الفجر',h:5,m:40},
    {name:'الظهر',h:12,m:5},
    {name:'العصر',h:14,m:36},
    {name:'المغرب',h:16,m:54},
    {name:'العشاء',h:18,m:21}
  ];
  const current = now.getHours()*3600 + now.getMinutes()*60 + now.getSeconds();
  let next = schedule.find(p => p.h*3600+p.m*60 > current);
  const target = new Date(now);
  if(!next){ next=schedule[0]; target.setDate(target.getDate()+1); }
  target.setHours(next.h,next.m,0,0);
  name.textContent=next.name;
  const remaining=Math.max(0,Math.floor((target-now)/1000));
  const hh=String(Math.floor(remaining/3600)).padStart(2,'0');
  const mm=String(Math.floor((remaining%3600)/60)).padStart(2,'0');
  const ss=String(remaining%60).padStart(2,'0');
  countdown.textContent=hh+':'+mm+':'+ss;
}
updatePrayerClock();
setInterval(updatePrayerClock,1000);


// Track document scrolling (including mobile browsers) and toggle the bar on the first scroll movement.
let lastScrollY = document.scrollingElement ? document.scrollingElement.scrollTop : window.pageYOffset;
const updateBottomNavOnScroll = () => {
  const scroller = document.scrollingElement || document.documentElement;
  const currentY = scroller.scrollTop || window.pageYOffset || 0;
  const delta = currentY - lastScrollY;
  const nav = document.querySelector('.bottom-nav');
  if (nav) {
    if (currentY <= 0 || delta < 0) nav.classList.remove('nav-hidden');
    else if (delta > 0) nav.classList.add('nav-hidden');
  }
  lastScrollY = currentY;
};
document.addEventListener('scroll', updateBottomNavOnScroll, { passive: true, capture: true });
window.addEventListener('scroll', updateBottomNavOnScroll, { passive: true });
