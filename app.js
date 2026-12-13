const BASE_KEY = "codeAcademy_";
const THEME_KEY = "codeAcademy_theme";
const PLAYGROUND_KEY = "codeAcademy_playground_";

let state = {
  currentUser: null,
  passwordHash: null,
  isDev: false,
  avatar: null, 
  notes: "", 
  currentCourse: null,
  currentLevel: null,
  currentView: "home",
  progress: { html:{unlocked:1,passed:[]}, css:{unlocked:1,passed:[]}, js:{unlocked:1,passed:[]} },
  lastActive: null
};
let testSession = null;
const app = document.getElementById("app");

const PBKDF2_ITER = 210000;
function bytesToB64(buf){let s="";const a=new Uint8Array(buf);for(let i=0;i<a.length;i++)s+=String.fromCharCode(a[i]);return btoa(s);}
function b64ToBytes(str){const s=atob(str);const a=new Uint8Array(s.length);for(let i=0;i<s.length;i++)a[i]=s.charCodeAt(i);return a;}
async function derivePBKDF2(password,saltBytes,iterations){
  const key=await crypto.subtle.importKey("raw",new TextEncoder().encode(password),"PBKDF2",false,["deriveBits"]);
  const bits=await crypto.subtle.deriveBits({name:"PBKDF2",salt:saltBytes,iterations:iterations,hash:"SHA-256"},key,256);
  return bytesToB64(bits);
}
async function hashPassword(password){
  const salt=crypto.getRandomValues(new Uint8Array(16));
  return "v2$"+PBKDF2_ITER+"$"+bytesToB64(salt)+"$"+(await derivePBKDF2(password,salt,PBKDF2_ITER));
}
function isModernHash(stored){return typeof stored==="string"&&stored.indexOf("v2$")===0;}
async function verifyPassword(password,stored){
  if(!stored)return false;
  if(isModernHash(stored)){
    const parts=stored.split("$");
    if(parts.length!==4)return false;
    const hash=await derivePBKDF2(password,b64ToBytes(parts[2]),parseInt(parts[1],10));
    return hash===parts[3];
  }
  return legacyHashPassword(password)===stored;
}

const LOGIN_LIMIT={max:5,lockMs:30000};
let loginFails=0,loginLockedUntil=0;
function loginLockRemaining(){return Math.max(0,Math.ceil((loginLockedUntil-Date.now())/1000));}
function registerLoginFailure(){
  loginFails++;
  if(loginFails>=LOGIN_LIMIT.max){loginFails=0;loginLockedUntil=Date.now()+LOGIN_LIMIT.lockMs;}
}
function clearLoginFailures(){loginFails=0;loginLockedUntil=0;}

function legacyHashPassword(password){
  const salt="codeAcademy_2024_salt_v1";
  const input=salt+password+salt;
  let h1=0xdeadbeef,h2=0x41c6ce57;
  for(let i=0;i<input.length;i++){
    const ch=input.charCodeAt(i);
    h1=Math.imul(h1^ch,2654435761);
    h2=Math.imul(h2^ch,1597334677);
  }
  h1=Math.imul(h1^(h1>>>16),2246822507)^Math.imul(h2^(h2>>>13),3266489909);
  h2=Math.imul(h2^(h2>>>16),2246822507)^Math.imul(h1^(h1>>>13),3266489909);
  return (h2>>>0).toString(16).padStart(8,'0')+(h1>>>0).toString(16).padStart(8,'0');
}

function initTheme(){
  const s=localStorage.getItem(THEME_KEY);
  const d=window.matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.setAttribute("data-theme",s||(d?"dark":"light"));
}

function toggleTheme(){
  const c=document.documentElement.getAttribute("data-theme");
  const n=c==="dark"?"light":"dark";
  document.documentElement.setAttribute("data-theme",n);
  localStorage.setItem(THEME_KEY,n);
  const b=document.getElementById("themeBtn");
  if(b)b.textContent=n==="dark"?"☀️":"🌙";
}

function themeIcon(){
  return document.documentElement.getAttribute("data-theme")==="dark"?"☀️":"🌙";
}

function getLSKey(){return BASE_KEY+"state_"+state.currentUser;}

function getSavedUsers(){
  const u=[];
  for(let i=0;i<localStorage.length;i++){
    const k=localStorage.key(i);
    if(k&&k.startsWith(BASE_KEY+"state_"))u.push(k.replace(BASE_KEY+"state_",""));
  }
  return [...new Set(u)];
}

function defaultProgress(){
  const p={};
  Object.keys(COURSES).forEach(k=>{p[k]={unlocked:1,passed:[]};});
  return p;
}

function loadUserData(name){
  try{
    const raw=localStorage.getItem(BASE_KEY+"state_"+name);
    if(raw){
      const p=JSON.parse(raw);
      return {
        passwordHash:p.passwordHash||null,
        progress:p.progress||defaultProgress(),
        lastActive:p.lastActive||null,
        isDev:p.isDev||false,
        avatar:p.avatar||null,
        notes:p.notes||""
      };
    }
  }catch(e){}
  return null;
}

function loadState(){
  if(!state.currentUser)return;
  try{
    const r=localStorage.getItem(getLSKey());
    if(r){
      const p=JSON.parse(r);
      if(p&&p.progress)state.progress=p.progress;
      if(p&&p.lastActive)state.lastActive=p.lastActive;
      if(p&&p.isDev)state.isDev=p.isDev;
      if(p&&p.avatar)state.avatar=p.avatar;
      if(p&&typeof p.notes==="string")state.notes=p.notes;
    }else{
      state.progress=defaultProgress();
    }
  }catch(e){console.warn(e);}
}

function saveState(){
  if(!state.currentUser)return;
  try{
    localStorage.setItem(getLSKey(),JSON.stringify({
      passwordHash:state.passwordHash,
      progress:state.progress,
      lastActive:state.lastActive,
      isDev:state.isDev,
      avatar:state.avatar,
      notes:state.notes||""
    }));
  }catch(e){console.warn(e);}
}

function toast(m){
  const el=document.getElementById("toast");
  el.textContent=m;
  el.classList.add("show");
  clearTimeout(toast._t);
  toast._t=setTimeout(()=>el.classList.remove("show"),3000);
}

function shuffle(a){
  const x=a.slice();
  for(let i=x.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1));
    [x[i],x[j]]=[x[j],x[i]];
  }
  return x;
}

