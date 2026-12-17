/* ===== صفحة الحساب — كل حاجة محلية في المتصفح. مفيش أي إرسال لأي مكان ===== */
(function () {
  "use strict";
  var ACC = "mk-accounts-v1", SESS = "mk-session-v1", BK = "mk-progress-before-login";
  var PKEYS = ["merakmeen-progress", "merakmeen-choice", "merakmeen-time", "merakmeen-edits",
               "merakmeen-dict", "merakmeen-name", "merakmeen-lang", "merakmeen-last-visit", "mk-visited"];
  var TRACKS = [
    { k: "med",  n: "طب وعلوم حياة",     s: "فيزياء أو رياضيات كمادة تخصصية", i: "🩺" },
    { k: "eng",  n: "هندسة وعلوم حاسب",  s: "كيمياء أو برمجة كمادة تخصصية",   i: "💻" },
    { k: "biz",  n: "إدارة أعمال",       s: "إدارة أعمال كمادة تخصصية",       i: "📊" },
    { k: "arts", n: "آداب وفنون",        s: "علم نفس كمادة تخصصية",           i: "🎨" }
  ];
  var root = document.getElementById("acc-root");
  if (!root) return;

  var st = { tab: "login", step: 1, msg: "", kind: "", busy: false,
             track: "", form: {}, id: {} };
  /* النسخة اللي خطوتين هي الافتراضية: الخطوة ١ بياناتك، والخطوة ٢ مسارك. مفيش اختيار لغة. */
  var variant = "b";

  /* ---------- تخزين ---------- */
  function accounts() { try { var v = JSON.parse(localStorage.getItem(ACC) || "[]"); return Array.isArray(v) ? v : []; } catch (e) { return []; } }
  function saveAccounts(a) { try { localStorage.setItem(ACC, JSON.stringify(a)); } catch (e) {} }
  function session() { try { return JSON.parse(localStorage.getItem(SESS) || "null"); } catch (e) { return null; } }
  function setSession(id) { try { localStorage.setItem(SESS, JSON.stringify({ id: id, at: Date.now() })); } catch (e) {} }
  function clearSession() { try { localStorage.removeItem(SESS); } catch (e) {} }
  function me() { var s = session(); if (!s) return null; return accounts().filter(function (a) { return a.id === s.id; })[0] || null; }
  function snapshot() { var o = {}; PKEYS.forEach(function (k) { var v = localStorage.getItem(k); if (v !== null) o[k] = v; }); return o; }
  function applyProgress(p) { PKEYS.forEach(function (k) { if (p && Object.prototype.hasOwnProperty.call(p, k)) { try { localStorage.setItem(k, p[k]); } catch (e) {} } }); }
  function commitProgress(acc) {
    if (!acc) return;
    acc.progress = snapshot();
    acc.updated = Date.now();
    var all = accounts();
    for (var i = 0; i < all.length; i++) if (all[i].id === acc.id) { all[i] = acc; break; }
    saveAccounts(all);
  }
  function uid() { return "a" + Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }

  /* ---------- هاش ---------- */
  function simpleHash(s) { var h = 5381, i; for (i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return "s" + (h >>> 0).toString(16); }
  function hash(salt, pass) {
    var s = salt + "::" + pass;
    if (window.crypto && crypto.subtle && crypto.subtle.digest) {
      try {
        return crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)).then(function (buf) {
          var b = new Uint8Array(buf), out = "", i;
          for (i = 0; i < b.length; i++) out += ("0" + b[i].toString(16)).slice(-2);
          return out;
        }).catch(function () { return simpleHash(s); });
      } catch (e) { return Promise.resolve(simpleHash(s)); }
    }
    return Promise.resolve(simpleHash(s));
  }
  function newSalt() { var a = new Uint8Array(8); try { crypto.getRandomValues(a); } catch (e) { for (var i = 0; i < 8; i++) a[i] = Math.floor(Math.random() * 256); } return Array.prototype.map.call(a, function (x) { return ("0" + x.toString(16)).slice(-2); }).join(""); }

  /* ---------- أدوات ---------- */
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]; }); }
  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return "٠١٢٣٤٥٦٧٨٩"[+d]; }); }
  function trackName(k) { for (var i = 0; i < TRACKS.length; i++) if (TRACKS[i].k === k) return TRACKS[i].n; return "—"; }
  function prog() {
    var base = { points: 0, done: {}, streak: { count: 0 } };
    try { var v = JSON.parse(localStorage.getItem("merakmeen-progress") || "null"); if (v && typeof v === "object") { base.points = +v.points || 0; base.done = v.done || {}; base.streak = v.streak || base.streak; } } catch (e) {}
    return base;
  }
  function wordCount(s) { return String(s || "").trim().split(/\s+/).filter(Boolean).length; }
  function validEmail(s) { return /^[^\s@]+@[^\s@]+\.[A-Za-z]{2,}$/.test(String(s || "").trim()); }

  /* ---------- رسائل ---------- */
  function msg(kind, text) { st.kind = kind; st.msg = text; }
  function msgHtml() { if (!st.msg) return ""; return '<p class="acc-msg ' + st.kind + '">' + esc(st.msg) + "</p>"; }

  /* ---------- اختيارات ---------- */
  function trackOpts() {
    if (variant === "b") {
      return '<div class="acc-big two">' + TRACKS.map(function (t) {
        return '<label class="acc-big-card' + (st.track === t.k ? " is-on" : "") + '">' +
          '<input type="radio" name="track" value="' + t.k + '"' + (st.track === t.k ? " checked" : "") + ">" +
          '<span class="acc-big-ico">' + t.i + "</span><b>" + esc(t.n) + "</b><span>" + esc(t.s) + "</span></label>";
      }).join("") + "</div>";
    }
    return '<div class="acc-opts two">' + TRACKS.map(function (t) {
      return '<label class="acc-opt' + (st.track === t.k ? " is-on" : "") + '">' +
        '<input type="radio" name="track" value="' + t.k + '"' + (st.track === t.k ? " checked" : "") + ">" +
        '<span class="acc-dot"></span><span><b>' + esc(t.n) + "</b><span>" + esc(t.s) + "</span></span></label>";
    }).join("") + "</div>";
  }

  /* ---------- شاشات ---------- */
  function renderAuth() {
    var signup = st.tab === "signup";
    var h = "";
    h += '<div class="acc-head"><span class="acc-eyebrow">حسابك على الجهاز</span>' +
         '<h1 class="acc-title">' + (signup ? "اعمل حسابك" : "تسجيل الدخول") + "</h1>" +
         '<p class="acc-lede">الحساب اختياري تمامًا. الموقع شغال بالكامل من غيره — الحساب بس بيحفظ اسمك واختياراتك وتقدمك، وكل حاجة بتتخزن على جهازك انت.</p></div>';
    h += '<div class="acc-tabs" role="tablist">' +
         '<button type="button" class="acc-tab' + (!signup ? " is-on" : "") + '" data-tab="login">تسجيل الدخول</button>' +
         '<button type="button" class="acc-tab' + (signup ? " is-on" : "") + '" data-tab="signup">إنشاء حساب</button></div>';
    h += msgHtml();
    h += signup ? signupB() : loginForm();
    root.innerHTML = h;
  }

  function loginForm() {
    return '<form class="acc-form" data-form="login" novalidate>' +
      '<label class="acc-f"><span class="acc-lbl">الإيميل</span>' +
      '<input class="acc-in" type="email" name="email" dir="ltr" autocomplete="email" placeholder="name@example.com" value="' + esc(st.form.email || "") + '"></label>' +
      '<label class="acc-f"><span class="acc-lbl">كلمة السر</span>' +
      '<input class="acc-in" type="password" name="pass" autocomplete="current-password" placeholder="••••••"></label>' +
      '<button class="acc-btn" type="submit"' + (st.busy ? " disabled" : "") + '>دخول</button>' +
      '<div class="acc-foot"><button type="button" class="acc-linkbtn" data-tab="recover">نسيت كلمة السر؟</button>' +
      '<button type="button" class="acc-linkbtn" data-tab="signup">مفيش حساب؟ اعمل واحد</button></div>' +
      "</form>";
  }

  function sval(k) { var v = (st.id && st.id[k] != null) ? st.id[k] : (st.form ? st.form[k] : ""); return esc(v || ""); }
  function signupFields() {
    return '<label class="acc-f"><span class="acc-lbl">اسمك الثلاثي<small>لازم ٣ أسماء على الأقل — مثال: محمد أحمد شريف</small></span>' +
      '<input class="acc-in" type="text" name="name" autocomplete="name" placeholder="محمد أحمد شريف" value="' + sval("name") + '"></label>' +
      '<label class="acc-f"><span class="acc-lbl">إيميلك</span>' +
      '<input class="acc-in" type="email" name="email" dir="ltr" autocomplete="email" placeholder="name@example.com" value="' + sval("email") + '"></label>' +
      '<label class="acc-f"><span class="acc-lbl">كلمة السر<small>٦ حروف أو أرقام على الأقل</small></span>' +
      '<input class="acc-in" type="password" name="pass" autocomplete="new-password" placeholder="••••••" value="' + sval("pass") + '"></label>' +
      '<div class="acc-row">' +
        '<label class="acc-f"><span class="acc-lbl">كود الاسترجاع<small>٦ أرقام تحفظها</small></span>' +
        '<input class="acc-in" type="tel" name="rec" inputmode="numeric" maxlength="6" dir="ltr" placeholder="123456" value="' + sval("rec") + '"></label>' +
        '<label class="acc-f"><span class="acc-lbl">تأكيد الكود</span>' +
        '<input class="acc-in" type="tel" name="rec2" inputmode="numeric" maxlength="6" dir="ltr" placeholder="123456" value="' + sval("rec2") + '"></label>' +
      "</div>";
  }

  function signupB() {
    if (st.step === 1) {
      return '<form class="acc-form" data-form="step1" novalidate>' +
        '<div class="acc-steps"><span class="acc-step is-on"></span><span class="acc-step"></span><span class="acc-stepn">١ / ٢</span></div>' +
        signupFields() +
        '<button class="acc-btn" type="submit">التالي — مسارك</button>' +
        '<p class="acc-msg note">كود الاسترجاع بيساعدك ترجّع كلمة السر لو نسيتها — على نفس الجهاز بس. مفيش إيميل بيتابعت ومفيش بيانات بتطلع من المتصفح.</p>' +
        "</form>";
    }
    return '<form class="acc-form" data-form="signup" novalidate>' +
      '<div class="acc-steps"><span class="acc-step is-on"></span><span class="acc-step is-on"></span><span class="acc-stepn">٢ / ٢</span></div>' +
      '<p class="acc-msg note">' + esc(st.id.name || "") + ' — <button type="button" class="acc-linkbtn" data-step="1">تغيير بياناتك</button></p>' +
      '<div class="acc-f"><span class="acc-lbl">مسارك إيه؟</span>' + trackOpts() + "</div>" +
      '<button class="acc-btn" type="submit"' + (st.busy ? " disabled" : "") + '>اعمل الحساب</button>' +
      "</form>";
  }

  function renderRecover() {
    root.innerHTML = '<div class="acc-head"><span class="acc-eyebrow">استرجاع</span>' +
      '<h1 class="acc-title">نسيت كلمة السر</h1>' +
      '<p class="acc-lede">اكتب إيميلك وكود الاسترجاع اللي اخترته وقت إنشاء الحساب، وهتختار كلمة سر جديدة. ده بيشتغل على نفس الجهاز اللي عملت عليه الحساب.</p></div>' +
      msgHtml() +
      '<form class="acc-form" data-form="recover" novalidate>' +
      '<label class="acc-f"><span class="acc-lbl">الإيميل</span><input class="acc-in" type="email" name="email" dir="ltr" placeholder="name@example.com"></label>' +
      '<label class="acc-f"><span class="acc-lbl">كود الاسترجاع</span><input class="acc-in" type="tel" name="rec" inputmode="numeric" maxlength="6" dir="ltr" placeholder="123456"></label>' +
      '<label class="acc-f"><span class="acc-lbl">كلمة السر الجديدة</span><input class="acc-in" type="password" name="pass" autocomplete="new-password" placeholder="••••••"></label>' +
      '<button class="acc-btn" type="submit"' + (st.busy ? " disabled" : "") + '>غيّر كلمة السر</button>' +
      '<button type="button" class="acc-btn-ghost" data-tab="login">رجوع لتسجيل الدخول</button>' +
      "</form>";
  }

  function renderProfile() {
    var a = me();
    if (!a) { st.tab = "login"; return renderAuth(); }
    var p = prog(), done = Object.keys(p.done || {}).length;
    root.innerHTML =
      '<div class="acc-head"><span class="acc-eyebrow">حسابك</span><h1 class="acc-title">أهلًا ' + esc(String(a.name).split(/\s+/)[0]) + "</h1></div>" +
      msgHtml() +
      '<div class="acc-card">' +
        '<div class="acc-me"><span class="acc-ava">' + esc(String(a.name).charAt(0)) + "</span>" +
          '<span class="acc-me-b"><b>' + esc(a.name) + "</b><span>" + esc(a.email) + "</span></span></div>" +
        '<div class="acc-rows">' +
          '<div class="acc-rowline"><i>المسار</i><b>' + esc(trackName(a.track)) + "</b></div>" +
          '<div class="acc-rowline"><i>التخزين</i><b>على جهازك بس</b></div>' +
        "</div>" +
        '<div class="acc-tiles">' +
          '<div class="acc-tile"><b>' + (p.points || 0) + "</b><span>نقطة</span></div>" +
          '<div class="acc-tile"><b>' + done + "</b><span>درس خلصته</span></div>" +
          '<div class="acc-tile"><b>' + (p.streak && p.streak.count || 0) + "</b><span>يوم ورا بعض</span></div>" +
        "</div>" +
        '<div class="acc-actions">' +
          '<button type="button" class="acc-btn" data-go-app="1">روح للموقع</button>' +
          '<button type="button" class="acc-btn-ghost" data-tab="password">تغيير كلمة السر</button>' +
          '<button type="button" class="acc-btn-ghost" data-logout="1">تسجيل الخروج</button>' +
        "</div>" +
      "</div>" +
      '<p class="acc-msg note" style="margin-top:14px">التقدم بيتحفظ في الحساب لما تخرج أو تفتح صفحة الحساب. مفيش أي حاجة بتتبعت لأي سيرفر.</p>';
  }

  function renderPassword() {
    root.innerHTML = '<div class="acc-head"><span class="acc-eyebrow">الأمان</span><h1 class="acc-title">تغيير كلمة السر</h1></div>' + msgHtml() +
      '<form class="acc-form" data-form="password" novalidate>' +
      '<label class="acc-f"><span class="acc-lbl">كلمة السر الحالية</span><input class="acc-in" type="password" name="pass0" autocomplete="current-password"></label>' +
      '<label class="acc-f"><span class="acc-lbl">الجديدة</span><input class="acc-in" type="password" name="pass" autocomplete="new-password" placeholder="٦ حروف على الأقل"></label>' +
      '<button class="acc-btn" type="submit"' + (st.busy ? " disabled" : "") + ">احفظ</button>" +
      '<button type="button" class="acc-btn-ghost" data-back="1">رجوع</button></form>';
  }

  function render() {
    var a = me();
    if (st.tab === "recover") return renderRecover();
    if (st.tab === "password") return a ? renderPassword() : renderAuth();
    if (a) return renderProfile();
    renderAuth();
  }

  /* ---------- منطق ---------- */
  function afterLogin(acc) {
    var cur = me();
    if (cur && cur.id !== acc.id) commitProgress(cur);
    try { if (!localStorage.getItem(BK)) localStorage.setItem(BK, JSON.stringify(snapshot())); } catch (e) {}
    applyProgress(acc.progress);
    try { localStorage.setItem("merakmeen-name", acc.name); } catch (e) {}
    try {
      var raw = JSON.parse(localStorage.getItem("merakmeen-choice") || "{}") || {};
      raw.track = acc.track;
      localStorage.setItem("merakmeen-choice", JSON.stringify(raw));
    } catch (e) {}
    setSession(acc.id);
  }

  function submitLogin(f) {
    var email = String(f.email || "").trim().toLowerCase();
    var pass = String(f.pass || "");
    if (!validEmail(email)) return msg("err", "اكتب إيميل صحيح."), render();
    if (!pass) return msg("err", "اكتب كلمة السر."), render();
    var acc = accounts().filter(function (a) { return String(a.email).toLowerCase() === email; })[0];
    if (!acc) return msg("err", "مفيش حساب بالإيميل ده على الجهاز. جرّب تعمل حساب جديد."), render();
    st.busy = true; render();
    hash(acc.salt, pass).then(function (h) {
      st.busy = false;
      if (h !== acc.hash) { msg("err", "كلمة السر غلط. جرّب تاني أو استرجعها بالكود."); return render(); }
      afterLogin(acc);
      msg("ok", "دخلت. بنجهّز حسابك…");
      render();
      setTimeout(function () { location.reload(); }, 400);
    });
  }

  function submitSignup(f) {
    var src = st.id || {};
    var name = String(src.name || "").trim().replace(/\s+/g, " ");
    var email = String(src.email || "").trim().toLowerCase();
    var pass = String(src.pass || ""), rec = String(src.rec || "").trim(), rec2 = String(src.rec2 || "").trim();
    if (wordCount(name) < 3) return msg("err", "الاسم لازم ٣ أسماء على الأقل — مثال: محمد أحمد شريف."), render();
    if (!validEmail(email)) return msg("err", "اكتب إيميل صحيح."), render();
    if (pass.length < 6) return msg("err", "كلمة السر لازم ٦ حروف أو أرقام على الأقل."), render();
    if (!/^\d{6}$/.test(rec)) return msg("err", "كود الاسترجاع لازم ٦ أرقام."), render();
    if (rec !== rec2) return msg("err", "كود الاسترجاع والتأكيد مش زي بعض."), render();
    if (!st.track) return msg("err", "اختار مسارك."), render();
    if (accounts().some(function (a) { return String(a.email).toLowerCase() === email; })) return msg("err", "فيه حساب بالإيميل ده على الجهاز. جرّب تسجيل الدخول."), render();
    st.busy = true; render();
    var salt = newSalt();
    Promise.all([hash(salt, pass), hash(salt + "r", rec)]).then(function (hs) {
      var acc = { id: uid(), name: name, email: email, salt: salt, hash: hs[0], rec: hs[1],
                  track: st.track, created: Date.now(), progress: snapshot() };
      var all = accounts(); all.push(acc); saveAccounts(all);
      st.busy = false;
      afterLogin(acc);
      msg("ok", "تم إنشاء الحساب. كل حاجة اتحفظت على جهازك.");
      st.tab = "login";
      render();
      setTimeout(function () { location.reload(); }, 400);
    });
  }

  function submitRecover(f) {
    var email = String(f.email || "").trim().toLowerCase();
    var rec = String(f.rec || "").trim(), pass = String(f.pass || "");
    if (!validEmail(email)) return msg("err", "اكتب إيميل صحيح."), render();
    if (!/^\d{6}$/.test(rec)) return msg("err", "كود الاسترجاع لازم ٦ أرقام."), render();
    if (pass.length < 6) return msg("err", "كلمة السر الجديدة لازم ٦ حروف على الأقل."), render();
    var all = accounts();
    var acc = all.filter(function (a) { return String(a.email).toLowerCase() === email; })[0];
    if (!acc) return msg("err", "مفيش حساب بالإيميل ده على الجهاز."), render();
    st.busy = true; render();
    hash(acc.salt + "r", rec).then(function (rh) {
      if (rh !== acc.rec) { st.busy = false; msg("err", "كود الاسترجاع غلط."); return render(); }
      return hash(acc.salt, pass).then(function (h) {
        acc.hash = h; acc.updated = Date.now();
        saveAccounts(all);
        st.busy = false; st.tab = "login";
        msg("ok", "كلمة السر اتغيرت. تقدر تدخل بيها دلوقتي.");
        render();
      });
    });
  }

  function submitPassword(f) {
    var a = me(); if (!a) return render();
    var p0 = String(f.pass0 || ""), p1 = String(f.pass || "");
    if (p1.length < 6) return msg("err", "كلمة السر الجديدة لازم ٦ حروف على الأقل."), render();
    st.busy = true; render();
    hash(a.salt, p0).then(function (h0) {
      if (h0 !== a.hash) { st.busy = false; msg("err", "كلمة السر الحالية غلط."); return render(); }
      return hash(a.salt, p1).then(function (h1) {
        var all = accounts();
        for (var i = 0; i < all.length; i++) if (all[i].id === a.id) { all[i].hash = h1; all[i].updated = Date.now(); }
        saveAccounts(all);
        st.busy = false; st.tab = "login"; msg("ok", "كلمة السر اتغيرت."); render();
      });
    });
  }

  /* ---------- أحداث ---------- */
  function formData(form) { var o = {}; Array.prototype.forEach.call(form.elements, function (el) { if (el.name) o[el.name] = el.value; }); return o; }

  root.addEventListener("submit", function (e) {
    var f = e.target;
    if (!f || !f.getAttribute("data-form")) return;
    e.preventDefault();
    var kind = f.getAttribute("data-form");
    var d = formData(f);
    st.form = { name: d.name, email: d.email };
    if (kind === "login") return submitLogin(d);
    if (kind === "signup") return submitSignup(d);
    if (kind === "recover") return submitRecover(d);
    if (kind === "password") return submitPassword(d);
    if (kind === "step1") {
      var nm = String(d.name || "").trim().replace(/\s+/g, " ");
      var em = String(d.email || "").trim().toLowerCase();
      var pw = String(d.pass || ""), rc = String(d.rec || "").trim(), rc2 = String(d.rec2 || "").trim();
      st.id = { name: nm, email: em, pass: pw, rec: rc, rec2: rc2 };
      if (wordCount(nm) < 3) { msg("err", "الاسم لازم ٣ أسماء على الأقل — مثال: محمد أحمد شريف."); return render(); }
      if (!validEmail(em)) { msg("err", "اكتب إيميل صحيح."); return render(); }
      if (pw.length < 6) { msg("err", "كلمة السر لازم ٦ حروف أو أرقام على الأقل."); return render(); }
      if (!/^\d{6}$/.test(rc)) { msg("err", "كود الاسترجاع لازم ٦ أرقام."); return render(); }
      if (rc !== rc2) { msg("err", "كود الاسترجاع والتأكيد مش زي بعض."); return render(); }
      if (accounts().some(function (a) { return String(a.email).toLowerCase() === em; })) { msg("err", "فيه حساب بالإيميل ده على الجهاز. جرّب تسجيل الدخول."); return render(); }
      st.step = 2; st.msg = ""; return render();
    }
  });

  root.addEventListener("click", function (e) {
    var t = e.target.closest ? e.target.closest("[data-tab],[data-step],[data-logout],[data-back],[data-go-app]") : null;
    if (!t) return;
    if (t.hasAttribute("data-tab")) {
      var tb = t.getAttribute("data-tab");
      st.tab = tb; st.step = 1; st.msg = ""; st.kind = "";
      return render();
    }
    if (t.hasAttribute("data-step")) { st.step = +t.getAttribute("data-step"); st.msg = ""; return render(); }
    if (t.hasAttribute("data-back")) { st.tab = "login"; st.msg = ""; return render(); }
    if (t.hasAttribute("data-go-app")) { location.href = "./"; return; }
    if (t.hasAttribute("data-logout")) {
      var a = me();
      commitProgress(a);
      clearSession();
      msg("ok", "خرجت من الحساب. تقدمك على الجهاز زي ما هو.");
      st.tab = "login";
      render();
    }
  });

  root.addEventListener("change", function (e) {
    var el = e.target;
    if (!el || !el.name) return;
    if (el.name === "track") st.track = el.value;
    // refresh selected states without losing typed values
    var f = el.form;
    var keep = f ? formData(f) : {};
    st.form = { name: keep.name, email: keep.email };
    if (f && f.getAttribute("data-form") === "step1") return;
    render();
  });

  /* حفظ التقدم في الحساب قبل ما الصفحة تقفل */
  window.addEventListener("pagehide", function () { var a = me(); if (a) commitProgress(a); });

  render();
})();
