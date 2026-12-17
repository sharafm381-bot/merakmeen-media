/* عدّاد بسيط: كل فتح درس بيتبعت كرقم للعدّاد.
   مفيش أي بيانات شخصية: مفيش كوكيز، مفيش IP بيتخزن عندنا، مفيش معرّف للزائر.
   اللي بيتبعت: مفتاح الدرس (زي acc-5) والتاريخ.
   وكمان عدّادات اليوم: زائر أول مرة (new-YYYY-MM-DD)، زائر راجع (return-YYYY-MM-DD)،
   ومشاهدات (views-YYYY-MM-DD). الفرق بين أول مرة وراجع جاي من علامة صغيرة في المتصفح
   نفسه (localStorage) فيها تاريخين بس: أول زيارة وآخر يوم اتحسب. */
(function () {
  "use strict";
  var NS = "merakmeen-baccalaureate-k7m2";
  var BASE = "https://abacus.jasoncameron.dev/hit/" + NS + "/";
  var VKEY = "mk-visitor-v1";
  var seen = {}, lastView = "";

  function dayKey(d) {
    d = d || new Date();
    return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2);
  }

  function ping(k) {
    try {
      var i = new Image();
      i.referrerPolicy = "no-referrer";
      i.src = BASE + k + "?r=" + Math.random().toString(36).slice(2);
    } catch (e) {}
  }

  function countLesson(id) {
    if (!id || seen[id]) return;
    seen[id] = 1;
    var key = String(id).replace(":", "-");
    ping("l-" + key);                  /* إجمالي الدرس */
    ping("d-" + dayKey() + "-" + key); /* الدرس في اليوم ده */
  }

  /* زائر أول مرة ولا راجع — من علامة محفوظة في المتصفح، من غير كوكيز ومن غير بيانات شخصية */
  function countVisitor() {
    var today = dayKey(), st = null, canStore = false;
    try { st = JSON.parse(localStorage.getItem(VKEY) || "null"); canStore = true; } catch (e) {}
    if (!st || !st.first) {
      st = { first: today, last: today };
      ping("new-" + today);
    } else if (st.last !== today) {
      st.last = today;
      ping("return-" + today);
    }
    if (canStore) { try { localStorage.setItem(VKEY, JSON.stringify(st)); } catch (e) {} }
  }

  /* مشاهدة لكل يوم: مرة عند فتح الصفحة، ومرة كل ما الصفحة تتغير من غير إعادة تحميل */
  function countView() {
    var k = location.pathname + (location.hash || "");
    if (k === lastView) return;
    lastView = k;
    ping("views-" + dayKey());
  }

  document.addEventListener("click", function (e) {
    var t = e.target && e.target.closest ? e.target.closest("[data-lesson]") : null;
    if (t) countLesson(t.getAttribute("data-lesson"));
  }, true);

  window.MKCountLesson = countLesson;

  function boot() { countVisitor(); countView(); window.addEventListener("hashchange", countView); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
