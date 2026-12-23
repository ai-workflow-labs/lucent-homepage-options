/* Footer: switch between the designs (also by link: #footer, #footer-1, #footer-2, #footer-3),
   and link groups that open with a tap on phones. */
(function () {
  var F = document.getElementById("visit");
  if (!F) return;
  function swap(el, on, a, b) {
    a.split(" ").forEach(function (c) { el.classList.toggle(c, on); });
    if (b) b.split(" ").forEach(function (c) { el.classList.toggle(c, !on); });
  }
  F.querySelectorAll("nav button[aria-controls]").forEach(function (b) {
    var panel = document.getElementById(b.getAttribute("aria-controls"));
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      if (panel.classList.contains("fp")) return;
      swap(b.querySelector("svg"), open, "rotate-180");
      swap(panel, open, "visible grid-rows-[1fr]", "invisible grid-rows-[0fr]");
    });
  });

  var bar = document.getElementById("footer"), buttons = bar.querySelectorAll("[data-ft]");
  function choose(n) {
    F.dataset.ft = n;
    buttons.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.ft === n)); });
    F.querySelectorAll(".ft-opt").forEach(function (o) { o.hidden = o.id !== "footer-" + n; });
  }
  function toFooter() {
    scrollTo({ top: bar.getBoundingClientRect().top + scrollY - (innerWidth > 860 ? 62 : 68), behavior: "instant" });
  }
  buttons.forEach(function (b) {
    b.addEventListener("click", function () {
      choose(b.dataset.ft);
      history.replaceState(null, "", "#footer-" + b.dataset.ft);
      toFooter();
    });
  });
  function fromLink() {
    var m = /^#footer(?:-([123]))?$/.exec(location.hash);
    if (!m) return false;
    if (m[1]) choose(m[1]);
    toFooter();
    return true;
  }
  addEventListener("hashchange", fromLink);
  /* The page above still grows while it loads: stay on the footer until it settles or the visitor scrolls. */
  if (fromLink()) {
    var stop = false, end = function () { stop = true; };
    ["wheel", "touchstart", "keydown", "pointerdown"].forEach(function (e) { addEventListener(e, end, { once: true, passive: true }); });
    var t0 = Date.now();
    (function hold() { if (stop || Date.now() - t0 > 4000) return; toFooter(); setTimeout(hold, 150); })();
  }
})();
