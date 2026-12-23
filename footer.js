/* Footer: the link groups open and close with a tap on phones. */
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
      swap(b.querySelector("svg"), open, "rotate-180");
      swap(panel, open, "visible grid-rows-[1fr]", "invisible grid-rows-[0fr]");
    });
  });
})();
