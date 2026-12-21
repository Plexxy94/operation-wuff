(function () {
  var D = window.WUFF;
  var $ = function (s) { return document.querySelector(s); };

  // Name und Countdown
  if (D.name) {
    $("#titel").innerHTML = D.name + " zieht<br>bei uns ein";
    $("#hundename").textContent = D.name;
  }
  if (D.einzug) {
    var cd = $("#countdown"); cd.hidden = false; $("#einzughint").hidden = false;
    var tick = function () {
      var ms = new Date(D.einzug + "T12:00:00") - new Date();
      if (ms < 0) { cd.innerHTML = "<div><b>🎉</b><small>Er ist da!</small></div>"; return; }
      var d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4);
      cd.innerHTML = "<div><b>" + d + "</b><small>Tage</small></div><div><b>" + h + "</b><small>Std</small></div><div><b>" + m + "</b><small>Min</small></div>";
    };
    tick(); setInterval(tick, 30000);
  }

  // Hintergrund-Pfoten
  var bg = $(".paws-bg");
  for (var i = 0; i < 10; i++) {
    var p = document.createElement("span");
    p.textContent = "🐾";
    p.style.left = (Math.random() * 96) + "%";
    p.style.animationDelay = (-Math.random() * 14) + "s";
    p.style.animationDuration = (11 + Math.random() * 9) + "s";
    bg.appendChild(p);
  }

  // Zeitleiste
  var tl = $("#timeline");
  var fill = document.createElement("div"); fill.className = "fill"; tl.appendChild(fill);
  D.stationen.forEach(function (s) {
    var li = document.createElement("li");
    li.className = "st " + s.status;
    li.innerHTML = '<span class="dot">' + (s.status === "done" ? "🐾" : s.status === "now" ? "🦴" : "⭐") + '</span>' +
      '<div class="box"><h3>' + s.titel + '</h3><p>' + s.text + '</p></div>';
    tl.appendChild(li);
  });
  var items = tl.querySelectorAll(".st");
  var lastDone = 0;
  items.forEach(function (el, i) { if (!el.classList.contains("todo")) lastDone = i; });
  function growLine() {
    var r = tl.getBoundingClientRect();
    var target = items[lastDone].offsetTop + 22;
    var seen = Math.min(target, Math.max(0, window.innerHeight * 0.7 - r.top));
    fill.style.height = seen + "px";
  }
  window.addEventListener("scroll", growLine, { passive: true }); growLine();

  // Steckbrief
  $("#facts").innerHTML = D.steckbrief.map(function (f) { return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>"; }).join("");
  var flip = $("#flip");
  flip.addEventListener("click", function () { flip.classList.toggle("on"); });
  flip.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); flip.classList.toggle("on"); } });

  // Galerie
  var wall = $("#wall"), lb = $("#lightbox");
  D.galerie.forEach(function (g, i) {
    var b = document.createElement("button");
    b.className = "pol";
    b.style.setProperty("--r", ((i % 5) - 2) * 1.6 + "deg");
    b.innerHTML = '<img loading="lazy" src="img/' + g[0] + '" alt="' + g[1] + '"><span>' + g[1] + '</span>';
    b.addEventListener("click", function () {
      lb.querySelector("img").src = "img/" + g[0]; lb.querySelector("img").alt = g[1];
      lb.querySelector("p").textContent = g[1]; lb.hidden = false;
    });
    wall.appendChild(b);
  });
  lb.addEventListener("click", function () { lb.hidden = true; });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape") lb.hidden = true; });

  // Aufgaben
  var off = D.aufgaben.filter(function (a) { return !a[1]; }), fer = D.aufgaben.filter(function (a) { return a[1]; });
  $("#offen").innerHTML = off.map(function (a) { return "<li>" + a[0] + "</li>"; }).join("");
  $("#fertig").innerHTML = fer.map(function (a) { return '<li class="ok">' + a[0] + "</li>"; }).join("");
  $("#todotext").textContent = "Schon " + fer.length + " von " + D.aufgaben.length + " Dingen geschafft, und die Vorfreude wächst";

  // Einkaufsliste
  var total = 0, done = 0;
  $("#cards").innerHTML = D.liste.map(function (g) {
    return '<div class="card"><h3>' + g.icon + " " + g.gruppe + "</h3><ul>" +
      g.punkte.map(function (p) { total++; if (p[1]) done++; return '<li class="' + (p[1] ? "ok" : "") + '">' + p[0] + "</li>"; }).join("") +
      "</ul></div>";
  }).join("");
  $("#progtext").textContent = done + " von " + total + " Dingen sind schon besorgt";

  // Einblenden beim Scrollen
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        if (e.target.id === "liste") $("#bar").style.width = Math.round(done / total * 100) + "%";
        io.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(function (el) { io.observe(el); });
})();
