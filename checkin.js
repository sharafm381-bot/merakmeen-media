/* كارت المتابعة: «خلصت قد إيه من اللي عليك النهاردة؟»
   كل ١٠ دقايق استخدام فعلي على صفحات الدروس. مفيش أي إرسال لأي مكان. */
(function () {
  "use strict";
  var GAP = 10 * 60 * 1000;
  var LOGKEY = "mk-checkin-log-v1";
  var STATEKEY = "mk-checkin-state-v1";
  var PKEY = "merakmeen-progress";

  var m = /lesson-([a-z0-9]+)-(\d+)\.html$/i.exec(location.pathname || "");
  if (!m) return;
  var subj = m[1].toLowerCase();
  var idx = parseInt(m[2], 10) - 1;
  if (!(idx >= 0)) return;

  var OPTS = [
    { k: "none", t: "لسه ما بدأتش", done: false },
    { k: "started", t: "بدأت", done: false },
    { k: "lesson", t: "خلصت درس", done: true },
    { k: "more", t: "خلصت أكتر من درس", done: true }
  ];

  function read(k, d) {
    try { var v = JSON.parse(localStorage.getItem(k) || "null"); return v || d; } catch (e) { return d; }
  }
  function write(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  var st = read(STATEKEY, {});
  if (!st.since) { st.since = Date.now(); write(STATEKEY, st); }

  var active = 0;           /* ثواني الاستخدام الفعلي */
  var last = Date.now();
  var shown = false;
  var box = null;

  function visible() { return !document.hidden; }

  function tick() {
    var now = Date.now();
    var dt = now - last;
    last = now;
    if (dt > 0 && dt < 5000 && visible() && !shown) active += dt;
    if (!shown && active >= GAP) show();
  }

  function el(tag, cls, html) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function close() {
    shown = false;
    active = 0;
    last = Date.now();
    if (box && box.parentNode) box.parentNode.removeChild(box);
    box = null;
  }

  function record(kind) {
    var log = read(LOGKEY, []);
    log.push({ t: Date.now(), s: subj, i: idx, a: kind });
    if (log.length > 200) log = log.slice(-200);
    write(LOGKEY, log);
    st.last = Date.now();
    write(STATEKEY, st);
    var pick = null;
    for (var j = 0; j < OPTS.length; j++) if (OPTS[j].k === kind) pick = OPTS[j];
    if (pick && pick.done) {
      var p = read(PKEY, {});
      if (!p.done) p.done = {};
      p.done[subj + ":" + idx] = true;
      if (kind === "more") {
        var nxt = subj + ":" + (idx + 1);
        p.done[nxt] = true;
      }
      p.updated = Date.now();
      write(PKEY, p);
    }
  }

  function show() {
    if (shown || !visible()) return;
    shown = true;
    box = el("div", "mkci");
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-label", "متابعة اليوم");
    var inner = el("div", "mkci-box");
    inner.appendChild(
      el("div", "mkci-top",
        '<span class="mkci-t"><span class="mkci-k"><i></i>متابعة اليوم</span>' +
        '<span class="mkci-q">خلصت قد إيه من اللي عليك النهاردة؟</span></span>' +
        '<button class="mkci-x" type="button" aria-label="إغلاق">×</button>')
    );
    var opts = el("div", "mkci-opts");
    OPTS.forEach(function (o) {
      var b = el("button", "mkci-o", o.t);
      b.type = "button";
      b.setAttribute("data-k", o.k);
      b.addEventListener("click", function () {
        record(o.k);
        var all = opts.querySelectorAll(".mkci-o");
        for (var j = 0; j < all.length; j++) all[j].classList.remove("is-pick");
        b.classList.add("is-pick");
        var th = el("div", "mkci-thanks",
          o.done ? "تمام، سجّلناه في <b>تقدمك على الجهاز</b>. كمّل كده." : "تمام، سجّلناه. لو خلصت درس قولّي.");
        inner.appendChild(th);
        setTimeout(close, 1400);
      });
      opts.appendChild(b);
    });
    inner.appendChild(opts);
    box.appendChild(inner);
    document.body.appendChild(box);
    requestAnimationFrame(function () { box.classList.add("is-on"); });
    inner.querySelector(".mkci-x").addEventListener("click", close);
  }

  document.addEventListener("visibilitychange", function () {
    if (visible()) last = Date.now();
  });
  setInterval(tick, 1000);

  /* للتجربة والتصوير بس: ?checkin=1 */
  if (/[?&]checkin=1/.test(location.search)) setTimeout(show, 900);
})();
