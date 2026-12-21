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


let quranData = null;
let selectedSurah = 1;
let selectedPage = 2;
let readerFontSize = (()=>{try{return Math.max(24,Math.min(48,Number(localStorage.getItem('hilal-reader-font-size'))||30))}catch(e){return 30}})();
let quranSearch = '';
let quranLoading = false;

function escapeQuranText(value){
  return String(value ?? '').replace(/[&<>"']/g, ch => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
}
function quranNav(){
  return `<nav class="bottom-nav" aria-label="التنقل الرئيسي">${navItems.map(t=>`<button class="nav-item ${activeTab===t[0]?'active':''}" data-tab="${t[0]}"><span class="nav-icon">${t[1]}</span><b>${t[2]}</b></button>`).join('')}</nav>`;
}
function renderQuran(){
  activeTab='quran';
  app.innerHTML=`
    <main class="quran-screen" dir="rtl">
      <header class="quran-top">
        <button class="quran-back" data-quran-back="home" aria-label="العودة">→</button>
        <div><span class="quran-kicker">مصحف هلال الدين</span><h1>القرآن الكريم</h1></div>
        <div class="quran-seal">۞</div>
      </header>
      <section class="quran-intro">
        <div class="quran-intro-pattern">۞</div>
        <span>بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</span>
        <strong>وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ فَهَلْ مِن مُّدَّكِرٍ</strong>
        <small>سورة القمر • ١٧</small>
      </section>
      <div class="quran-section-head"><div><h2>فهرس السور</h2><p>المصحف الشريف كاملاً • ١١٤ سورة</p></div><span class="quran-total">٦٢٣٦ آية</span></div>
      <label class="quran-search"><span>⌕</span><input id="quranSearch" type="search" placeholder="ابحث عن سورة..." value="${escapeQuranText(quranSearch)}"><kbd>بحث</kbd></label>
      <div id="quran-content" class="quran-content">
        <div class="quran-loading"><span class="quran-spinner"></span><b>جارٍ تجهيز المصحف الشريف...</b><small>يتم تحميل النص بالرسم العثماني</small></div>
      </div>
    </main>
    ${quranNav()}<div class="toast" aria-live="polite"></div>`;
  document.querySelector('[data-quran-back]')?.addEventListener('click',()=>{activeTab='home';render()});
  document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{activeTab=btn.dataset.tab;if(activeTab==='quran')renderQuran();else render()});
  const search=document.getElementById('quranSearch');
  search?.addEventListener('input',e=>{quranSearch=e.target.value;drawSurahIndex()});
  if(quranData) drawSurahIndex();
  else loadCompleteQuran();
}
async function loadCompleteQuran(){
  if(quranLoading)return;
  quranLoading=true;
  const target=document.getElementById('quran-content');
  try{
    const cached=localStorage.getItem('hilal-quran-tanzil-uthmani-v1');
    if(cached){
      const parsed=JSON.parse(cached);
      if(parsed?.surahs?.length===114) quranData=parsed;
    }
    if(!quranData){
      const response=await fetch('https://api.alquran.cloud/v1/quran/quran-uthmani');
      if(!response.ok)throw new Error('تعذر الاتصال بمصدر المصحف');
      const payload=await response.json();
      if(payload.code!==200 || payload.data?.surahs?.length!==114)throw new Error('بيانات المصحف غير مكتملة');
      quranData=payload.data;
      // Replace display text with the untouched Tanzil Uthmani source (Version 1.1).
      const tanzilResponse=await fetch('/assets/quran/quran-uthmani.txt');
      if(!tanzilResponse.ok)throw new Error('تعذر تحميل نص Tanzil');
      const tanzilText=await tanzilResponse.text();
      const sourceAyahs=new Map();
      for(const line of tanzilText.split(/\r?\n/)){
        const match=line.match(/^(\d+)\|(\d+)\|(.*)$/);
        if(match) sourceAyahs.set(`${match[1]}:${match[2]}`,match[3].trim());
      }
      let importedAyahs=0;
      for(const surah of quranData.surahs){
        for(const ayah of surah.ayahs||[]){
          const exactText=sourceAyahs.get(`${surah.number}:${ayah.numberInSurah}`);
          if(!exactText)throw new Error('آية ناقصة في مصدر Tanzil');
          ayah.text=exactText;
          importedAyahs++;
        }
      }
      if(importedAyahs!==6236)throw new Error('عدد آيات مصدر Tanzil غير مكتمل');
      try{localStorage.setItem('hilal-quran-tanzil-uthmani-v1',JSON.stringify(quranData))}catch(e){}
    }
    drawSurahIndex();
  }catch(error){
    if(target)target.innerHTML=`<div class="quran-error"><b>تعذّر تحميل المصحف حالياً</b><p>تحقق من اتصال الإنترنت ثم حاول مرة أخرى.</p><button id="quranRetryLoad">إعادة المحاولة</button></div>`;
    document.getElementById('quranRetryLoad')?.addEventListener('click',()=>{quranLoading=false;loadCompleteQuran()});
  }finally{quranLoading=false}
}
function drawSurahIndex(){
  const target=document.getElementById('quran-content');
  if(!target||!quranData)return;
  const term=quranSearch.trim().toLocaleLowerCase('ar');
  const surahs=quranData.surahs.filter(s=>!term||s.name.includes(term)||s.englishName.toLowerCase().includes(term)||String(s.number)===term);
  target.innerHTML=surahs.length?'<div class="surah-grid">'+surahs.map(s=>`
    <button class="surah-tile" data-surah="${s.number}">
      <span class="surah-number">${s.number}</span>
      <span class="surah-details"><b>${escapeQuranText(s.name.replace(/^سُورَةُ\\s*/,''))}</b><small>${s.revelationType==='Meccan'?'مكية':'مدنية'} • ${s.numberOfAyahs} آية</small></span>
      <span class="surah-ornament">۞</span>
    </button>`).join('')+'</div>':'<div class="quran-empty">لا توجد سورة بهذا الاسم</div>';
  target.querySelectorAll('[data-surah]').forEach(btn=>btn.addEventListener('click',()=>openSurah(Number(btn.dataset.surah))));
}
function openSurah(number){
  selectedSurah=Math.max(1,Math.min(114,number));
  const surah=quranData.surahs.find(s=>s.number===selectedSurah);
  if(!surah)return;
  selectedPage=Number(surah.ayahs?.[0]?.page)||1;
  try{localStorage.setItem('hilal-last-surah',String(selectedSurah));localStorage.setItem('hilal-last-page',String(selectedPage))}catch(e){}
  renderMushafPage(selectedPage);
}
// Keep one audio element alive outside #app so page re-renders never interrupt it.
let mushafPageTurnAudio=null;
function getMushafPageTurnAudio(){
  if(mushafPageTurnAudio)return mushafPageTurnAudio;
  mushafPageTurnAudio=document.createElement('audio');
  mushafPageTurnAudio.id='mushafPageTurnAudio';
  mushafPageTurnAudio.preload='auto';
  mushafPageTurnAudio.volume=1;
  mushafPageTurnAudio.setAttribute('playsinline','');
  mushafPageTurnAudio.src=window.location.origin+'/assets/quran/page-turn.wav?v=1';
  mushafPageTurnAudio.addEventListener('error',()=>console.error('Mushaf page-turn audio failed to load:',mushafPageTurnAudio.error));
  document.body.appendChild(mushafPageTurnAudio);
  mushafPageTurnAudio.load();
  return mushafPageTurnAudio;
}
function playMushafPageTurnSound(){
  const audio=getMushafPageTurnAudio();
  try{
    audio.muted=false;
    audio.volume=1;
    audio.pause();
    audio.currentTime=0;
    // Call play directly inside the swipe/button gesture. Waiting for "canplay"
    // can lose the browser's user-gesture permission and make the sound late.
    const playback=audio.play();
    if(playback&&typeof playback.catch==='function'){
      playback.catch(error=>console.error('Mushaf page-turn audio playback was blocked:',error));
    }
  }catch(error){console.error('Mushaf page-turn audio error:',error)}
}

function renderMushafPage(page){
  if(!quranData)return;
  // Start loading the user-provided page-turn sound as soon as the reader opens.
  getMushafPageTurnAudio();
  selectedPage=Math.max(1,Math.min(604,Number(page)||1));
  const allAyahs=quranData.surahs.flatMap(s=>(s.ayahs||[]).map(a=>({...a,surahNumber:s.number,surahName:s.name,revelationType:s.revelationType})));
  const pageAyahs=allAyahs.filter(a=>Number(a.page)===selectedPage);
  if(!pageAyahs.length)return;
  selectedSurah=pageAyahs[0].surahNumber;
  const currentSurah=pageAyahs[0];
  const juz=Number(currentSurah.juz)||1;
  let lastSurah=0;
  let hasSurahHeading=false;
  const verses=pageAyahs.map(a=>{
    let intro='';
    if(a.surahNumber!==lastSurah){
      lastSurah=a.surahNumber;
      if(a.numberInSurah===1){
        const name=a.surahName.replace(/^سُورَةُ\\s*/,'');
        intro=`<div class="mushaf-page-surah-title"><span>۞</span><b>سُورَةُ ${escapeQuranText(name)}</b><span>۞</span></div>`;
        hasSurahHeading=true;
        if(a.surahNumber!==1&&a.surahNumber!==9)intro+='<div class="mushaf-page-basmalah">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ</div>';
      }
    }
    return intro+`<span class="mushaf-page-ayah"><span class="mushaf-ayah-text">${escapeQuranText(a.text)}</span> <span class="mushaf-page-verse-number">۞</span></span>`;
  }).join(' ');
  app.innerHTML=`
    <main class="mushaf-reader" dir="rtl">
      <header class="mushaf-reader-toolbar">
        <div class="mushaf-leaf-decor" aria-hidden="true">
          <span class="mushaf-branch mushaf-branch-left"></span>
          <span class="mushaf-branch mushaf-branch-right"></span>
          <i class="falling-leaf leaf-a"></i><i class="falling-leaf leaf-b"></i>
          <i class="falling-leaf leaf-c"></i><i class="falling-leaf leaf-d"></i>
          <i class="falling-leaf leaf-e"></i><i class="falling-leaf leaf-f"></i>
          <i class="falling-leaf leaf-g"></i><i class="falling-leaf leaf-h"></i>
        </div>
        <button class="mushaf-toolbar-button" id="readerSettings" aria-label="إعدادات القراءة" title="إعدادات القراءة"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8h24M4 16h24M4 24h24M11 5v6M21 13v6M14 21v6" /></svg></button>
        <button class="mushaf-toolbar-button" id="quranBookmark" aria-label="حفظ موضع القراءة" title="حفظ الموضع"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 4.5h16v24L16 23l-8 5.5z"/></svg></button>
        <button class="mushaf-toolbar-button" id="readerPrev" ${selectedPage===604?'disabled':''} aria-label="الصفحة التالية"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m20 6-10 10 10 10"/></svg></button>
        <div class="mushaf-toolbar-title"><h1>سورة ${escapeQuranText(currentSurah.surahName.replace(/^سُورَةُ\\s*/,''))}</h1><p>ج ${juz.toLocaleString('ar-EG')} • ص ${selectedPage.toLocaleString('ar-EG')}</p></div>
        <button class="mushaf-toolbar-button" id="readerNext" ${selectedPage===1?'disabled':''} aria-label="الصفحة السابقة"><svg viewBox="0 0 32 32" aria-hidden="true"><path d="m12 6 10 10-10 10"/></svg></button>
        <button class="mushaf-toolbar-button mushaf-toolbar-back" id="quranIndexBack" aria-label="العودة إلى فهرس السور"><svg viewBox="0 0 40 32" aria-hidden="true"><path d="M4 16h29M22 5l11 11-11 11"/></svg></button>
      </header>
      <section class="mushaf-page-content" style="--mushaf-reader-size:${readerFontSize}px">
        ${hasSurahHeading?'':'<div class="mushaf-page-no-heading"></div>'}
        <div class="mushaf-page-verses">${verses}</div>
      </section>
      <div class="mushaf-side-handle" aria-hidden="true"></div><div class="mushaf-page-number">${selectedPage.toLocaleString('ar-EG')} / ٦٠٤</div>
      <div class="reader-options-backdrop" id="readerSettingsPanel" hidden>
        <section class="reader-options" role="dialog" aria-modal="true" aria-labelledby="readerOptionsTitle" dir="rtl">
          <button class="reader-options-close" id="readerSettingsClose" aria-label="إغلاق">×</button>
          <h2 id="readerOptionsTitle">خيارات القراءة</h2>
          <div class="reader-font-tabs reader-three-tabs">
            <button type="button" class="reader-font-tab active" data-font="madina">مصحف المدينة</button>
            <button type="button" class="reader-font-tab" data-font="dynamic">الخط الديناميكي</button>
            <button type="button" class="reader-font-tab" data-reader-tab="reciter">صوت القارئ</button>
          </div>
          <div class="reader-preview" id="readerPreview">بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ<br><span>الرَّحْمَٰنِ</span></div>
          <div class="reader-reciter-picker" id="readerReciterPicker" hidden aria-label="مكتبة القراء">
            <div class="reciter-library" id="reciterLibrary">
              <div class="reciter-library-heading"><strong>قراء القرآن الكريم</strong><span>جاري تحميل القراء...</span></div>
              <input class="reciter-search" id="reciterSearch" type="search" placeholder="ابحث عن اسم القارئ..." aria-label="ابحث عن قارئ">
              <div class="reciter-cards" id="reciterCards"></div>
              <div class="reciter-pagination" id="reciterPagination"></div>
              <div class="reciter-profile" id="reciterProfile" hidden></div>
              <div class="reciter-player" id="reciterPlayer" hidden></div>
            </div>
          </div>
          <div id="readerFontControls">
          <div class="reader-option-row"><span>تجويد</span><button class="reader-switch is-on" data-setting="tajweed" aria-pressed="true"></button></div>
          <div class="reader-option-row"><span>ورق فاتح</span><button class="reader-switch" data-setting="lightPaper" aria-pressed="false"></button></div>
          <div class="reader-option-row"><span>حبر ملوّن</span><button class="reader-switch" data-setting="coloredInk" aria-pressed="false"></button></div>
          <div class="reader-option-row"><span>الحفظ بالتدرّج</span><button class="reader-switch" data-setting="gradualMemorization" aria-pressed="false"></button></div>
          <label class="reader-range-row"><span>الخط</span><input id="readerFontRange" type="range" min="24" max="48" value="${readerFontSize}"><b id="readerFontValue">${readerFontSize}</b></label>
          <label class="reader-range-row"><span>السطوع</span><input id="readerBrightnessRange" type="range" min="35" max="100" value="100"></label>
          </div>
          <button class="reader-options-apply" id="readerOptionsApply">اعتماد الاختيار</button>

        </section>
      </div>
    </main>
    <div class="toast" aria-live="polite"></div>`;
  document.getElementById('quranIndexBack').onclick=renderQuran;
  const turnToSurah=direction=>{
    const nextSurah=Math.max(1,Math.min(quranData.surahs.length,selectedSurah+direction));
    const firstAyah=quranData.surahs.find(surah=>Number(surah.number)===nextSurah)?.ayahs?.[0];
    if(!firstAyah)return;
    currentSurahNumber=nextSurah;
    playMushafPageTurnSound();
    renderMushafPage(Number(firstAyah.page)||selectedPage);
    if(activeReciter)playSelectedRecitation();
  };
  document.getElementById('readerPrev').onclick=()=>turnToSurah(1);
  document.getElementById('readerNext').onclick=()=>turnToSurah(-1);
  // Turn Mushaf pages with a horizontal finger swipe; keep vertical scrolling natural.
  const swipeSurface=document.querySelector('.mushaf-page-content');
  if(swipeSurface){
    swipeSurface.style.touchAction='pan-y';
    let swipeStart=null;
    swipeSurface.addEventListener('touchstart',event=>{
      if(event.touches.length!==1)return;
      const touch=event.touches[0];
      swipeStart={x:touch.clientX,y:touch.clientY};
    },{passive:true});
    swipeSurface.addEventListener('touchend',event=>{
      if(!swipeStart||!event.changedTouches.length)return;
      const touch=event.changedTouches[0];
      const dx=touch.clientX-swipeStart.x;
      const dy=touch.clientY-swipeStart.y;
      swipeStart=null;
      if(Math.abs(dx)<65||Math.abs(dx)<Math.abs(dy)*1.25)return;
      if(dx>0&&selectedSurah>1)turnToSurah(-1);
      else if(dx<0&&selectedSurah<quranData.surahs.length)turnToSurah(1);
    },{passive:true});
    swipeSurface.addEventListener('touchcancel',()=>{swipeStart=null},{passive:true});
  }
  document.getElementById('quranBookmark').onclick=()=>{
    try{localStorage.setItem('hilal-last-surah',String(selectedSurah));localStorage.setItem('hilal-last-page',String(selectedPage))}catch(e){}
    toast('تم حفظ موضع القراءة');
  };
  const optionsPanel=document.getElementById('readerSettingsPanel');
  document.getElementById('readerSettings').onclick=()=>{optionsPanel.hidden=false;};
  document.getElementById('readerSettingsClose').onclick=()=>{optionsPanel.hidden=true;};
  optionsPanel.addEventListener('click',event=>{if(event.target===optionsPanel)optionsPanel.hidden=true;});
  const savedOptions=(()=>{try{return JSON.parse(localStorage.getItem('hilal-reader-options')||'{}')}catch(e){return {}}})();
  const readerOptions={font:savedOptions.font||'madina',reciter:savedOptions.reciter||'mishary',tajweed:savedOptions.tajweed!==false,lightPaper:!!savedOptions.lightPaper,coloredInk:!!savedOptions.coloredInk,gradualMemorization:!!savedOptions.gradualMemorization,brightness:Number(savedOptions.brightness)||100};
  const readerPreview=document.getElementById('readerPreview');
  const reciterPicker=document.getElementById('readerReciterPicker');
  const fontTabs=[...optionsPanel.querySelectorAll('[data-font]')];
  const reciterTab=optionsPanel.querySelector('[data-reader-tab="reciter"]');
  const setReaderTab=tab=>{
    const isReciter=tab==='reciter';
    fontTabs.forEach(item=>item.classList.toggle('active',!isReciter&&item.dataset.font===readerOptions.font));
    reciterTab.classList.toggle('active',isReciter);
    readerPreview.hidden=isReciter;
    reciterPicker.hidden=!isReciter;
    document.getElementById('readerFontControls').hidden=isReciter;
    document.getElementById('readerOptionsApply').hidden=isReciter;
  };
  fontTabs.forEach(btn=>{btn.onclick=()=>{readerOptions.font=btn.dataset.font;setReaderTab('font');if(readerPreview)readerPreview.style.fontFamily=readerOptions.font==='dynamic'?'Amiri,serif':'Tanzil Hafs,serif';};});
  reciterTab.onclick=()=>setReaderTab('reciter');
  let reciterPage=1, reciterQuery='', reciterTotalPages=1, reciterSearchTimer=null, reciterCatalog=null;
  let currentReciter=activeReciter, currentRecitations=activeRecitations, currentSurahs=[];
  const reciterApi='https://way2quran.com/api/public/v1';
  const reciterCards=document.getElementById('reciterCards');
  const reciterPagination=document.getElementById('reciterPagination');
  const reciterProfile=document.getElementById('reciterProfile');
  const reciterPlayer=document.getElementById('reciterPlayer');
  const reciterStatus=reciterPicker.querySelector('.reciter-library-heading span');
  const safeReciterText=value=>String(value??'').replace(/[&<>"']/g,ch=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[ch]));
  const apiGet=async path=>{
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetch(reciterApi+path,{signal:controller.signal});
      if(!response.ok)throw new Error('تعذّر الاتصال بمكتبة القراء');
      const body=await response.json();
      if(body.status!=='success')throw new Error(body.message||'تعذّر تحميل البيانات');
      return body;
    }catch(error){
      if(error.name==='AbortError')throw new Error('انتهت مهلة تحميل القراء، اضغط إعادة المحاولة');
      throw error;
    }finally{clearTimeout(timeout)}
  };
  reciterCards.addEventListener('click',event=>{
    const card=event.target.closest('[data-reciter-slug]');
    if(!card)return;
    // Close reading options first; the music player is rendered separately at the bottom of the app.
    optionsPanel.hidden=true;
    openReciter(card.dataset.reciterSlug);
  });
  const loadReciterPage=async(page=1)=>{
    reciterPage=page;reciterStatus.textContent='جاري تحميل القراء...';reciterCards.innerHTML='';
    try{
      if(!reciterCatalog){
        const localResponse=await fetch('/data/reciters.json');
        if(!localResponse.ok)throw new Error('تعذّر تحميل قائمة القراء المحلية');
        reciterCatalog=await localResponse.json();
      }
      const query=reciterQuery.trim().toLocaleLowerCase('ar');
      const body={...reciterCatalog,data:(reciterCatalog.data||[]).filter(person=>!query||String(person.nameAr||'').toLocaleLowerCase('ar').includes(query)||String(person.nameEn||'').toLocaleLowerCase('en').includes(query))};
      if(!Array.isArray(body.data))throw new Error('وصل رد غير متوقع من مكتبة القراء');
      reciterTotalPages=1;
      reciterStatus.textContent='أشهر ٥٠ قارئًا';
      reciterCards.innerHTML=body.data.map(person=>{
        const name=safeReciterText(person.nameAr||person.nameEn||'قارئ');
        const initials=safeReciterText((person.nameAr||person.nameEn||'قارئ').trim().slice(0,2));
        const photo=person.photoUrl?'<img src="'+safeReciterText(person.photoUrl)+'" alt="" loading="lazy" onerror="this.hidden=true;this.nextElementSibling.hidden=false">':'';
        return `
          <button type="button" class="reciter-card" data-reciter-slug="${safeReciterText(person.slug)}" aria-label="اختيار ${name}">
            <span class="reciter-avatar-fallback" ${photo?'hidden':''}>${initials}</span>
            ${photo}
            <span class="reciter-card-name">${name}</span>
            <small>${safeReciterText(person.nameEn||'')}</small>
          </button>`;
      }).join('');
      // Keep the library focused: show only the first 50 featured/famous reciters.
      reciterPagination.innerHTML='';
    }catch(error){
      reciterStatus.textContent='تعذّر تحميل القراء';
      reciterCards.innerHTML='<p class="reciter-empty">'+safeReciterText(error.message||'تحقق من الاتصال ثم أعد المحاولة')+'</p><button type="button" class="reciter-retry" id="reciterRetry">إعادة المحاولة</button>';
      document.getElementById('reciterRetry').onclick=()=>loadReciterPage(reciterPage);
    }
  };
  const loadSurahNames=async()=>{
    if(currentSurahs.length)return currentSurahs;
    const body=await apiGet('/surahs');currentSurahs=body.data||[];return currentSurahs;
  };
  let currentRecitationIndex=0,currentSurahNumber=1;
  const openReciter=async slug=>{
    reciterStatus.textContent='جاري تشغيل تلاوة القارئ...';
    currentReciter=null;currentRecitations=[];
    try{
      const body=await apiGet('/reciters/'+encodeURIComponent(slug));
      currentReciter=body.data;
      currentRecitations=currentReciter.recitations||[];
      activeReciter=currentReciter;
      activeRecitations=currentRecitations;
      if(!currentRecitations.length)throw new Error('لا توجد تلاوات متاحة لهذا القارئ');
      currentRecitationIndex=0;currentSurahNumber=selectedSurah;
      await playSelectedRecitation();
      reciterStatus.textContent='اختر قارئًا للاستماع';
    }catch(error){
      reciterStatus.textContent=safeReciterText(error.message||'تعذّر تشغيل صوت القارئ');
    }
  };
  const ensureMusicPlayer=()=>{
    let panel=document.getElementById('hilalMusicPlayer');
    if(panel)return panel;
    panel=document.createElement('section');
    panel.id='hilalMusicPlayer';panel.className='hilal-music-player';panel.dir='rtl';
    panel.innerHTML=`
      <div class="hilal-player-top">
        <img class="hilal-player-art" id="hilalPlayerArt" alt="">
        <div class="hilal-player-meta"><strong id="hilalPlayerReciter">القارئ</strong><span id="hilalPlayerSurah">السورة</span></div>
        <button type="button" class="hilal-player-expand" id="hilalPlayerClose" aria-label="إخفاء المشغل">⌄</button>
      </div>
      <input class="hilal-player-progress" id="hilalPlayerProgress" type="range" min="0" max="1000" value="0" aria-label="تقدم التلاوة">
      <div class="hilal-player-times"><span id="hilalPlayerCurrent">00:00</span><span id="hilalPlayerDuration">00:00</span></div>
      <div class="hilal-player-controls">
        <button type="button" id="hilalPlayerPrev" aria-label="السورة السابقة">⏮</button>
        <button type="button" id="hilalPlayerToggle" class="hilal-player-main" aria-label="تشغيل أو إيقاف">▶</button>
        <button type="button" id="hilalPlayerNext" aria-label="السورة التالية">⏭</button>
        <button type="button" id="hilalPlayerMute" aria-label="كتم الصوت">🔊</button>
      </div>
      <div class="hilal-player-volume"><span>مستوى الصوت</span><input id="hilalPlayerVolume" type="range" min="0" max="1" step="0.01" value="1" aria-label="مستوى الصوت"></div>
      <a class="hilal-player-credit" id="hilalPlayerCredit" target="_blank" rel="noopener noreferrer">مصدر التلاوة</a>`;
    document.body.appendChild(panel);
    const audio=window.hilalRecitationAudio||(window.hilalRecitationAudio=new Audio());
    audio.preload='none';
    const byId=id=>document.getElementById(id);
    const time=value=>{if(!Number.isFinite(value))return '00:00';const m=Math.floor(value/60),sec=Math.floor(value%60);return String(m).padStart(2,'0')+':'+String(sec).padStart(2,'0')};
    const sync=()=>{
      byId('hilalPlayerToggle').textContent=audio.paused?'▶':'Ⅱ';
      byId('hilalPlayerCurrent').textContent=time(audio.currentTime);
      byId('hilalPlayerDuration').textContent=time(audio.duration);
      if(document.activeElement!==byId('hilalPlayerProgress'))byId('hilalPlayerProgress').value=audio.duration?Math.round(audio.currentTime/audio.duration*1000):0;
      byId('hilalPlayerMute').textContent=audio.muted||audio.volume===0?'🔇':'🔊';
    };
    ['timeupdate','durationchange','play','pause','volumechange','ended'].forEach(event=>audio.addEventListener(event,sync));
    byId('hilalPlayerToggle').onclick=()=>audio.paused?audio.play().catch(()=>{}):audio.pause();
    byId('hilalPlayerProgress').oninput=e=>{if(Number.isFinite(audio.duration))audio.currentTime=audio.duration*Number(e.target.value)/1000;};
    byId('hilalPlayerVolume').oninput=e=>{audio.volume=Number(e.target.value);audio.muted=false;};
    byId('hilalPlayerMute').onclick=()=>{audio.muted=!audio.muted;sync();};
    byId('hilalPlayerClose').onclick=()=>{audio.pause();panel.remove();};
    byId('hilalPlayerPrev').onclick=()=>playSurahTrack(-1);
    byId('hilalPlayerNext').onclick=()=>playSurahTrack(1);
    return panel;
  };
  const playSurahTrack=async direction=>{
    if(!currentReciter)return;
    currentSurahNumber=Math.max(1,Math.min(114,currentSurahNumber+direction));
    await playSelectedRecitation();
  };
  const playSelectedRecitation=async()=>{
    if(!currentReciter||!currentRecitations.length)return;
    const recitation=currentRecitations[currentRecitationIndex];
    const surah=currentSurahNumber;
    const style=recitation.style||'none';
    reciterStatus.textContent='جاري تجهيز التلاوة...';
    try{
      const body=await apiGet('/audio/'+encodeURIComponent(currentReciter.slug)+'/'+encodeURIComponent(recitation.slug)+'/'+surah+'?style='+encodeURIComponent(style));
      const track=body.data;
      const panel=ensureMusicPlayer(),audio=window.hilalRecitationAudio;
      const surahNames=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
      document.getElementById('hilalPlayerReciter').textContent=currentReciter.nameAr;
      document.getElementById('hilalPlayerSurah').textContent='سورة '+surahNames[surah-1];
      const art=document.getElementById('hilalPlayerArt');
      if(currentReciter.photoUrl){art.src=currentReciter.photoUrl;art.hidden=false;}else{art.removeAttribute('src');art.hidden=true;}
      const credit=document.getElementById('hilalPlayerCredit');
      credit.href=track.credit?.url||'https://way2quran.com/ar/reciters';
      credit.textContent=track.credit?.text||'مصدر التلاوة';
      audio.pause();audio.src=track.url;audio.currentTime=0;
      audio.volume=Number(document.getElementById('hilalPlayerVolume')?.value??1);
      await audio.play();
      reciterStatus.textContent='يعمل الآن: '+currentReciter.nameAr;
    }catch(error){
      reciterStatus.textContent=safeReciterText(error.message||'تعذّر تشغيل صوت القارئ');
    }
  };
  const reciterSearch=document.getElementById('reciterSearch');
  reciterSearch.oninput=()=>{
    clearTimeout(reciterSearchTimer);
    reciterSearchTimer=setTimeout(()=>{reciterQuery=reciterSearch.value.trim();loadReciterPage(1);},350);
  };
  loadReciterPage(1);
  setReaderTab('font');
  const reader=document.querySelector('.mushaf-reader');
  const applyReaderOptions=()=>{
    reader?.classList.toggle('reader-paper-light',readerOptions.lightPaper);
    reader?.classList.toggle('reader-colored-ink',readerOptions.coloredInk);
    reader?.classList.toggle('reader-tajweed',readerOptions.tajweed);
    reader?.classList.toggle('reader-gradual',readerOptions.gradualMemorization);
    reader?.style.setProperty('--reader-brightness',readerOptions.brightness/100);
    document.querySelector('.mushaf-page-content')?.style.setProperty('font-family',readerOptions.font==='dynamic'?'Amiri,serif':'Tanzil Hafs,serif');
  };
  const saveReaderOptions=()=>{try{localStorage.setItem('hilal-reader-options',JSON.stringify(readerOptions));}catch(e){}};
  optionsPanel.querySelectorAll('[data-setting]').forEach(btn=>{
    const key=btn.dataset.setting;
    btn.classList.toggle('is-on',!!readerOptions[key]);
    btn.setAttribute('aria-pressed',String(!!readerOptions[key]));
    btn.onclick=()=>{
      readerOptions[key]=!readerOptions[key];
      btn.classList.toggle('is-on',readerOptions[key]);
      btn.setAttribute('aria-pressed',String(readerOptions[key]));
    };
  });
  // In gradual memorization mode, tap an ayah to reveal or conceal its text.
  document.querySelector('.mushaf-page-verses')?.addEventListener('click',event=>{
    const ayah=event.target.closest('.mushaf-page-ayah');
    if(ayah&&readerOptions.gradualMemorization)ayah.classList.toggle('is-revealed');
  });
  applyReaderOptions();
  const fontRange=document.getElementById('readerFontRange'),fontValue=document.getElementById('readerFontValue'),brightnessRange=document.getElementById('readerBrightnessRange');
  fontRange.value=readerFontSize;fontValue.textContent=readerFontSize;
  const updateReaderFontPreview=()=>{
    readerFontSize=Number(fontRange.value);
    fontValue.textContent=readerFontSize;
    document.querySelector('.mushaf-page-content')?.style.setProperty('--mushaf-reader-size',readerFontSize+'px');
    if(readerPreview){
      readerPreview.style.fontSize=Math.round(readerFontSize*1.18)+'px';
      readerPreview.style.lineHeight='1.8';
      readerPreview.style.fontFamily=readerOptions.font==='dynamic'?'Amiri,serif':'Tanzil Hafs,serif';
    }
  };
  fontRange.oninput=updateReaderFontPreview;
  updateReaderFontPreview();
  brightnessRange.value=readerOptions.brightness;
  document.getElementById('readerOptionsApply').onclick=()=>{
    readerOptions.brightness=Number(brightnessRange.value);
    try{localStorage.setItem('hilal-reader-options',JSON.stringify(readerOptions));localStorage.setItem('hilal-reader-font-size',String(readerFontSize));}catch(e){}
    applyReaderOptions();
    saveReaderOptions();
    optionsPanel.hidden=true;
    toast(readerOptions.tajweed?'تم اعتماد الخيارات. ألوان التجويد التفصيلية تحتاج نسخة قرآن ملوّنة بعلامات التجويد.':'تم اعتماد خيارات القراءة');
  };
  window.scrollTo({top:0,behavior:'instant'});
}

function render() {
  if(activeTab==='quran'){renderQuran();return;}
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
  document.querySelectorAll('[data-tab]').forEach(btn=>btn.onclick=()=>{activeTab=btn.dataset.tab;if(activeTab==='quran')renderQuran();else render()});
  document.querySelectorAll('[data-prayer]').forEach(btn=>btn.onclick=()=>{document.querySelectorAll('.prayer-item').forEach(x=>x.classList.remove('current'));btn.classList.add('current');toast(`تم اختيار صلاة ${btn.dataset.prayer}`)});
  document.querySelectorAll('[data-action]').forEach(btn=>btn.onclick=()=>{if(btn.dataset.action==='reading'){activeTab='quran';const last=Number(localStorage.getItem('hilal-last-surah')||1);quranData?openSurah(last):renderQuran()}else toast(btn.dataset.action==='track'?'سجل صلواتك اليومية':'الميزة قيد التجهيز')});
  document.querySelectorAll('[data-explore]').forEach(btn=>btn.onclick=()=>{if(btn.dataset.explore==='المصاحف'){activeTab='quran';renderQuran()}else toast(`فتح قسم ${btn.dataset.explore}`)});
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
},4450);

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