function escapeAttr(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");}
function escapeHTML(s){return String(s).replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}

function openModal(h){document.getElementById("modalCard").innerHTML=h;document.getElementById("modalOverlay").classList.remove("hidden");}
function closeModal(){document.getElementById("modalOverlay").classList.add("hidden");}
document.getElementById("modalOverlay").addEventListener("click",e=>{if(e.target.id==="modalOverlay")closeModal();});

function handleAvatarUpload(input) {
  const file = input.files && input.files[0];
  input.value = "";
  if (!file) return;
  if (!file.type.startsWith("image/")) { toast("💡 اختار ملف صورة"); return; }
  if (file.size > 5 * 1024 * 1024) { toast("💡 الصورة كبيرة جداً (الحد الأقصى 5 ميجا)"); return; }
  toast("⏳ جاري رفع الصورة...");
  const reader = new FileReader();
  reader.onerror = () => toast("💡 ما قدرتش أقرأ الصورة، جرّب صورة تانية");
  reader.onload = function(e) {
    const img = new Image();
    img.onerror = () => toast("💡 هذه الصورة غير مدعومة، جرّب JPG أو PNG");
    img.onload = function() {
      const canvas = document.createElement("canvas");
      const MAX_SIZE = 200;
      let width = img.width; let height = img.height;
      if (width > height) { if (width > MAX_SIZE) { height *= MAX_SIZE / width; width = MAX_SIZE; } }
      else { if (height > MAX_SIZE) { width *= MAX_SIZE / height; height = MAX_SIZE; } }
      canvas.width = Math.max(1, Math.round(width)); canvas.height = Math.max(1, Math.round(height));
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      state.avatar = canvas.toDataURL("image/jpeg", 0.8);
      saveState();
      toast("✨ تم تحديث الصورة بنجاح");
      closeModal();
      renderHome();
    };
    img.src = e.target.result;
  };
  reader.readAsDataURL(file);
}

function openDrawer(){
  if(document.getElementById("drawerOverlay"))return;
  const wrap=document.createElement("div");
  wrap.id="drawerOverlay";
  wrap.className="drawer-overlay";
  wrap.innerHTML=`<aside class="drawer" role="dialog" aria-label="القائمة">
    <div class="drawer-head"><div class="drawer-user">${state.avatar?`<img src="${escapeAttr(state.avatar)}" alt="">`:`<span>${escapeHTML((state.currentUser||"?").charAt(0))}</span>`}<div><strong>${escapeHTML(state.currentUser||"")}</strong><small>${state.isDev?"🛠️ مطور":"طالب"}</small></div></div><button class="icon-btn" id="drawerClose" aria-label="إغلاق">✕</button></div>
    <nav class="drawer-nav">
      <button data-go="home">🏠 الرئيسية</button>
      <button data-go="practice">🎲 تدريب عام</button>
      <button data-go="progress">📊 تقدّمي ونشاطي</button>
      <button data-go="compete">🏆 المنافسة مع الأصحاب</button>
      <button data-go="editor">💻 محرر الكود</button>
      <button data-go="notes">📝 ملاحظاتي</button>
      <button data-go="settings">⚙️ الإعدادات</button>
      <button data-go="theme">🌓 تبديل الوضع</button>
    </nav>
    <button class="drawer-logout" id="drawerLogout">👋 تسجيل الخروج</button>
  </aside>`;
  document.body.appendChild(wrap);
  requestAnimationFrame(()=>wrap.classList.add("open"));
  const close=()=>{wrap.classList.remove("open");setTimeout(()=>wrap.remove(),250);};
  wrap.addEventListener("click",e=>{if(e.target===wrap)close();});
  document.getElementById("drawerClose").onclick=close;
  document.getElementById("drawerLogout").onclick=()=>{close();logout();};
  wrap.querySelectorAll("[data-go]").forEach(b=>b.addEventListener("click",()=>{
    const go=b.dataset.go;
    close();
    if(go==="home")renderHome();
    else if(go==="practice")openPracticePicker();
    else if(go==="progress")renderProgressPage();
    else if(go==="compete")renderCompetition();
    else if(go==="editor")renderEditor();
    else if(go==="notes")renderNotes();
    else if(go==="settings")openSettings();
    else if(go==="theme")toggleTheme();
  }));
}

function renderNotes(){
  state.currentView="notes";
  app.innerHTML=`${topbarHTML(true)}
    <h2 class="section-title" style="margin-top:22px;">📝 ملاحظاتي</h2>
    <p class="section-sub">تُحفظ تلقائياً على حسابك</p>
    <textarea id="notesPage" class="notes-area" placeholder="اكتب ملاحظاتك هنا..."></textarea>
    <div id="notesStatus" class="notes-status"></div>`;
  const area=document.getElementById("notesPage");
  const status=document.getElementById("notesStatus");
  area.value=state.notes||"";
  let timer=null;
  area.addEventListener("input",()=>{
    status.textContent="...جاري الحفظ";
    clearTimeout(timer);
    timer=setTimeout(()=>{
      state.notes=area.value;
      saveState();
      status.textContent="✓ تم الحفظ";
    },400);
  });
  document.querySelector(".back-btn")?.addEventListener("click",()=>{
    state.notes=area.value;
    saveState();
    renderHome();
  });
  bindTopbar();
}

function openPasswordPrompt(name){
  openModal(`<div class="modal-title">أهلاً ${escapeHTML(name)} 👋</div><p class="section-sub">اكتب كلمة المرور للدخول</p><div class="password-wrap"><input type="password" id="promptPassword" class="login-input" placeholder="كلمة المرور" autocomplete="off"><button type="button" class="pw-toggle" id="promptToggle">👁️</button></div><div style="margin-top:14px;display:flex;gap:8px;"><button class="btn-secondary" id="promptCancel" style="flex:1;">إلغاء</button><button class="btn-primary" id="promptOk" style="flex:1;">دخول ←</button></div>`);
  const pwInput=document.getElementById("promptPassword");
  pwInput.focus();
  document.getElementById("promptToggle").addEventListener("click",()=>{pwInput.type=pwInput.type==="password"?"text":"password";});
  document.getElementById("promptCancel").addEventListener("click",closeModal);
  const submit=async()=>{
    const pw=pwInput.value;
    if(!pw){toast("💡 اكتب كلمة المرور");pwInput.focus();return;}
    const left=loginLockRemaining();
    if(left>0){toast("💡 محاولات كثيرة، انتظر "+left+" ثانية");return;}
    const data=loadUserData(name);
    if(!data){toast("💡 الحساب ده مش موجود");return;}
    if(data.passwordHash&&!(await verifyPassword(pw,data.passwordHash))){registerLoginFailure();toast("💡 كلمة المرور غير صحيحة");pwInput.select();return;}
    document.getElementById("loginName").value=name;
    document.getElementById("loginPassword").value=pw;
    closeModal();
    handleLoginClick();
  };
  document.getElementById("promptOk").addEventListener("click",submit);
  pwInput.addEventListener("keydown",e=>{if(e.key==="Enter")submit();});
}

// حذف حساب من الجهاز (بعد التأكد من كلمة المرور)
function deleteAccount(name){
  openModal(`<div class="modal-title">حذف الحساب 🗑️</div><p class="section-sub">هيتمسح حساب <strong>${escapeHTML(name)}</strong> وتقدمه ومشاريعه وملاحظاته نهائياً. اكتب كلمة المرور للتأكيد.</p><div class="password-wrap"><input type="password" id="delPassword" class="login-input" placeholder="كلمة المرور" autocomplete="off"></div><div style="margin-top:14px;display:flex;gap:8px;"><button class="btn-secondary" id="delCancel" style="flex:1;">إلغاء</button><button class="btn-danger" id="delOk" style="flex:1;">حذف نهائي</button></div>`);
  const input=document.getElementById("delPassword");
  input.focus();
  document.getElementById("delCancel").addEventListener("click",closeModal);
  document.getElementById("delOk").addEventListener("click",async()=>{
    const left=loginLockRemaining();
    if(left>0){toast("💡 محاولات كثيرة، انتظر "+left+" ثانية");return;}
    const data=loadUserData(name);
    if(!data){closeModal();renderLogin();return;}
    if(data.passwordHash&&!(await verifyPassword(input.value,data.passwordHash))){registerLoginFailure();toast("💡 كلمة المرور غير صحيحة");input.select();return;}
    clearLoginFailures();
    try{
      localStorage.removeItem(BASE_KEY+"state_"+name);
      localStorage.removeItem(BASE_KEY+"projects_"+name);
      localStorage.removeItem(BASE_KEY+"activity_"+name);
      localStorage.removeItem(BASE_KEY+"friends_"+name);
    }catch(e){toast("💡 ما قدرتش أمسح الحساب");return;}
    if(localStorage.getItem(BASE_KEY+"session")===name)localStorage.removeItem(BASE_KEY+"session");
    if(state.currentUser===name)state.currentUser=null;
    closeModal();
    toast("🗑️ تم حذف الحساب");
    renderLogin();
  });
}
function renderWelcome(){
  state.currentView="welcome";
  const courses=Object.values(COURSES);
  const totalLevels=courses.reduce((a,c)=>a+c.levels.length,0);
  const totalQs=courses.reduce((a,c)=>a+c.levels.reduce((b,l)=>b+l.questions.length,0),0);
  const cards=[
    {cls:"wl-html",icon:"🌱",name:"HTML",desc:"بنبني هيكل الصفحة: العناوين والقوائم والجداول والنماذج والوسائط.",n:courses[0].levels.length},
    {cls:"wl-css",icon:"🌷",name:"CSS",desc:"نحوّل الهيكل لتصميم حلو: ألوان وخطوط وتخطيط بـ Flexbox وGrid.",n:courses[1].levels.length},
    {cls:"wl-js",icon:"🚀",name:"JavaScript",desc:"نجعل الصفحة تتفاعل: متغيرات ودوال ومصفوفات وتعديل الـ DOM.",n:courses[2].levels.length},{cls:"wl-seo",icon:"🔍",name:"SEO تقني",desc:"تحسين الموقع ليظهر أفضل في نتائج البحث ومشاركة الروابط.",n:courses[3].levels.length},{cls:"wl-python",icon:"🐍",name:"Python",desc:"صناعة التطبيقات بلغة Python، من أول متغير لحد أول تطبيق حقيقي.",n:courses[4].levels.length}
  ];
  app.innerHTML=`
    <button class="icon-btn login-theme-btn" id="themeBtn" title="تبديل الوضع" aria-label="تبديل الوضع">${themeIcon()}</button>
    <div class="wl">
      <section class="wl-hero">
        <span class="wl-badge">🚀 تعلّم بالممارسة لا بالحفظ</span>
        <h1 class="wl-title">اتعلّم تبني <span class="wl-grad">مواقع الويب</span> من الصفر</h1>
        <p class="wl-sub">مسارات مرتبة خطوة بخطوة، شرح واضح بأمثلة، وأسئلة فيها كود حقيقي تُجرَّب أمامك فوراً.</p>
        <div class="wl-cta-row">
          <button class="wl-cta" id="startBtn">ابدأ الآن ←</button>
          <a class="wl-ghost" href="#wlCourses">شوف المسارات</a>
        </div>
        <div class="wl-stats">
          <div><strong>${courses.length}</strong><span>مسارات</span></div>
          <div><strong>${totalLevels}</strong><span>مستوى</span></div>
          <div><strong>${totalQs}+</strong><span>سؤال</span></div>
        </div>
      </section>

      <section class="wl-visual" aria-hidden="true">
        <div class="wl-window">
          <div class="wl-dots"><i></i><i></i><i></i><span>index.html</span></div>
          <pre class="wl-code"><code><span class="tk-tag">&lt;h1</span> <span class="tk-attr">class</span>=<span class="tk-string">"title"</span><span class="tk-tag">&gt;</span>أهلاً بيك 👋<span class="tk-tag">&lt;/h1&gt;</span>
<span class="tk-tag">&lt;p&gt;</span>ابدأ رحلتك في الويب<span class="tk-tag">&lt;/p&gt;</span>

<span class="tk-prop">.title</span> {
  <span class="tk-prop">color</span>: <span class="tk-color">#5b7c99</span>;
  <span class="tk-prop">font-size</span>: <span class="tk-num">2rem</span>;
}

<span class="tk-kw">const</span> go = <span class="tk-fn">start</span>();<span class="wl-caret"></span></code></pre>
        </div>
      </section>

      <section class="wl-courses" id="wlCourses">
        <h2 class="wl-h2">المسارات</h2>
        <div class="wl-grid">
          ${cards.map(c=>`
          <div class="wl-course ${c.cls}">
            <div class="wl-course-icon">${c.icon}</div>
            <h3>${c.name}</h3>
            <p>${c.desc}</p>
            <span class="wl-chip">${c.n} مستويات</span>
          </div>`).join("")}
        </div>
      </section>

      <section class="wl-steps">
        <h2 class="wl-h2">كيف تعمل؟</h2>
        <div class="wl-grid wl-grid-3">
          <div class="wl-step"><span class="wl-num">1</span><h3>اقرا الشرح</h3><p>كل مستوى يبدأ بشرح مبسط يحتوي على أمثلة كود وتنبيهات على الأخطاء الشائعة.</p></div>
          <div class="wl-step"><span class="wl-num">2</span><h3>جرّب في الاختبار</h3><p>10 أسئلة اختيار من متعدد، وأسئلة كتابة كود بتتحقق منها فوراً.</p></div>
          <div class="wl-step"><span class="wl-num">3</span><h3>افتح المستوى الذي بعده</h3><p>تحتاج إلى 60% لكي تكمل. ولو رسبت يمكنك مراجعة الشرح وجرّب أسئلة بديلة.</p></div>
        </div>
      </section>

      <section class="wl-final">
        <h2 class="wl-h2">جاهز تبدأ؟</h2>
        <p class="wl-sub">يمكنك الدخول بحساب، وتقدمك يُحفظ على المتصفح الذي بتستخدمه.</p>
        <button class="wl-cta" id="startBtn2">ابدأ الآن ←</button>
      </section>
    </div>`;
  document.getElementById("themeBtn").addEventListener("click",toggleTheme);
  document.getElementById("startBtn").addEventListener("click",renderLogin);
  document.getElementById("startBtn2").addEventListener("click",renderLogin);
}

function renderLogin(){
  state.currentView="login";
  const users=getSavedUsers();
  app.innerHTML=`
    <button class="icon-btn login-theme-btn" id="themeBtn" title="تبديل الوضع">${themeIcon()}</button>
    <div class="login-wrap fade-in">
      <div class="login-card">
        <div class="login-logo">⌘</div>
        <h1 class="login-title">أكاديمية الكود</h1>
        <p class="login-sub">سجّل دخولك أو أنشئ حساباً جديداً</p>
        ${users.length?`<div class="login-section"><div class="login-label">مستخدمون سابقون:</div><div class="user-list">${users.map(u=>{
          const data = loadUserData(u);
          const av = data && data.avatar ? `<img src="${escapeAttr(data.avatar)}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;">` : u.charAt(0).toUpperCase();
          return `<div class="user-chip-wrap"><button class="user-chip" data-user="${escapeAttr(u)}"><span class="user-avatar" style="overflow:hidden;">${escapeHTML(av)}</span><span>${escapeHTML(u)}</span></button><button class="user-del" data-del="${escapeAttr(u)}" aria-label="حذف الحساب" title="حذف الحساب">🗑️</button></div>`;
        }).join("")}</div></div>`:""}
        <div class="login-section">
          <div class="login-label">الاسم:</div>
          <input type="text" id="loginName" class="login-input" placeholder="اكتب اسمك" maxlength="30" autocomplete="off">
          <div class="login-label" style="margin-top:12px;">كلمة المرور:</div>
          <div class="password-wrap"><input type="password" id="loginPassword" class="login-input" placeholder="كلمة المرور" autocomplete="off"><button type="button" class="pw-toggle" data-target="loginPassword">👁️</button></div>
          <div id="confirmSection">
            <div class="login-label" style="margin-top:12px;">تأكيد كلمة المرور:</div>
            <div class="password-wrap"><input type="password" id="loginConfirm" class="login-input" placeholder="أعد كتابة كلمة المرور" autocomplete="off"><button type="button" class="pw-toggle" data-target="loginConfirm">👁️</button></div>
          </div>
          <button class="btn-primary" id="loginBtn" style="margin-top:16px;">دخول / إنشاء حساب ←</button>
        </div>
      </div>
    </div>`;
  document.getElementById("themeBtn").addEventListener("click",toggleTheme);
  document.querySelectorAll(".user-chip").forEach(c=>c.addEventListener("click",()=>openPasswordPrompt(c.dataset.user)));
  document.querySelectorAll(".user-del").forEach(b=>b.addEventListener("click",()=>deleteAccount(b.dataset.del)));
  document.querySelectorAll(".pw-toggle").forEach(btn=>btn.addEventListener("click",()=>{const t=document.getElementById(btn.dataset.target);if(t){t.type=t.type==="password"?"text":"password";btn.textContent=t.type==="password"?"👁️":"🙈";}}));
  document.getElementById("loginName").addEventListener("input",updateConfirmVisibility);
  document.getElementById("loginBtn").addEventListener("click",()=>{handleLoginClick().catch(()=>toast("💡 حدث خطأ، جرّب مرة أخرى"));});
  ["loginName","loginPassword","loginConfirm"].forEach(id=>{document.getElementById(id)?.addEventListener("keydown",e=>{if(e.key==="Enter")handleLoginClick();});});
  updateConfirmVisibility();
}

function updateConfirmVisibility(){
  const name=document.getElementById("loginName").value.trim();
  const section=document.getElementById("confirmSection");
  if(!section)return;
  const isExisting=name&&getSavedUsers().includes(name);
  section.style.display=isExisting?"none":"block";
}

async function handleLoginClick(){
  const name=document.getElementById("loginName").value.trim();
  const password=document.getElementById("loginPassword").value;
  const confirm=document.getElementById("loginConfirm").value;

  const left=loginLockRemaining();
  if(left>0){toast("💡 محاولات كثيرة، انتظر "+left+" ثانية");return;}
  if(name.length<2){toast("💡 اكتب اسم من حرفين على الأقل");return;}

  const isExisting=getSavedUsers().includes(name);
  if(isExisting){
    const data=loadUserData(name);
    if(!data){toast("💡 خطأ في تحميل البيانات");return;}
    if(!data.passwordHash){
      state.currentUser=name;state.passwordHash=await hashPassword(password);state.progress=data.progress;state.lastActive=data.lastActive;state.isDev=false;state.avatar=data.avatar;state.notes=data.notes||"";saveState();
      toast("✨ تم تأمين حسابك القديم! أهلاً "+name); renderHome(); return;
    }
    if(!(await verifyPassword(password,data.passwordHash))){registerLoginFailure();toast("💡 كلمة المرور غير صحيحة");return;}
    clearLoginFailures();
    const modern=isModernHash(data.passwordHash);
    state.currentUser=name;state.passwordHash=modern?data.passwordHash:await hashPassword(password);state.progress=data.progress;state.lastActive=data.lastActive;state.isDev=false;state.avatar=data.avatar||null;state.notes=data.notes||"";
    if(!modern)saveState();
    toast("أهلاً "+name+" 👋"); renderHome();
  }else{
    if(password.length<8){toast("💡 كلمة المرور 8 أحرف على الأقل");return;}
    if(password!==confirm){toast("💡 كلمتا المرور غير متطابقتين");return;}
    state.currentUser=name;state.passwordHash=await hashPassword(password);state.progress=defaultProgress();state.lastActive=null;state.isDev=false;state.avatar=null;state.notes="";
    saveState(); toast("🎉 تم إنشاء الحساب! أهلاً "+name); renderHome();
  }
}

function askConfirm(message, onYes){
  openModal(`<div class="modal-header"><h3>تأكيد</h3></div><p class="section-sub" style="margin-bottom:16px;">${escapeHTML(message)}</p><div style="display:flex;gap:8px;"><button class="btn-secondary" id="confirmNo" style="flex:1;">لا</button><button class="btn-danger" id="confirmYes" style="flex:1;">نعم</button></div>`);
  document.getElementById("confirmNo").onclick=closeModal;
  document.getElementById("confirmYes").onclick=()=>{closeModal();onYes();};
}

function logout(){
  askConfirm("تسجيل الخروج؟ تقدمك محفوظ بكلمة المرور.", doLogout);
}

function doLogout(){
  testSession=null;
  state.currentUser=null;state.passwordHash=null;state.isDev=false;state.avatar=null;state.notes="";localStorage.removeItem(BASE_KEY+"session");
  state.currentCourse=null;state.currentLevel=null;state.lastActive=null;state.progress=defaultProgress();
  closeModal(); renderLogin();
}

function openSettings(){
  const avatarHTML = state.avatar 
    ? `<img src="${escapeAttr(state.avatar)}" style="width:80px;height:80px;border-radius:50%;object-fit:cover;border:3px solid var(--primary);box-shadow:var(--shadow);">` 
    : `<div style="width:80px;height:80px;border-radius:50%;background:linear-gradient(135deg, var(--primary), #7fa1bb);color:#fff;display:grid;place-items:center;font-size:2rem;font-weight:800;box-shadow:var(--shadow);">${state.currentUser.charAt(0).toUpperCase()}</div>`;

  openModal(`
    <div class="modal-header"><h3>الإعدادات</h3><button class="modal-close" id="closeModalBtn">✕</button></div>
    
    <div class="settings-section" style="text-align:center;">
      <div style="margin-bottom:16px;">${avatarHTML}</div>
      <input type="file" id="avatarInput" accept="image/*" style="display:none;">
      <button class="btn-secondary" id="pickAvatarBtn" style="background:var(--primary-soft);color:var(--primary-dark);border:none;">📷 تغيير الصورة الشخصية</button>
      ${state.avatar ? `<button class="btn-danger" id="removeAvatarBtn" style="margin-top:8px;padding:10px;">🗑️ حذف الصورة</button>` : ''}
    </div>

    <div class="settings-section">
      <span class="settings-label">الاسم الحالي</span>
      <div class="settings-value">${escapeHTML(state.currentUser)} ${state.isDev ? "🛠️ (مطور)" : ""}</div>
      <button class="btn-secondary" id="changeNameBtn">تغيير الاسم</button>
      <button class="btn-secondary" id="changePwBtn">تغيير كلمة المرور</button>
    </div>
    
    <div class="settings-section">
      <button class="btn-secondary" id="logoutBtn">تسجيل الخروج</button>
    </div>
  `);

  document.getElementById("closeModalBtn").onclick=closeModal;
  document.getElementById("changeNameBtn").onclick=openChangeName;
  document.getElementById("changePwBtn").onclick=openChangePassword;
  document.getElementById("logoutBtn").onclick=logout;
  document.getElementById("avatarInput").onchange = (e) => handleAvatarUpload(e.target);
  document.getElementById("pickAvatarBtn").onclick = () => document.getElementById("avatarInput").click();
  
  if(state.avatar) {
    document.getElementById("removeAvatarBtn").onclick = () => {
      askConfirm("حذف الصورة الشخصية؟", () => { state.avatar = null; saveState(); toast("تم حذف الصورة"); closeModal(); renderHome(); });
    };
  }

}

function openChangeName(){
  openModal(`<div class="modal-header"><h3>تغيير الاسم</h3><button class="modal-close" id="closeModalBtn">✕</button></div>
    <input type="text" id="newNameInput" class="login-input" value="${escapeAttr(state.currentUser)}" maxlength="30">
    <button class="btn-primary" id="confirmNameBtn" style="margin-top:12px;">حفظ</button>`);
  const i=document.getElementById("newNameInput");i.focus();i.select();
  document.getElementById("closeModalBtn").onclick=closeModal;
  document.getElementById("confirmNameBtn").onclick=()=>changeName(i.value);
  i.addEventListener("keydown",e=>{if(e.key==="Enter")document.getElementById("confirmNameBtn").click();});
}

function changeName(newName){
  newName=newName.trim();
  if(newName.length<2){toast("💡 اسم قصير");return;}
  if(newName===state.currentUser){toast("نفس الاسم");return;}
  if(getSavedUsers().includes(newName)){toast("💡 الاسم مستخدم بالفعل");return;}
  const oldKey=getLSKey();
  const oldData=localStorage.getItem(oldKey);
  state.currentUser=newName; saveState();
  if(oldData)localStorage.removeItem(oldKey);
  toast("✨ تم تغيير الاسم"); closeModal(); renderHome();
}

function openChangePassword(){
  openModal(`<div class="modal-header"><h3>تغيير كلمة المرور</h3><button class="modal-close" id="closeModalBtn">✕</button></div>
    <div class="login-label">كلمة المرور الحالية:</div>
    <div class="password-wrap"><input type="password" id="oldPw" class="login-input" placeholder="الحالية"><button type="button" class="pw-toggle" data-target="oldPw">👁️</button></div>
    <div class="login-label" style="margin-top:12px;">الجديدة:</div>
    <div class="password-wrap"><input type="password" id="newPw" class="login-input" placeholder="الجديدة"><button type="button" class="pw-toggle" data-target="newPw">👁️</button></div>
    <div class="login-label" style="margin-top:12px;">تأكيد الجديدة:</div>
    <div class="password-wrap"><input type="password" id="confPw" class="login-input" placeholder="أعد كتابتها"><button type="button" class="pw-toggle" data-target="confPw">👁️</button></div>
    <button class="btn-primary" id="savePwBtn" style="margin-top:16px;">حفظ</button>`);
  document.getElementById("closeModalBtn").onclick=closeModal;
  document.querySelectorAll(".pw-toggle").forEach(btn=>btn.addEventListener("click",()=>{const t=document.getElementById(btn.dataset.target);if(t){t.type=t.type==="password"?"text":"password";btn.textContent=t.type==="password"?"👁️":"🙈";}}));
  document.getElementById("savePwBtn").onclick=async()=>{
    const o=document.getElementById("oldPw").value,n=document.getElementById("newPw").value,c=document.getElementById("confPw").value;
    if(!(await verifyPassword(o,state.passwordHash))){toast("💡 الحالية غير صحيحة");return;}
    if(n.length<8){toast("💡 الجديدة 8 أحرف على الأقل");return;}
    if(n!==c){toast("💡 الجديدتان غير متطابقتين");return;}
    state.passwordHash=await hashPassword(n);saveState();closeModal();toast("✨ تم تغيير كلمة المرور");
  };
}

/* ===== نشاط المستخدم والهدف اليومي ===== */
const DAILY_GOAL=2;
function todayKey(d){
  const x=d||new Date();
  return x.getFullYear()+"-"+String(x.getMonth()+1).padStart(2,"0")+"-"+String(x.getDate()).padStart(2,"0");
}
function activityKey(){return BASE_KEY+"activity_"+state.currentUser;}
function loadActivity(){
  try{const v=JSON.parse(localStorage.getItem(activityKey())||"{}");return (v&&typeof v==="object")?v:{};}catch(e){return {};}
}
function saveActivity(a){try{localStorage.setItem(activityKey(),JSON.stringify(a));}catch(e){}}
function todayEntry(a){
  const k=todayKey();
  return a[k]||{minutes:0,actions:0,opened:[]};
}
function bumpMinutes(amount){
  if(!state.currentUser)return;
  const a=loadActivity(); const day=todayEntry(a);
  day.minutes=(day.minutes||0)+amount;
  a[todayKey()]=day;
  saveActivity(a);
}
function recordAction(){
  if(!state.currentUser)return;
  const a=loadActivity(); const day=todayEntry(a);
  day.actions=(day.actions||0)+1;
  a[todayKey()]=day;
  saveActivity(a);
}
function recordLessonOpen(courseId,level){
  if(!state.currentUser)return;
  const a=loadActivity(); const day=todayEntry(a);
  const key=courseId+":"+level;
  day.opened=day.opened||[];
  if(day.opened.indexOf(key)!==-1)return;
  day.opened.push(key);
  day.actions=(day.actions||0)+1;
  a[todayKey()]=day;
  saveActivity(a);
}
function streakDays(a){
  const hasToday=a[todayKey()]&&a[todayKey()].actions>0;
  let n=0;
  for(let i=hasToday?0:1;i<400;i++){
    const d=new Date(); d.setDate(d.getDate()-i);
    const v=a[todayKey(d)];
    if(v&&v.actions>0)n++; else break;
  }
  return n;
}
function formatMinutes(m){
  const r=Math.round(m);
  if(r<60)return r+" دقيقة";
  return Math.floor(r/60)+" ساعة "+(r%60?(r%60)+" دقيقة":"");
}
function activityCardHTML(){
  const a=loadActivity();
  const t=todayEntry(a);
  const actions=t.actions||0;
  const pct=Math.min(100,Math.round((actions/DAILY_GOAL)*100));
  const streak=streakDays(a);
  const days=["أحد","إثنين","ثلاثاء","أربعاء","خميس","جمعة","سبت"];
  const week=[];
  for(let i=6;i>=0;i--){
    const d=new Date(); d.setDate(d.getDate()-i);
    const v=a[todayKey(d)];
    week.push({label:days[d.getDay()],min:v?Math.round(v.minutes||0):0});
  }
  const max=Math.max(5,...week.map(w=>w.min));
  const total=Object.values(a).reduce((s,v)=>s+((v&&v.minutes)||0),0);
  const msg=pct>=100
    ? "🎉 حققت هدف اليوم! كمّل كده وإنت رايح صح."
    : (actions>0 ? "قريب! باقي "+(DAILY_GOAL-actions)+" نشاط لهدف اليوم." : "ابدأ أول نشاط النهارده، والخطوة الصغيرة كفاية.");
  return `<section class="hm-activity">
    <div class="hm-act-top">
      <div><strong>هدف اليوم</strong><span class="hm-act-count">${Math.min(actions,DAILY_GOAL)} / ${DAILY_GOAL}</span></div>
      <div class="hm-streak">🔥 ${streak} ${streak===1?"يوم":"أيام"} متتالية</div>
    </div>
    <div class="hm-bar hm-goal"><i style="width:${pct}%"></i></div>
    <p class="hm-act-msg">${msg}</p>
    <div class="hm-act-stats">
      <div><strong>${formatMinutes(t.minutes||0)}</strong><span>وقتك النهارده</span></div>
      <div><strong>${formatMinutes(total)}</strong><span>إجمالي وقتك</span></div>
    </div>
    <div class="hm-week">${week.map(w=>`<div class="hm-col"><div class="hm-col-fill" style="height:${Math.round((w.min/max)*100)}%" title="${w.min} دقيقة"></div><small>${w.label}</small></div>`).join("")}</div>
  </section>`;
}
setInterval(()=>{
  if(state.currentUser&&document.visibilityState==="visible")bumpMinutes(0.25);
},15000);

/* ===== رسالة "اشتقنا إليك" لما يرجع المستخدم بعد غياب ===== */
let welcomeBackShownFor=null;
function maybeWelcomeBack(){
  if(!state.currentUser||welcomeBackShownFor===state.currentUser)return;
  welcomeBackShownFor=state.currentUser;
  const a=loadActivity();
  const keys=Object.keys(a).filter(k=>a[k]&&(a[k].actions||0)>0).sort();
  if(!keys.length)return;
  const last=keys[keys.length-1];
  if(last===todayKey())return;
  const days=Math.round((new Date(todayKey())-new Date(last))/86400000);
  if(days<3)return;
  const lastCourse=state.lastActive&&COURSES[state.lastActive.courseId];
  const where=lastCourse?`<p class="section-sub">آخر مكان وقفت عنده: ${escapeHTML(lastCourse.name)}، المستوى ${state.lastActive.level}.</p>`:"";
  openModal(`<div class="modal-title">اشتقنا إليك يا ${escapeHTML(state.currentUser)} 💙</div>
    <p class="section-sub">غبت عنّا ${days} أيام. كل خطوة تتعلمها بتفرق، والرجوع بعد الغياب أسهل مما تتخيل.</p>
    ${where}
    <div style="display:flex;gap:8px;margin-top:14px;">
      <button class="btn-secondary" id="wbLater" style="flex:1;">لاحقاً</button>
      <button class="btn-primary" id="wbGo" style="flex:1;">${lastCourse?"أكمل من حيث توقفت":"ابدأ مستوى جديد"} ←</button>
    </div>`);
  document.getElementById("wbLater").addEventListener("click",closeModal);
  document.getElementById("wbGo").addEventListener("click",()=>{
    closeModal();
    if(lastCourse){state.currentCourse=state.lastActive.courseId;state.currentLevel=state.lastActive.level;renderLesson();}
    else renderHome();
  });
}

/* ===== الشارات والخبرة (بتتحدث حسب تقدمك، ولو فاتت مدة من غير مراجعة بتنبهك) ===== */
const REVIEW_AFTER_DAYS=30;
function trackLevels(k){return COURSES[k]?COURSES[k].levels.length:0;}
function trackPassed(k){const p=state.progress[k];return p?(p.passed||[]).length:0;}
function tierFor(passed,total){
  if(!total)return null;
  if(passed>=total)return {name:"ذهبية",icon:"🥇"};
  if(passed>=Math.ceil(total*0.5))return {name:"فضية",icon:"🥈"};
  if(passed>=Math.ceil(total*0.2))return {name:"برونزية",icon:"🥉"};
  return null;
}
function daysBetween(a,b){return Math.round((new Date(b)-new Date(a))/86400000);}
function trackActivityDates(k){
  const a=loadActivity(); let first=null,last=null;
  Object.keys(a).sort().forEach(d=>{
    const opened=(a[d]&&a[d].opened)||[];
    if(opened.some(x=>x.indexOf(k+":")===0)){if(!first)first=d;last=d;}
  });
  return {first,last};
}
function badgesCardHTML(){
  const keys=Object.keys(COURSES);
  const rows=keys.map(k=>{
    const total=trackLevels(k), passed=trackPassed(k), tier=tierFor(passed,total);
    const dates=trackActivityDates(k);
    const exp=dates.first?daysBetween(dates.first,todayKey())+1:0;
    const stale=!!dates.last&&daysBetween(dates.last,todayKey())>REVIEW_AFTER_DAYS;
    const status=!tier?"ابدأ المسار عشان تكسب أول شارة":(stale?"⚠️ يحتاج مراجعة، آخر نشاط من أكتر من "+REVIEW_AFTER_DAYS+" يوم":"✨ محدّثة");
    return `<div class="bd-row"><span class="bd-icon">${tier?tier.icon:"⬜"}</span><div class="bd-info"><strong>${escapeHTML(COURSES[k].name)}${tier?" • "+tier.name:""}</strong><small>${passed} من ${total} مستويات • خبرة ${exp} يوم • ${status}</small></div></div>`;
  }).join("");
  const master=keys.length&&keys.every(k=>trackPassed(k)>=trackLevels(k))
    ? `<div class="bd-master">🏅 خبير متكامل: أكملت كل المسارات</div>` : "";
  return `<section class="bd-card"><h3 class="hm-h3">شاراتك</h3>${master}${rows}</section>`;
}

function renderHome(){
  state.currentView="home";
  Object.keys(COURSES).forEach(k=>{if(!state.progress[k])state.progress[k]={unlocked:1,passed:[]};});
  try{localStorage.setItem(BASE_KEY+"session",state.currentUser);}catch(e){}
  const cs=Object.values(COURSES);
  const tp=Object.values(state.progress).reduce((s,p)=>s+p.passed.length,0);
  const tl=cs.reduce((s,c)=>s+c.levels.length,0);
  const pct=Math.round((tp/tl)*100);
  const C=2*Math.PI*34;
  const offset=(C*(1-pct/100)).toFixed(1);
  const initial=(state.currentUser||"?").trim().charAt(0);
  const avatar=state.avatar
    ?`<img class="hm-avatar" src="${escapeAttr(state.avatar)}" alt="">`
    :`<div class="hm-avatar hm-avatar-initial">${escapeHTML(initial)}</div>`;
  const devBadge=state.isDev?`<span class="hm-dev">🛠️ مطور</span>`:"";
  const cont=state.lastActive&&state.lastActive.courseId&&COURSES[state.lastActive.courseId]
    ?`<button class="hm-continue" id="continueBtn"><span class="hm-play">▶</span><span class="hm-cont-text"><strong>أكمل من حيث توقفت</strong><small>${COURSES[state.lastActive.courseId].name} • المستوى ${state.lastActive.level}</small></span><span class="hm-arrow">←</span></button>`
    :"";

  app.innerHTML=`
    ${topbarHTML(false)}
    <section class="hm-hero">
      <div class="hm-hello">
        ${avatar}
        <div>
          <div class="hm-greet">أهلاً يا ${escapeHTML(state.currentUser)} ${devBadge}</div>
          <div class="hm-sub">اختر مسارك وأكمل رحلتك</div>
        </div>
      </div>
      <div class="hm-ring">
        <svg viewBox="0 0 80 80" aria-hidden="true">
          <circle cx="40" cy="40" r="34" class="hm-ring-bg"></circle>
          <circle cx="40" cy="40" r="34" class="hm-ring-fg" style="stroke-dasharray:${C.toFixed(1)};stroke-dashoffset:${offset};"></circle>
        </svg>
        <div class="hm-ring-val">${pct}%</div>
      </div>
      <div class="hm-stats">
        <div><strong>${tp}</strong><span>مستوى مكتمل</span></div>
        <div><strong>${tl-tp}</strong><span>متبقي</span></div>
        <div><strong>${cs.length}</strong><span>مسارات</span></div>
      </div>
    </section>
    ${cont}
    <h3 class="hm-h3">مساراتك</h3>
    <div class="hm-grid">${cs.map(courseCardHTML).join("")}</div>`;

  document.querySelectorAll(".hm-course").forEach(c=>c.addEventListener("click",()=>{
    state.currentCourse=c.dataset.course;
    renderCourse();
  }));
  document.getElementById("continueBtn")?.addEventListener("click",()=>{state.currentCourse=state.lastActive.courseId;state.currentLevel=state.lastActive.level;renderLesson();});
  bindTopbar();
  processPendingFriend();
  maybeWelcomeBack();
}

function courseCardHTML(c){
  const m=state.progress[c.id]||{unlocked:1,passed:[]};
  const t=c.levels.length;
  const p=m.passed.length;
  const pct=Math.round((p/t)*100);
  const accent={html:"wl-html",css:"wl-css",js:"wl-js",seo:"wl-seo",python:"wl-python"}[c.id]||"";
  const label=p===0?"ابدأ المسار":(p===t?"مكتمل ✓":"أكمل المسار");
  return `<button class="hm-course ${accent}" data-course="${c.id}">
    <div class="hm-course-top"><div class="wl-course-icon">${c.icon}</div><span class="hm-course-pct">${pct}%</span></div>
    <div class="hm-course-name">${c.name}</div>
    <div class="hm-course-desc">${c.desc}</div>
    <div class="hm-bar"><i style="width:${pct}%"></i></div>
    <div class="hm-course-foot"><span>${p} / ${t} مستوى</span><span class="hm-course-label">${label}</span></div>
  </button>`;
}

function renderCourse(){
  state.currentView="course";
  Object.keys(COURSES).forEach(k=>{if(!state.progress[k])state.progress[k]={unlocked:1,passed:[]};});
  const c=COURSES[state.currentCourse];
  const m=state.progress[c.id];
  app.innerHTML=`${topbarHTML(true)}<h2 class="section-title">${c.name}</h2><p class="section-sub">${c.desc}</p><div class="levels-list">${c.levels.map((l,i)=>levelItemHTML(l,i,m)).join("")}</div><button class="btn-secondary" id="practiceBtn" style="margin-top:18px;">${practiceProgress(c.id).unlocked?"🎲 تدريب عام في "+c.name+" (15 سؤال)":"🔒 تدريب عام في "+c.name+" يتفتح بعد كل مستوياته"}</button><p class="section-sub" style="margin-top:8px;text-align:center;">التدريب العام ما بيأثرش على تقدمك</p>`;
  document.querySelector(".back-btn")?.addEventListener("click",renderHome);
  document.querySelectorAll(".level-item.clickable").forEach(it=>it.addEventListener("click",()=>{state.currentLevel=parseInt(it.dataset.level,10);renderLesson();}));
  document.getElementById("practiceBtn").addEventListener("click",()=>{state.currentLevel=null;startTest(false,c.id);});
  bindTopbar();
}

function levelItemHTML(l,i,m){
  const n=i+1;
  const p=m.passed.includes(n);
  const u=state.isDev ? true : (n<=m.unlocked); 
  const cls=p?"done clickable":(u?"clickable":"locked");
  const st=p?"🔁":(u?"▶️":"🔒");
  const qc=l.questions.length;
  return `<div class="level-item ${cls}" data-level="${n}"><div class="level-num">${n}</div><div class="level-info"><div class="level-title">${l.title}</div><div class="level-sub">${p?"مكتمل • اضغط لمراجعته":(u?"متاح":"مغلق")} • ${qc} سؤال${m.best&&m.best[n]!==undefined?` • أفضل نتيجة ${m.best[n]}%`:""}</div></div><div class="level-status">${st}</div></div>`;
}

function getPGKey(){return PLAYGROUND_KEY+state.currentCourse+"_"+state.currentLevel;}
function loadPG(){return localStorage.getItem(getPGKey())||"";}
function savePG(c){try{localStorage.setItem(getPGKey(),c);}catch(e){}}

function getPGStarter(cid){
  if(cid==="html")return `<!-- اكتب HTML هنا -->\n<h1>مرحباً</h1>\n<p>فقرة تجريبية</p>`;
  if(cid==="css")return `/* اكتب CSS هنا */\nh1 {\n  color: #5b7c99;\n}`;
  if(cid==="js")return `// اكتب JS هنا\nconsole.log("مرحباً!");`;
  return "";
}

function renderPlayground(){
  if(!["html","css","js"].includes(state.currentCourse))return "";
  const cid=state.currentCourse;
  let code=loadPG();
  if(!code)code=getPGStarter(cid);
  let hint="اكتب كود HTML وجرّب";
  if(cid==="css")hint="اكتب CSS — يُطبق على HTML جاهز";
  if(cid==="js")hint="اكتب JS — النتيجة في الكونسول";
  return `<div class="playground"><div class="pg-header"><span class="pg-icon">💻</span><span>جرّب بنفسك — <code>${escapeHTML(hint)}</code></span></div><div class="pg-body"><textarea class="pg-editor" id="pgEditor" spellcheck="false">${escapeAttr(code)}</textarea><div class="pg-actions"><button class="pg-btn pg-run" id="pgRun">▶ جرّب الكود</button><button class="pg-btn pg-clear" id="pgClear" title="مسح">🗑️</button></div><div class="pg-preview-label">👁️ النتيجة:</div><iframe class="pg-iframe" id="pgIframe" sandbox="allow-scripts"></iframe></div></div>`;
}

/* ---------- syntax highlighting (no external libraries) ---------- */
const TOKEN_RULES={
  cm:/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|\/\/[^\n]*/,
  string:/"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*'|`(?:\\.|[^`\\])*`/,
  tag:/<\/?[a-zA-Z][\w-]*|<!DOCTYPE/,
  attr:/\b[a-zA-Z-:]+(?==)/,
  entity:/&[a-zA-Z]+;|&#\d+;/,
  atrule:/@[\w-]+/,
  color:/#[0-9a-fA-F]{3,8}\b/,
  kw:/\b(?:const|let|var|function|return|if|else|for|while|do|switch|case|break|continue|new|class|extends|import|export|from|default|async|await|try|catch|finally|throw|typeof|instanceof|in|of|this|yield)\b/,
  bool:/\b(?:true|false|null|undefined|NaN|Infinity)\b/,
  prop:/[a-zA-Z-]+(?=\s*:(?!:))/,
  fn:/\b[A-Za-z_$][\w$]*(?=\s*\()/,
  num:/-?\b\d+(?:\.\d+)?(?:px|em|rem|%|vh|vw|fr|ms|s|deg)?\b/
};
const LANG_RULES={
  html:["cm","string","tag","attr","entity"],
  css:["cm","string","atrule","color","prop","num"],
  js:["cm","string","kw","bool","num","fn"],
  all:["cm","string","tag","attr","entity","atrule","color","kw","bool","prop","fn","num"]
};
function escapeText(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;");}
function highlightCode(code,lang){
  const names=LANG_RULES[lang]||LANG_RULES.all;
  const big=new RegExp(names.map(n=>"("+TOKEN_RULES[n].source+")").join("|"),"g");
  let out="",last=0,m;
  while((m=big.exec(code))){
    out+=escapeText(code.slice(last,m.index));
    const hit=names.findIndex((_,i)=>m[i+1]!==undefined);
    out+=`<span class="tk-${names[hit]}">${escapeText(m[0])}</span>`;
    last=m.index+m[0].length;
    if(m[0].length===0)big.lastIndex++;
  }
  return out+escapeText(code.slice(last))+"\n";
}
function highlightBlocks(){
  document.querySelectorAll(".explanation pre code").forEach(c=>{
    if(c.dataset.hl)return;
    c.innerHTML=highlightCode(c.textContent,"all").replace(/\n$/,"");
    c.dataset.hl="1";
  });
}

function makeEditor(textarea,lang){
  const wrap=document.createElement("div");
  wrap.className="code-wrap";
  const hl=document.createElement("pre");
  hl.className="code-hl";
  hl.setAttribute("aria-hidden","true");
  textarea.parentNode.insertBefore(wrap,textarea);
  wrap.appendChild(hl);
  wrap.appendChild(textarea);
  textarea.classList.add("code-area","code-over");
  textarea.spellcheck=false;
  textarea.setAttribute("dir","ltr");
  textarea.style.overflow="hidden";
  const fit=()=>{textarea.style.height="auto";textarea.style.height=Math.max(textarea.scrollHeight,180)+"px";};
  window.addEventListener("resize",fit);
  const paint=()=>{fit();hl.innerHTML=highlightCode(textarea.value,lang);hl.scrollTop=0;hl.scrollLeft=0;};
  textarea.addEventListener("scroll",()=>{hl.scrollTop=textarea.scrollTop;hl.scrollLeft=textarea.scrollLeft;});
  textarea.addEventListener("keydown",e=>{
    if(e.key!=="Tab")return;
    e.preventDefault();
    const a=textarea.selectionStart,b=textarea.selectionEnd;
    textarea.value=textarea.value.slice(0,a)+"  "+textarea.value.slice(b);
    textarea.selectionStart=textarea.selectionEnd=a+2;
    textarea.dispatchEvent(new Event("input"));
  });
  textarea.addEventListener("input",paint);
  paint();
  const editor={
    getValue:()=>textarea.value,
    setValue:v=>{textarea.value=v;paint();},
    on:(ev,fn)=>{if(ev==="change")textarea.addEventListener("input",()=>fn(editor));}
  };
  return editor;
}

function bindPlayground(){
  const textarea = document.getElementById("pgEditor");
  if(!textarea) return;

  const mode = state.currentCourse === "html" ? "htmlmixed" : (state.currentCourse === "css" ? "css" : "javascript");
  
  const editor = makeEditor(textarea,"html");

  editor.on("change", (cm) => {
    savePG(cm.getValue());
  });

  const runBtn = document.getElementById("pgRun");
  const clearBtn = document.getElementById("pgClear");
  
  clearBtn?.addEventListener("click",()=>{
    askConfirm("مسح الكود؟", ()=>{
      editor.setValue("");
      savePG("");
      document.getElementById("pgIframe").srcdoc="";
      toast("تم المسح");
    });
  });
  
  runBtn?.addEventListener("click",()=>{
     const iframe = document.getElementById("pgIframe");
     if(iframe) updatePreview(iframe, editor.getValue(), state.currentCourse);
  });
  
  setTimeout(()=>{
     const iframe = document.getElementById("pgIframe");
     if(iframe) updatePreview(iframe, editor.getValue(), state.currentCourse);
  },300);
}

function updatePreview(i,code,lang){
  const bs=`<style>
    body { font-family: 'Segoe UI', Tahoma, Arial, sans-serif; padding: 15px; margin: 0; color: #2b2d33; background: #ffffff; direction: rtl; box-sizing: border-box; line-height: 1.6; }
    h1 { margin-top: 0; color: #333; }
    pre { background: #f5f5f5; padding: 10px; border-radius: 5px; direction: ltr; text-align: left; overflow-x: auto; font-family: monospace; }
  </style>`;
  let s="";
  if(lang==="html"){
    s=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${bs}</head><body>${code}</body></html>`;
  }else if(lang==="css"){
    s=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${bs}<style>${code}</style></head><body><h1>عنوان تجريبي</h1><p>فقرة نصية للتجربة.</p><button>زر</button><div class="box">صندوق</div></body></html>`;
  }else if(lang==="js"){
    const esc=code.replace(/<\/script>/gi,"<\\/script>");
    s=`<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="UTF-8">${bs}</head><body><div style="background:#1e1e1e;color:#0f0;padding:12px;border-radius:8px;font-family:monospace;font-size:13px;direction:ltr;text-align:left;min-height:80px;" id="out"></div><script>(function(){const o=document.getElementById('out');console.log=(...a)=>{const d=document.createElement('div');d.style.padding='4px 0';d.style.borderBottom='1px solid #333';d.textContent=a.map(x=>typeof x==='object'?JSON.stringify(x):String(x)).join(' ');o.appendChild(d);};try{${esc}}catch(e){const d=document.createElement('div');d.style.color='#f88';d.textContent='💡 '+e.message;o.appendChild(d);}})();<\/script></body></html>`;
  }
  i.srcdoc=s;
}

function checkCodeAnswer(code,keywords,starter){
  const norm=s=>s.toLowerCase().replace(/\s+/g,"");
  const nc=norm(code);
  if(starter&&nc===norm(starter))return false;
  if(/<(h[1-6]|p|div|li|span)\b[^>]*>\s*<\/\1>/i.test(code))return false;
  return keywords.every(k=>nc.includes(norm(k)));
}

function renderLesson(){
  recordLessonOpen(state.currentCourse,state.currentLevel);
  state.currentView="lesson";
  state.lastActive={courseId:state.currentCourse,level:state.currentLevel};
  saveState();
  const c=COURSES[state.currentCourse];
  const l=c.levels[state.currentLevel-1];
  const m=state.progress[state.currentCourse];
  const isFirst=state.currentLevel===1;
  const np=state.currentLevel<c.levels.length&&(m.passed.includes(state.currentLevel)||state.isDev);
  
  app.innerHTML=`${topbarHTML(true)}
    <div class="lesson-hero"><span class="lesson-tag">${c.name} • المستوى ${state.currentLevel} من ${c.levels.length}</span><h1 class="lesson-title-big">${l.title}</h1><div class="lesson-meta">اقرأ الشرح، جرّب الكود، ثم ابدأ الاختبار</div></div>
    <div class="explanation" id="explanation">${l.explanation}</div>
    ${renderPlayground()}
    <div class="start-test-wrap"><button class="btn-primary" id="startTestBtn">ابدأ الاختبار الآن ←</button></div>
    <div class="level-nav"><button class="nav-back" id="prevLevelBtn" ${isFirst?"disabled":""}>← المستوى السابق</button><button class="nav-next-level" id="nextLevelBtn2" ${!np?"disabled":""}>المستوى التالي →</button></div>`;
  
  document.querySelector(".back-btn")?.addEventListener("click",renderCourse);
  bindPlayground();
  highlightBlocks();
  document.getElementById("startTestBtn").addEventListener("click",()=>{document.getElementById("explanation").classList.add("hidden");setTimeout(()=>startTest(false),200);});
  document.getElementById("prevLevelBtn")?.addEventListener("click",()=>{if(state.currentLevel>1){state.currentLevel--;renderLesson();}});
  document.getElementById("nextLevelBtn2")?.addEventListener("click",()=>{if(state.currentLevel<c.levels.length&&(m.passed.includes(state.currentLevel)||state.isDev)){state.currentLevel++;renderLesson();}});
  bindTopbar();
}

function shuffleOptions(q){
  if(q.type!=="mcq")return q;
  const order=shuffle(q.o.map((_,i)=>i));
  return {...q,o:order.map(i=>q.o[i]),a:order.indexOf(q.a)};
}

const PRACTICE_SIZE=15;
function practiceProgress(courseId){
  const total=trackLevels(courseId);
  const done=Math.min(trackPassed(courseId),total);
  return {total,done,unlocked:total>0&&done>=total};
}

function goCourseOrHome(){
  if(state.currentCourse&&COURSES[state.currentCourse])renderCourse();else renderHome();
}

function startTest(isRetry,practice){
  if(practice){
    const pr=practiceProgress(practice);
    if(!pr.unlocked){toast("🔒 التدريب ده بيتفتح لما تخلص كل مستويات "+COURSES[practice].name+" ("+pr.done+" من "+pr.total+")");return;}
  }
  let src;
  if(practice){
    // التدريب العام: أسئلة من كل المسارات والمستويات، بدون تكرار
    src=[...new Set(COURSES[practice].levels.flatMap(l=>[...l.questions,...(l.altQuestions||[])]))];
  }else{
    const c=COURSES[state.currentCourse];
    const l=c.levels[state.currentLevel-1];
    src=isRetry?l.altQuestions:l.questions;
  }
  const size=practice?PRACTICE_SIZE:10;
  const picked=shuffle(src).slice(0,Math.min(size,src.length)).map(shuffleOptions);
  testSession={questions:picked,answers:new Array(picked.length).fill(null),codeChecked:{},current:0,isRetry:!!isRetry,practice:!!practice};
  renderTest();
}

function renderTest(){
  state.currentView="test";
  if(!testSession)return;
  const c=(typeof testSession.practice==="string"?COURSES[testSession.practice]:COURSES[state.currentCourse])||{name:"التدريب"};
  const q=testSession.questions[testSession.current];
  const total=testSession.questions.length;
  const pct=((testSession.current+1)/total)*100;
  const isCode=q.type==="code";
  const isLast=testSession.current===total-1;
  let body="";
  
  if(isCode){
    const curCode=testSession.answers[testSession.current]||q.starter||"";
    const ac=testSession.codeChecked[testSession.current]!==undefined;
    const ic=testSession.codeChecked[testSession.current];
    body=`<div class="question-card fade-in"><div class="question-text"><span class="q-badge q-badge-code">💻 سؤال كود</span>${q.q}</div>${q.hint?`<div class="code-hint"><code>${escapeHTML(q.hint)}</code></div>`:""}<textarea class="code-input" id="codeInput" spellcheck="false" placeholder="اكتب الكود هنا...">${escapeAttr(curCode)}</textarea><button class="btn-primary" id="checkCodeBtn" style="margin-top:12px;">✓ تحقق من الكود</button><div class="code-preview-wrap ${ac?"":"hidden"}" id="codePreviewWrap"><div class="code-preview-label">👁️ النتيجة:</div><iframe class="code-preview" id="codePreview" sandbox="allow-scripts"></iframe><div class="code-result ${ic?"correct":(ac?"wrong":"")}" id="codeResult">${ac?(ic?"✨ الكود صح! يمكنك المتابعة":"💡 الكود غير مطابق. حاول مرة أخرى أو أكمل"):""}</div></div><div class="test-nav"><button class="nav-prev" id="prevBtn" ${testSession.current===0?"disabled":""}>السابق</button><button class="nav-next" id="nextBtn" ${!ac?"disabled":""}>${isLast?"إنهاء الاختبار":"التالي"}</button></div></div>`;
  }else{
    body=`<div class="question-card fade-in"><div class="question-text">${q.q}</div><div class="options">${q.o.map((o,i)=>optionHTML(o,i,testSession.answers[testSession.current])).join("")}</div><div class="test-nav"><button class="nav-prev" id="prevBtn" ${testSession.current===0?"disabled":""}>السابق</button><button class="nav-next" id="nextBtn" ${testSession.answers[testSession.current]===null?"disabled":""}>${isLast?"إنهاء الاختبار":"التالي"}</button></div><div class="keyboard-hint">💡 1-4 للاختيار، Enter للتالي</div></div>`;
  }
  
  app.innerHTML=`${topbarHTML(true)}<div class="test-header"><div class="test-top-row"><div class="test-title">${testSession.practice?`${c.name} • تدريب عام`:`${c.name} • المستوى ${state.currentLevel}`}</div><div class="test-counter">${testSession.current+1} / ${total}</div></div><div class="test-progress"><i style="width:${pct}%"></i></div></div>${body}`;
  
  if(isCode)bindCodeQuestion(q);
  else document.querySelectorAll(".option").forEach(o=>o.addEventListener("click",()=>{testSession.answers[testSession.current]=parseInt(o.dataset.idx,10);renderTest();}));
  
  document.getElementById("prevBtn")?.addEventListener("click",()=>{if(testSession.current>0){testSession.current--;renderTest();}});
  document.getElementById("nextBtn")?.addEventListener("click",()=>{if(testSession.current<testSession.questions.length-1){testSession.current++;renderTest();}else finishTest();});
  document.querySelector(".back-btn")?.addEventListener("click",()=>{askConfirm("الخروج من الاختبار؟ التقدم في الاختبار هيتفقد.", ()=>{const p=testSession&&testSession.practice;testSession=null;p?goCourseOrHome():renderLesson();});});
  bindTopbar();
}

function bindCodeQuestion(q){
  const textarea = document.getElementById("codeInput");
  if(!textarea) return;

  const mode = q.lang === "html" ? "htmlmixed" : (q.lang === "css" ? "css" : "javascript");
  
  const editor = makeEditor(textarea,q.lang==="js"?"js":(q.lang==="css"?"css":"html"));

  const checkBtn = document.getElementById("checkCodeBtn");
  const previewWrap = document.getElementById("codePreviewWrap");
  const preview = document.getElementById("codePreview");
  const result = document.getElementById("codeResult");
  const nextBtn = document.getElementById("nextBtn");

  const alreadyChecked = testSession.codeChecked[testSession.current] !== undefined;
  if (alreadyChecked) {
    updatePreview(preview, testSession.answers[testSession.current] || "", q.lang);
  }

  checkBtn.addEventListener("click", () => {
    const code = editor.getValue();
    if (!code.trim()) { toast("اكتب كود الأول"); return; }
    const isCorrect = checkCodeAnswer(code, q.keywords, q.starter);
    testSession.answers[testSession.current] = code;
    testSession.codeChecked[testSession.current] = isCorrect;
    updatePreview(preview, code, q.lang);
    previewWrap.classList.remove("hidden");
    result.className = "code-result " + (isCorrect ? "correct" : "wrong");
    result.textContent = isCorrect ? "✨ الكود صح! يمكنك المتابعة" : "💡 الكود غير مطابق. حاول مرة أخرى أو أكمل";
    nextBtn.disabled = false;
    previewWrap.scrollIntoView({ behavior: "smooth", block: "nearest" });
  });
}

function optionHTML(t,idx,sel){
  const L=["أ","ب","ج","د"];
  return `<button class="option ${sel===idx?"selected":""}" data-idx="${idx}" role="radio" aria-checked="${sel===idx}"><span class="option-letter">${L[idx]||(idx+1)}</span><span class="option-text">${t}</span></button>`;
}

function finishTest(){
  recordAction();
  let correct=0;
  testSession.questions.forEach((q,i)=>{
    if(q.type==="code"){if(testSession.codeChecked[i]===true)correct++;}
    else{if(testSession.answers[i]===q.a)correct++;}
  });
  const total=testSession.questions.length;
  const pct=Math.round((correct/total)*100);
  const passed=pct>=60;
  const m=state.progress[state.currentCourse];
  if(!testSession.practice){
    m.best=m.best||{};
    const prevBest=m.best[state.currentLevel];
    if(prevBest===undefined||pct>prevBest)m.best[state.currentLevel]=pct;
    saveState();
  }
  if(passed&&!testSession.practice){
    if(!m.passed.includes(state.currentLevel))m.passed.push(state.currentLevel);
    if(state.currentLevel+1>m.unlocked&&state.currentLevel+1<=COURSES[state.currentCourse].levels.length){
      m.unlocked=state.currentLevel+1;
    }
    saveState();
  }
  renderResult(correct,total,pct,passed);
}

function renderResult(correct,total,pct,passed){
  state.currentView="result";
  const practice=!!testSession.practice;
  const pCourse=typeof testSession.practice==="string"?testSession.practice:null;
  const isRetry=testSession.isRetry;
  const rev=testSession.questions.map((q,i)=>{
    if(q.type==="code"){
      const ir=testSession.codeChecked[i]===true;
      const uc=testSession.answers[i]||"لم تُجب";
      const hint=!ir&&q.hint?`<div class="review-ans">💡 مثال: <code>${escapeHTML(q.hint)}</code></div>`:"";
      return `<div class="review-item ${ir?"right":"wrong"}"><div class="review-q">💻 ${q.q}</div><div class="review-ans">كودك: <code>${escapeHTML(uc)}</code> ${ir?"✨":"❌"}</div>${hint}</div>`;
    }
    const ir=testSession.answers[i]===q.a;
    const ch=testSession.answers[i]!==null?q.o[testSession.answers[i]]:"لم تُجب";
    return `<div class="review-item ${ir?"right":"wrong"}"><div class="review-q">${q.q}</div><div class="review-ans">إجابتك: ${ch} ${ir?"✨":`❌ — الصحيح: ${q.o[q.a]}`}</div></div>`;
  }).join("");
  const isFirst=state.currentLevel===1;
  const emoji=practice?(passed?"👏":"💪"):(passed?"🎉":"🌱");
  const status=practice?(passed?"أداء ممتاز!":"كل تدريب بيقربك من الهدف"):(passed?"مبروك، أحسنت! 🎯":"قريب جداً، جرّب تاني 💪");
  const msg=practice
    ?`أجبت صحيحاً على ${correct} من ${total}. التدريب العام ما بيأثرش على تقدمك.`
    :`أجبت صحيحاً على ${correct} من ${total}. ${passed?"فتحت المستوى التالي، استمر!":"تحتاج 60% للنجاح، ومراجعة الشرح هتساعدك كتير."}`;
  const actions=practice
    ?`<button class="btn-primary" id="practiceAgainBtn">🎲 تدريب جديد</button><div class="level-nav"><button class="nav-home" id="backToCourseBtn">📋 القائمة</button></div>`
    :`${!passed?`<button class="btn-primary" id="retryBtn">${isRetry?"إعادة المحاولة":"اختبار بأسئلة بديلة"}</button><button class="btn-secondary" id="reviewLessonBtn">📖 راجع الشرح</button>`:""}${passed?`<button class="btn-primary" id="nextLevelBtn">${isLastLevel()?"العودة للمسار":"المستوى التالي ←"}</button>`:""}<div class="level-nav"><button class="nav-back" id="prevLevelFromResult" ${isFirst?"disabled":""}>← السابق</button><button class="nav-home" id="backToCourseBtn">📋 القائمة</button></div>`;

  app.innerHTML=`${topbarHTML(true)}<div class="result-card ${passed?"result-pass":"result-fail"} fade-in"><div class="result-emoji">${emoji}</div><div class="result-status">${status}</div><div class="result-score">${pct}%</div><div class="result-msg">${msg}</div>${actions}<div class="review-list"><h3 style="margin-bottom:12px;font-size:1rem;">مراجعة:</h3>${rev}</div></div>`;

  document.querySelector(".back-btn")?.addEventListener("click",goCourseOrHome);
  document.getElementById("backToCourseBtn")?.addEventListener("click",()=>{testSession=null;goCourseOrHome();});
  document.getElementById("practiceAgainBtn")?.addEventListener("click",()=>startTest(false,pCourse));
  document.getElementById("retryBtn")?.addEventListener("click",()=>{testSession=null;startTest(true);});
  document.getElementById("reviewLessonBtn")?.addEventListener("click",()=>{testSession=null;renderLesson();});
  document.getElementById("nextLevelBtn")?.addEventListener("click",()=>{testSession=null;if(isLastLevel())renderCourse();else{state.currentLevel++;renderLesson();}});
  document.getElementById("prevLevelFromResult")?.addEventListener("click",()=>{if(state.currentLevel>1){testSession=null;state.currentLevel--;renderLesson();}});
  bindTopbar();
}

function isLastLevel(){return state.currentLevel>=COURSES[state.currentCourse].levels.length;}

function topbarHTML(showBack){
  return `<div class="topbar"><div class="topbar-row"><div class="brand">${showBack?`<button class="icon-btn back-btn" title="رجوع" aria-label="رجوع">→</button>`:`<div class="brand-dot">⌘</div>`}<span>أكاديمية الكود</span></div><div class="topbar-actions"><button class="icon-btn" id="notesBtn" title="ملاحظاتي" aria-label="ملاحظاتي">☰</button><button class="icon-btn" id="themeBtn" title="الوضع" aria-label="تبديل الوضع">${themeIcon()}</button><button class="icon-btn" id="settingsBtn" title="الإعدادات" aria-label="الإعدادات">⚙️</button></div></div></div>`;
}

function bindTopbar(){
  document.getElementById("themeBtn")?.addEventListener("click",toggleTheme);
  document.getElementById("settingsBtn")?.addEventListener("click",openSettings);
  document.getElementById("notesBtn")?.addEventListener("click",openDrawer);
}

document.addEventListener("keydown",e=>{
  if(state.currentView!=="test"||!testSession)return;
  const q=testSession.questions[testSession.current];
  if(!q||q.type==="code")return;
  if(e.key>="1"&&e.key<="4"){const idx=parseInt(e.key,10)-1;if(idx<q.o.length){testSession.answers[testSession.current]=idx;renderTest();}}
  else if(e.key==="Enter"){if(testSession.answers[testSession.current]!==null)document.getElementById("nextBtn")?.click();}
  else if(e.key==="Backspace"){e.preventDefault();if(testSession.current>0){testSession.current--;renderTest();}}
});

(function init(){
  if(typeof COURSES==="undefined"){
    app.innerHTML=`<div style="padding:40px;text-align:center;color:#c96565"><h2>خطأ</h2><p>data.js مفقود</p></div>`;
    return;
  }
  captureFriendLink();
  initTheme();
  const savedName=localStorage.getItem(BASE_KEY+"session");
  const sd=savedName&&loadUserData(savedName);
  if(sd){
    state.currentUser=savedName;state.passwordHash=sd.passwordHash;state.progress=sd.progress;state.lastActive=sd.lastActive;state.isDev=sd.isDev;state.avatar=sd.avatar;state.notes=sd.notes||"";
    renderHome();
  }else{
    renderWelcome();
  }
})();

/* ===== محرر الكود (مشاريع محفوظة على جهاز المستخدم) ===== */
function projectsKey(){return BASE_KEY+"projects_"+state.currentUser;}
function loadProjects(){
  try{const v=JSON.parse(localStorage.getItem(projectsKey())||"[]");return Array.isArray(v)?v:[];}catch(e){return [];}
}
function saveProjects(list){
  try{localStorage.setItem(projectsKey(),JSON.stringify(list));return true;}
  catch(e){toast("💡 ما قدرتش أحفظ المشروع، المساحة ممتلئة");return false;}
}
function buildSrcdoc(p){
  return "<!doctype html><html><head><meta charset=\"UTF-8\"><style>"+p.css+"</style></head><body>"+p.html+"<script>"+p.js.replace(/<\/script/gi,"<\\/script")+"<\/script></body></html>";
}

function renderEditor(){
  state.currentView="editor";
  const list=loadProjects();
  const cards=list.length
    ? list.map(p=>`<button class="pj-card" data-id="${escapeAttr(p.id)}"><strong>${escapeHTML(p.name)}</strong><small>${p.lang?({html:"HTML",css:"CSS",js:"JavaScript"}[p.lang]):"مشروع متعدد اللغات"} • آخر تعديل: ${new Date(p.updated||Date.now()).toLocaleDateString("ar")}</small></button>`).join("")
    : `<p class="section-sub">ما عندكش مشاريع لسه. اعمل مشروع جديد وابدأ.</p>`;
  app.innerHTML=`${topbarHTML(true)}
    <h2 class="section-title" style="margin-top:22px;">💻 محرر الكود</h2>
    <p class="section-sub">مشاريعك بتتحفظ على جهازك، وتقدر ترجعلها في أي وقت.</p>
    <button class="btn-primary" id="pjNew" style="margin-bottom:16px;">+ مشروع جديد</button>
    <div class="pj-list">${cards}</div>`;
  document.querySelector(".back-btn")?.addEventListener("click",renderHome);
  document.getElementById("pjNew").addEventListener("click",()=>{
    openModal(`<div class="modal-title">اختار لغة المشروع</div>
      <p class="section-sub">المشروع هيكون بلغة واحدة، وتقدر تغيّرها بعدين لو عايز.</p>
      <div class="pj-lang-grid">
        <button class="pj-lang" data-lang="html"><span>🌱</span><strong>HTML</strong><small>هيكل الصفحة</small></button>
        <button class="pj-lang" data-lang="css"><span>🌷</span><strong>CSS</strong><small>الشكل والألوان</small></button>
        <button class="pj-lang" data-lang="js"><span>🚀</span><strong>JavaScript</strong><small>التفاعل والحركة</small></button>
      </div>
      <button class="btn-secondary" id="pjLangCancel" style="width:100%;margin-top:12px;">إلغاء</button>`);
    document.getElementById("pjLangCancel").addEventListener("click",closeModal);
    document.querySelectorAll(".pj-lang").forEach(b=>b.addEventListener("click",()=>{
      const lang=b.dataset.lang;
      const starter={html:"<h1>مرحباً</h1>\n<p>ابدأ هنا</p>",css:"h1 {\n  color: #5b7c99;\n}",js:"console.log('مرحباً');"}[lang];
      const all=loadProjects();
      const p={id:String(Date.now()),name:"مشروع "+(all.length+1),lang:lang,html:"",css:"",js:"",updated:Date.now()};
      p[lang]=starter;
      all.unshift(p);
      closeModal();
      if(saveProjects(all))openProject(p.id);
    }));
  });
  document.querySelectorAll(".pj-card").forEach(b=>b.addEventListener("click",()=>openProject(b.dataset.id)));
  bindTopbar();
}

// معاينة مشروع بلغة واحدة: CSS وJS بيتطبقوا على عناصر جاهزة
const PROJECT_BASE='<h1>عنوان تجريبي</h1><p>فقرة تجريبية</p><button id="btn">اضغط</button><p id="out">لم يتغير</p>';
function projectPreviewDoc(lang,code){
  if(lang==="html")return code;
  if(lang==="css")return "<!doctype html><html><head><meta charset='UTF-8'><style>"+code+"</style></head><body>"+PROJECT_BASE+"</body></html>";
  return "<!doctype html><html><head><meta charset='UTF-8'></head><body>"+PROJECT_BASE+"<script>"+code.replace(/<\/script/gi,"<\\/script")+"<\/script></body></html>";
}

function openProject(id){
  const p=loadProjects().find(x=>x.id===id);
  if(!p){toast("💡 المشروع مش موجود");renderEditor();return;}
  state.currentView="editorProject";
  const proj={id:p.id,name:p.name,lang:p.lang||null,html:p.html||"",css:p.css||"",js:p.js||"",updated:p.updated};
  const single=!!proj.lang;
  let tab=single?proj.lang:"html";
  const tabsHTML=single?"":`<div class="pj-tabs">
      <button class="pj-tab active" data-tab="html">HTML</button>
      <button class="pj-tab" data-tab="css">CSS</button>
      <button class="pj-tab" data-tab="js">JavaScript</button>
    </div>`;
  app.innerHTML=`${topbarHTML(true)}
    <div class="pj-head"><input id="pjName" class="login-input" maxlength="40" value="${escapeAttr(proj.name)}"></div>
    ${tabsHTML}
    <textarea id="pjCode" aria-label="كود المشروع"></textarea>
    <div class="pj-actions">
      <button class="btn-primary" id="pjSave">💾 حفظ</button>
      <button class="btn-danger" id="pjDelete">🗑️ حذف</button>
    </div>
    <div class="pj-preview-title">المعاينة</div>
    <iframe id="pjFrame" class="pj-frame" sandbox="allow-scripts" title="معاينة المشروع"></iframe>`;

  const ta=document.getElementById("pjCode");
  ta.value=proj[tab];
  const editor=makeEditor(ta,single?proj.lang:"all");
  const flush=()=>{proj[tab]=editor.getValue();};
  const previewDoc=()=>single?projectPreviewDoc(proj.lang,proj[proj.lang]):buildSrcdoc(proj);
  const preview=()=>{document.getElementById("pjFrame").srcdoc=previewDoc();};
  let timer=null;
  editor.on("change",()=>{flush();clearTimeout(timer);timer=setTimeout(preview,400);});

  const saveCurrent=()=>{
    flush();
    proj.updated=Date.now();
    const all=loadProjects();
    const rec={id:proj.id,name:proj.name||"مشروع",lang:proj.lang,html:proj.html,css:proj.css,js:proj.js,updated:proj.updated};
    const i=all.findIndex(x=>x.id===proj.id);
    if(i>=0)all[i]=rec;else all.unshift(rec);
    return saveProjects(all);
  };

  document.querySelectorAll(".pj-tab").forEach(b=>b.addEventListener("click",()=>{
    flush();
    tab=b.dataset.tab;
    document.querySelectorAll(".pj-tab").forEach(x=>x.classList.toggle("active",x===b));
    editor.setValue(proj[tab]||"");
  }));
  document.getElementById("pjName").addEventListener("input",e=>{proj.name=e.target.value.slice(0,40);});
  document.getElementById("pjSave").addEventListener("click",()=>{if(saveCurrent())toast("✨ تم حفظ المشروع");});
  document.getElementById("pjDelete").addEventListener("click",()=>askConfirm("حذف المشروع نهائياً؟",()=>{
    saveProjects(loadProjects().filter(x=>x.id!==proj.id));
    toast("تم حذف المشروع");
    renderEditor();
  }));
  document.querySelector(".back-btn")?.addEventListener("click",()=>{saveCurrent();renderEditor();});
  preview();
  bindTopbar();
}

/* ===== المنافسة مع الأصحاب (بدون سيرفر: كل واحد بيبعت "شارة" تقدمه) ===== */
function friendsKey(){return BASE_KEY+"friends_"+state.currentUser;}
function loadFriends(){
  try{const v=JSON.parse(localStorage.getItem(friendsKey())||"[]");return Array.isArray(v)?v:[];}catch(e){return [];}
}
function saveFriends(list){try{localStorage.setItem(friendsKey(),JSON.stringify(list));return true;}catch(e){return false;}}

function snapshotMine(){
  const passed=Object.values(state.progress||{}).reduce((s,p)=>s+((p&&p.passed)||[]).length,0);
  const a=loadActivity();
  const actions=Object.values(a).reduce((s,v)=>s+((v&&v.actions)||0),0);
  const minutes=Object.values(a).reduce((s,v)=>s+((v&&v.minutes)||0),0);
  const week=[];
  for(let i=6;i>=0;i--){const d=new Date(); d.setDate(d.getDate()-i); const v=a[todayKey(d)]; week.push(Math.round((v&&v.minutes)||0));}
  const points=passed*10+actions*2+Math.round(minutes/5);
  return {n:state.currentUser,p:points,l:passed,s:streakDays(a),w:week};
}

// الشارة: بيانات بسيطة بس (الاسم والنقاط والمستويات والأيام والوقت). مفيهاش كلمة مرور ولا ملاحظات.
function encodeCode(o){
  const j=JSON.stringify({v:1,n:o.n,p:o.p,l:o.l,s:o.s,w:o.w});
  return "AKD1:"+btoa(String.fromCharCode(...new TextEncoder().encode(j)));
}
function decodeCode(str){
  const s=(str||"").trim().replace(/\s+/g,"");
  if(s.length>4000)return null;
  if(s.indexOf("AKD1:")!==0)return null;
  try{
    const bytes=Uint8Array.from(atob(s.slice(5)),c=>c.charCodeAt(0));
    const o=JSON.parse(new TextDecoder().decode(bytes));
    if(!o||o.v!==1||typeof o.n!=="string"||!o.n.trim())return null;
    const num=x=>(typeof x==="number"&&isFinite(x)&&x>=0)?Math.min(x,1000000):0;
    const w=Array.isArray(o.w)?o.w.slice(0,7).map(num):[];
    while(w.length<7)w.push(0);
    return {n:o.n.trim().slice(0,30),p:num(o.p),l:num(o.l),s:num(o.s),w:w};
  }catch(e){return null;}
}

function friendLink(me){
  return location.href.split("#")[0]+"#add="+encodeURIComponent(encodeCode(me));
}

// يلتقط رابط الإضافة من العنوان ويحفظه مؤقتاً (يشتغل حتى لو المستخدم لسه مش مسجل دخول)
function captureFriendLink(){
  const h=location.hash||"";
  if(h.indexOf("#add=")!==0)return;
  try{localStorage.setItem(BASE_KEY+"pending_friend",decodeURIComponent(h.slice(5)));}catch(e){}
  try{history.replaceState(null,"",location.pathname+location.search);}catch(e){}
}

function addFriendInfo(info){
  if(info.n===state.currentUser){toast("ده حسابك بتاعك 🙂");return false;}
  if(loadFriends().length>=50&&!loadFriends().some(f=>f.n===info.n)){toast("وصلت للحد الأقصى (50 صاحب)");return false;}
  const list=loadFriends().filter(f=>f.n!==info.n);
  list.push(info);
  if(!saveFriends(list)){toast("💡 ما قدرتش أحفظ الصاحب");return false;}
  return true;
}

function processPendingFriend(){
  if(!state.currentUser)return;
  let code=null;
  try{code=localStorage.getItem(BASE_KEY+"pending_friend");}catch(e){}
  if(!code)return;
  try{localStorage.removeItem(BASE_KEY+"pending_friend");}catch(e){}
  const info=decodeCode(code);
  if(!info){toast("💡 رابط الإضافة مش صحيح");return;}
  if(addFriendInfo(info))toast("🎉 تمت إضافة "+info.n+" لأصحابك!");
}

function copyText(text){
  const ta=document.createElement("textarea");
  ta.value=text;
  ta.setAttribute("readonly","");
  ta.style.position="fixed";ta.style.opacity="0";
  document.body.appendChild(ta);
  ta.select();
  let ok=false;
  try{ok=document.execCommand("copy");}catch(e){ok=false;}
  ta.remove();
  toast(ok?"✨ تم نسخ الرابط":"انسخ الرابط يدوياً");
}

function renderCompetition(){
  state.currentView="compete";
  const me=snapshotMine();
  const link=friendLink(me);
  const friends=loadFriends();
  const all=[Object.assign({isMe:true},me)].concat(friends.map(f=>Object.assign({isMe:false},f))).sort((a,b)=>b.p-a.p);
  const max=Math.max(1,...all.map(x=>x.p));
  const rows=all.map((x,i)=>`<div class="cp-row ${x.isMe?"cp-me":""}">
      <span class="cp-rank">${i+1}</span>
      <div class="cp-info"><strong>${escapeHTML(x.n)}${x.isMe?" (أنت)":""}</strong>
        <small>${x.l} مستوى • 🔥 ${x.s} يوم متتالي • ${formatMinutes(x.w.reduce((a,b)=>a+b,0))} هذا الأسبوع</small></div>
      <div class="cp-points">${x.p}</div>
      <div class="cp-bar"><i style="width:${Math.round(x.p/max*100)}%"></i></div>
      ${x.isMe?"":`<button class="cp-del" data-friend="${escapeAttr(x.n)}" aria-label="حذف الصاحب" title="حذف">✕</button>`}
    </div>`).join("");
  app.innerHTML=`${topbarHTML(true)}
    <h2 class="section-title" style="margin-top:22px;">🏆 المنافسة مع الأصحاب</h2>
    <p class="section-sub">ابعت الرابط لصاحبك. لما يفتحه، هيتضاف للقايمة تلقائياً.</p>
    <div class="cp-card">
      <button class="btn-primary" id="cpShare" style="width:100%;">📤 شارك مع صاحبك</button>
      <button class="btn-secondary" id="cpCopy" style="width:100%;margin-top:8px;">📋 نسخ الرابط</button>
    </div>
    <details class="cp-card">
      <summary>عندي كود من صاحبي</summary>
      <textarea id="cpImport" class="login-input cp-code" placeholder="الصق الكود هنا" style="margin-top:10px;"></textarea>
      <button class="btn-primary" id="cpAdd" style="margin-top:8px;width:100%;">إضافة</button>
    </details>
    <h3 class="hm-h3">الترتيب</h3>
    <div class="cp-list">${rows}</div>`;

  document.querySelector(".back-btn")?.addEventListener("click",renderHome);
  document.getElementById("cpShare").addEventListener("click",async()=>{
    if(navigator.share){
      try{await navigator.share({title:"أكاديمية الكود",text:"ضيفني في المنافسة على أكاديمية الكود 🏆",url:link});}
      catch(e){/* المستخدم قفل النافذة */}
    }else{
      copyText(link);
    }
  });
  document.getElementById("cpCopy").addEventListener("click",()=>copyText(link));
  document.getElementById("cpAdd").addEventListener("click",()=>{
    const info=decodeCode(document.getElementById("cpImport").value);
    if(!info){toast("💡 الكود مش صحيح، تأكد إنك نسخته كامل");return;}
    if(addFriendInfo(info)){toast("✨ تمت إضافة "+info.n);renderCompetition();}
  });
  document.querySelectorAll(".cp-del").forEach(b=>b.addEventListener("click",()=>{
    const name=b.dataset.friend;
    askConfirm("حذف "+name+" من قايمة أصحابك؟",()=>{
      saveFriends(loadFriends().filter(f=>f.n!==name));
      renderCompetition();
    });
  }));
  bindTopbar();
}

/* ===== صفحة تقدّمي ونشاطي (من القايمة الجانبية) ===== */
function renderProgressPage(){
  state.currentView="progress";
  app.innerHTML=`${topbarHTML(true)}
    <h2 class="section-title" style="margin-top:22px;">📊 تقدّمي ونشاطي</h2>
    <p class="section-sub">شوف أيامك ونشاطك وشاراتك في كل مسار.</p>
    ${activityCardHTML()}
    ${badgesCardHTML()}`;
  document.querySelector(".back-btn")?.addEventListener("click",renderHome);
  bindTopbar();
}

/* ===== اختيار التدريب العام لكل مسار ===== */
function openPracticePicker(){
  const rows=Object.keys(COURSES).map(k=>{
    const pr=practiceProgress(k);
    const label=pr.unlocked?"🎲 ابدأ":"🔒 "+pr.done+" من "+pr.total;
    return `<button class="pp-row ${pr.unlocked?"":"pp-locked"}" data-course="${escapeAttr(k)}"><strong>${escapeHTML(COURSES[k].name)}</strong><span>${label}</span></button>`;
  }).join("");
  openModal(`<div class="modal-title">التدريب العام</div>
    <p class="section-sub">كل مسار يتفتح تدريبه لما تخلص كل مستوياته.</p>
    <div class="pp-list">${rows}</div>
    <button class="btn-secondary" id="ppClose" style="width:100%;margin-top:12px;">إغلاق</button>`);
  document.getElementById("ppClose").addEventListener("click",closeModal);
  document.querySelectorAll(".pp-row").forEach(b=>b.addEventListener("click",()=>{
    const k=b.dataset.course;
    closeModal();
    startTest(false,k);
  }));
}

/* ===== أمثلة قابلة للتعديل والتجربة داخل الشرح (HTML وCSS) ===== */
const RUN_SAMPLE='<h1>عنوان تجريبي</h1><p>فقرة تجريبية تشرح الفكرة.</p><div class="box">صندوق</div><div class="card">كارت <span class="badge">جديد</span></div><button>زرار</button><ul><li>أول</li><li>تاني</li></ul><nav class="nav"><a>الرئيسية</a><a>عن</a></nav><div class="gallery"><div>1</div><div>2</div><div>3</div></div>';
const JS_LAB_BODY='<h2 id="title">عنوان تجريبي</h2><p id="out">لم يتغير</p><button id="btn">اضغط هنا</button><ul id="list"><li>أول</li><li>تاني</li></ul><pre id="__log" style="background:#f3f1ec;border-radius:8px;padding:8px;min-height:40px;direction:ltr;text-align:left;white-space:pre-wrap;font-size:12px;"></pre>';
const JS_LAB_LOG="(function(){var l=document.getElementById('__log');var o=console.log;console.log=function(){l.textContent+=Array.prototype.slice.call(arguments).join(' ')+'\\n';o.apply(console,arguments);};window.addEventListener('error',function(e){l.textContent+='خطأ: '+e.message+'\\n';});})();";
function runDoc(cid,code){
  if(/<html|<!doctype/i.test(code))return code;
  if(cid==="js")return "<!doctype html><html><head><meta charset='UTF-8'></head><body>"+JS_LAB_BODY+"<script>"+JS_LAB_LOG+"<\/script><script>"+code.replace(/<\/script/gi,"<\\/script")+"<\/script></body></html>";
  if(cid==="css")return "<!doctype html><html><head><meta charset='UTF-8'><style>"+code+"</style></head><body>"+RUN_SAMPLE+"</body></html>";
  return "<!doctype html><html><head><meta charset='UTF-8'></head><body>"+code+"</body></html>";
}
function addRunButtons(){
  const cid=state.currentCourse;
  if(cid!=="html"&&cid!=="css"&&cid!=="js")return;
  document.querySelectorAll(".explanation pre").forEach(pre=>{
    if(pre.dataset.run)return;
    pre.dataset.run="1";
    const original=pre.textContent;
    const box=document.createElement("div");
    box.className="run-box";
    box.innerHTML=`<div class="run-head"><span>✏️ جرّب وعدّل الكود</span><button type="button" class="run-reset">↺ رجوع للأصل</button></div>`;
    const ta=document.createElement("textarea");
    ta.className="run-code";
    ta.spellcheck=false;
    ta.value=original;
    ta.setAttribute("dir","ltr");
    const frame=document.createElement("iframe");
    frame.className="pj-frame run-frame";
    frame.setAttribute("sandbox","allow-scripts");
    frame.title="نتيجة المثال";
    const update=()=>{frame.srcdoc=runDoc(cid,ta.value);};
    ta.addEventListener("input",update);
    box.querySelector(".run-reset").addEventListener("click",()=>{ta.value=original;update();});
    box.appendChild(ta);
    box.appendChild(frame);
    pre.insertAdjacentElement("afterend",box);
    update();
  });
}
