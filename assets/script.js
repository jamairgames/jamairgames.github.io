// Menu mobile (overlay abu-abu seperti navbar referensi my-portfolio)
// + animasi masuk saat terlihat (versi vanilla AnimatedContent/GSAP referensi).
(function () {
  var openBtn = document.getElementById("menu-open");
  var closeBtn = document.getElementById("menu-close");
  var menu = document.getElementById("mobile-menu");

  if (openBtn && menu) {
    openBtn.addEventListener("click", function () {
      menu.classList.add("open");
    });
  }
  if (closeBtn && menu) {
    closeBtn.addEventListener("click", function () {
      menu.classList.remove("open");
    });
  }
  if (menu) {
    var links = menu.querySelectorAll("a");
    for (var i = 0; i < links.length; i++) {
      links[i].addEventListener("click", function () {
        menu.classList.remove("open");
      });
    }
  }

  var revealEls = document.querySelectorAll("[data-reveal]");
  if (!revealEls.length) return;

  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduceMotion || !("IntersectionObserver" in window)) {
    for (var j = 0; j < revealEls.length; j++) {
      revealEls[j].classList.add("in");
    }
    return;
  }

  var observer = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  for (var k = 0; k < revealEls.length; k++) {
    observer.observe(revealEls[k]);
  }

  // Fallback: IO tidak selalu mengirim callback awal di semua browser/preview.
  var checkVisible = function () {
    for (var k = 0; k < revealEls.length; k++) {
      var el = revealEls[k];
      if (el.classList.contains("in")) continue;
      var r = el.getBoundingClientRect();
      if (r.top < window.innerHeight && r.bottom > 0) {
        el.classList.add("in");
        observer.unobserve(el);
      }
    }
  };
  checkVisible();
  window.addEventListener("scroll", checkVisible, { passive: true });
  window.addEventListener("resize", checkVisible);
  window.addEventListener("load", checkVisible);
  setTimeout(checkVisible, 1500);
})();
