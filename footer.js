/* Footer: link groups on phones, copy address, today's hours, back to top,
   and the logo lines that draw themselves once when the footer comes into view. */
(function () {
  var F = document.getElementById("visit");
  if (!F) return;
  var calm =
    matchMedia("(prefers-reduced-motion: reduce)").matches && !/[?&]motion=1/.test(location.search);

  function swap(el, on, a, b) {
    a.split(" ").forEach(function (c) { el.classList.toggle(c, on); });
    if (b) b.split(" ").forEach(function (c) { el.classList.toggle(c, !on); });
  }

  /* link groups */
  F.querySelectorAll("nav button[aria-controls]").forEach(function (b) {
    var panel = document.getElementById(b.getAttribute("aria-controls"));
    b.addEventListener("click", function () {
      var open = b.getAttribute("aria-expanded") !== "true";
      b.setAttribute("aria-expanded", String(open));
      swap(b.querySelector("svg"), open, "rotate-180");
      swap(panel, open, "visible grid-rows-[1fr]", "invisible grid-rows-[0fr]");
    });
  });

  /* copy address */
  var copyIcon = F.querySelector(".i-copy");
  if (copyIcon) {
    var cb = copyIcon.closest("button"), check = cb.querySelector(".i-check"), say = cb.querySelector("span"), timer;
    var show = function (on) {
      swap(copyIcon, on, "scale-50 opacity-0");
      swap(check, !on, "scale-50 opacity-0");
      say.textContent = on ? "Address copied" : "Copy address";
    };
    cb.addEventListener("click", function () {
      if (!navigator.clipboard) return;
      navigator.clipboard.writeText("647 W Broadway, Glendale, CA 91204").then(function () {
        show(true);
        clearTimeout(timer);
        timer = setTimeout(function () { show(false); }, 2000);
      }, function () {});
    });
  }

  /* a dot marks today's hours, by the clock in Glendale */
  var day = new Intl.DateTimeFormat("en-US", { weekday: "short", timeZone: "America/Los_Angeles" }).format(new Date());
  var row = F.querySelectorAll("dl > div")[day === "Sat" ? 1 : day === "Sun" ? 2 : 0];
  if (row) {
    var dt = row.querySelector("dt"), dot = document.createElement("span"), sr = document.createElement("span");
    dot.setAttribute("aria-hidden", "true");
    dot.className = "h-1.5 w-1.5 rounded-full bg-orange";
    row.insertBefore(dot, dt);
    swap(dt, true, "text-white", "text-white/65");
    sr.className = "sr-only";
    sr.textContent = " (today)";
    dt.appendChild(sr);
  }

  /* back to top */
  var up = F.querySelector('button[aria-label="Back to top"]');
  if (up) up.addEventListener("click", function () { scrollTo({ top: 0, behavior: calm ? "auto" : "smooth" }); });

  /* logo lines */
  var lines = F.querySelector(".footer-lines");
  if (lines && !calm && "IntersectionObserver" in window && lines.getBoundingClientRect().top > innerHeight) {
    lines.dataset.draw = "wait";
    var io = new IntersectionObserver(function (es) {
      if (!es[0].isIntersecting) return;
      lines.dataset.draw = "run";
      io.disconnect();
    }, { threshold: 0.35 });
    io.observe(lines);
  }
})();
