// ===== Settings: edit these =====
var PHONE = "256756102711"; // WhatsApp number: country code first, no + or spaces
var MENU = [
  { group: "Lusaniya", items: [
    ["Lusaniya for 1 person", 35000, "Lusaniya for 1 person = 35,000.jpeg"],
    ["Lusaniya for 2 people", 50000, "Lusaniya for 2 people = 50,000.jpeg"],
    ["Lusaniya for 3 people", 70000, "Lusaniya for 3 people = 70,000.jpeg"],
    ["Lusaniya for 4 people", 80000, "Lusaniya for 4 people, pilao, full chicken + chips , no salads =80,000.jpeg"],
    ["Lusaniya for 5 people", 90000, "Lusaniya for 5 people = 90,000.jpeg"],
    ["Lusaniya for 7 people", 120000, "Lusaniya for 7 people -120,000.jpeg"],
    ["Lusaniya for 10 people", 200000, "Lusaniya for 10 people = 200,000.jpeg"] ] },
  { group: "Chicken", items: [
    ["Full chicken plain", 30000, "Full chicken plain.jpeg"],
    ["Roasted full chicken", 40000, "Roasted chicken.jpeg"],
    ["Half chicken plain", 15000, "Half chicken plain = 15,000.jpeg"],
    ["Half chicken + chips", 20000, "Half chicken + chips =20,000.jpeg"],
    ["Full chicken + chips", 35000, "Full chicken + chips.jpeg"],
    ["Half chicken pilao", 25000, "Half chicken pilao.jpeg"],
    ["Chicken Lusaniya Grilled and deep fried chicken, 2 full chickens", 120000, "Chicken grilled and deep fried.jpeg"],
        ["Full chicken pilao", 40000, "Full chicken pilao = 40,000.jpeg"] ] },
  { group: "Extras", items: [
    ["Chips plain", 5000, "Chips plain = 5,000.jpeg"],
    ["Toppings (Kachumbali)", 5000, "Toppings (Kachumbali) = 5,000.jpeg"] ] }
];


// Gallery photos: put image files in the "images" folder and list them here
var GALLERY = [
    { video: "videos/kitchen.mp4", poster: "images/plate-1.jpg", alt: "Our chicken on the grill" },
  { src: "WhatsApp Image 2026-12-02 at 2.56.15 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-12-02 at 3.06.24 PM.jpeg", alt: "Grilled chicken " },
  { src: "WhatsApp Image 2026-12-02 at 3.14.17 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-12-02 at 4.07.02 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-11-28 at 2.55.09 AM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-12-02 at 3.49.48 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-11-28 at 2.55.08 AM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-12-02 at 3.52.46 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-12-02 at 3.53.43 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "WhatsApp Image 2026-12-02 at 2.57.29 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" },

  { src: "WhatsApp Image 2026-12-02 at 3.49.07 PM.jpeg", alt: "Grilled chicken with chips, kachumbali and ketchup" }
];

// Background slideshow: list the photos to rotate (file names exactly as they are in your folders)
var SLIDES = [
  "images/plate-1.jpg",
  "images/plate-2.jpg",
  "Full chicken + chips = 35,000.jpeg",
  "Lusaniya for 4 people, pilao, full chicken + chips , no salads =80,000.jpeg",
  "Lusaniya for 10 people = 200,000.jpeg"
];
var SLIDE_SECONDS = 5; // time each photo stays on screen
// ================================

var PH_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="9" cy="10" r="1.8"/><path d="M4 18l5-5 4 4 3-3 4 4"/></svg>';

// Photo box for a menu item: shows the photo if the file exists, otherwise a placeholder
function makeThumb(it) {
  var t = document.createElement("div"); t.className = "thumb ph"; t.innerHTML = PH_SVG;
  if (it[2]) {
    var pic = new Image(); pic.alt = it[0];
    pic.onload = function () { t.className = "thumb"; t.innerHTML = ""; t.appendChild(pic); };
    pic.src = it[2];
  }
  return t;
}

function money(n) { return "UGX " + n.toLocaleString("en-US"); }

(function () {
   // Menu page: tabs, one menu section at a time
  var list = document.getElementById("menuList"), tabs = document.getElementById("menuTabs");
  if (list) {
    var slug = function (g) { return g.group.toLowerCase(); };
    var showGroup = function (g) {
      list.innerHTML = "";
      g.items.forEach(function (it) {
        var d = document.createElement("div"); d.className = "item";
        var t = makeThumb(it);
        var n = document.createElement("div"); n.className = "name"; n.textContent = it[0];
        var dots = document.createElement("span"); dots.className = "dots";
        var p = document.createElement("span"); p.className = "price"; p.textContent = money(it[1]);
        var a = document.createElement("a"); a.className = "add wa"; a.href = "#"; a.textContent = "Order";
        a.dataset.msg = "Hello, I would like to order: " + it[0];
        a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(a.dataset.msg);
        a.target = "_blank"; a.rel = "noopener";
        d.append(t, n, dots, p, a); list.appendChild(d);
      });
      if (tabs) Array.prototype.forEach.call(tabs.children, function (b) {
        b.setAttribute("aria-selected", b.dataset.slug === slug(g) ? "true" : "false");
      });
    };
    if (tabs) MENU.forEach(function (g) {
      var b = document.createElement("button"); b.type = "button"; b.className = "tab";
      b.textContent = g.group; b.dataset.slug = slug(g); b.setAttribute("role", "tab");
      b.onclick = function () { showGroup(g); history.replaceState(null, "", "#" + slug(g)); };
      tabs.appendChild(b);
    });
    var start = MENU.filter(function (g) { return "#" + slug(g) === location.hash; })[0] || MENU[0];
    showGroup(start);
  }

  // Every WhatsApp button on every page
  document.querySelectorAll("a.wa").forEach(function (a) {
    a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(a.dataset.msg || "Hello Hajji Kamadi Grilled Chicken!");
    a.target = "_blank"; a.rel = "noopener";
  });

  // Order page: form built from MENU
  var form = document.getElementById("orderForm");
  if (!form) return;
  var box = document.getElementById("orderItems"), totalEl = document.getElementById("orderTotal"),
      msg = document.getElementById("orderMsg"), rows = [];
  function btn(t, label) { var b = document.createElement("button"); b.type = "button"; b.textContent = t; b.setAttribute("aria-label", label); return b; }
 
    

  var panels = [], tabBtns = [];
  var tabBar = document.createElement("div"); tabBar.className = "tabs";
  tabBar.setAttribute("role", "tablist"); tabBar.setAttribute("aria-label", "Menu sections");
  box.parentNode.insertBefore(tabBar, box);

  function refresh() {
    var t = 0;
    rows.forEach(function (r) { r.out.textContent = r.qty; t += r.qty * r.price; });
    totalEl.textContent = money(t);
    MENU.forEach(function (g, i) {
      var c = 0; rows.forEach(function (r) { if (r.group === i) c += r.qty; });
      tabBtns[i].textContent = g.group + (c ? " (" + c + ")" : "");
    });
  }
  function showPanel(i) {
    panels.forEach(function (p, j) {
      p.hidden = j !== i;
      tabBtns[j].setAttribute("aria-selected", j === i ? "true" : "false");
    });
  }

  MENU.forEach(function (g, gi) {
    var panel = document.createElement("div"); panel.hidden = true; box.appendChild(panel); panels.push(panel);
    var tb = document.createElement("button"); tb.type = "button"; tb.className = "tab";
    tb.textContent = g.group; tb.setAttribute("role", "tab");
    tb.onclick = function () { showPanel(gi); };
    tabBar.appendChild(tb); tabBtns.push(tb);

    g.items.forEach(function (it) {
      var r = { name: it[0], price: it[1], qty: 0, group: gi };
      var row = document.createElement("div"); row.className = "orow";
      var lab = document.createElement("div"); lab.className = "olabel"; lab.textContent = r.name;
      var p = document.createElement("span"); p.textContent = money(r.price); lab.appendChild(p);
      var st = document.createElement("div"); st.className = "stepper";
      var minus = btn("\u2212", "Remove one " + r.name), plus = btn("+", "Add one " + r.name);
      r.out = document.createElement("output"); r.out.textContent = "0";
      minus.onclick = function () { if (r.qty > 0) { r.qty--; refresh(); } };
      plus.onclick = function () { if (r.qty < 20) { r.qty++; refresh(); } };
      st.append(minus, r.out, plus); row.append(makeThumb(it), lab, st); panel.appendChild(row); rows.push(r);
    });
  });
  showPanel(0);
  refresh();

  
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var chosen = rows.filter(function (r) { return r.qty > 0; });
    var name = document.getElementById("fName").value.trim(), phone = document.getElementById("fPhone").value.trim(),
        addr = document.getElementById("fAddr").value.trim();
    if (!chosen.length) { msg.textContent = "Please add at least one item."; return; }
    if (!name || !phone || !addr) { msg.textContent = "Please fill in your name, phone number and delivery address."; return; }
    var total = 0, lines = chosen.map(function (r) { total += r.qty * r.price; return "- " + r.qty + " x " + r.name + " (" + money(r.qty * r.price) + ")"; });
    var text = "Hello Hajji Kamadi Grilled Chicken, I would like to order:\n" + lines.join("\n") + "\nItems total: " + money(total) +
      "\nName: " + name + "\nPhone: " + phone + "\nDeliver to: " + addr + "\nPayment: " + document.getElementById("fPay").value;
    var note = document.getElementById("fNote").value.trim(); if (note) text += "\nNotes: " + note;
    var a = document.createElement("a"); a.href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(text);
    a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove();
    msg.textContent = "Almost done! Tap Send in WhatsApp to place your order.";
  });
})();

// Gallery link in the main menu on every page, plus the gallery page itself
(function () {
  var nav = document.querySelector(".top nav");
  if (nav && !nav.querySelector('a[href="gallery.html"]')) {
    var g = document.createElement("a"); g.href = "gallery.html"; g.textContent = "Gallery";
    if (/gallery\.html$/.test(location.pathname)) g.setAttribute("aria-current", "page");
    var m = nav.querySelector('a[href="menu.html"]');
    nav.insertBefore(g, m ? m.nextSibling : null);
  }
  var grid = document.getElementById("galleryGrid");
  if (!grid) return;
  var idx = 0;
  var lb = document.createElement("div");
  lb.className = "lb"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-modal", "true"); lb.setAttribute("aria-label", "Photo viewer");
  lb.innerHTML = '<button type="button" class="lb-close" aria-label="Close">&times;</button>' +
    '<button type="button" class="lb-prev" aria-label="Previous photo">&#8249;</button><img alt="">' +
    '<button type="button" class="lb-next" aria-label="Next photo">&#8250;</button>';
  document.body.appendChild(lb);
    var big = lb.querySelector("img");
  var vid = document.createElement("video");
  vid.controls = true; vid.playsInline = true; vid.hidden = true;
  lb.insertBefore(vid, big.nextSibling);
  function show(i) {
    idx = (i + GALLERY.length) % GALLERY.length;
    var it = GALLERY[idx];
    vid.pause();
    if (it.video) {
      big.hidden = true; vid.hidden = false;
      vid.poster = it.poster || ""; vid.src = it.video;
      var pr = vid.play(); if (pr && pr.catch) pr.catch(function () {});
    } else {
      vid.hidden = true; vid.removeAttribute("src"); vid.load();
      big.hidden = false; big.src = it.src; big.alt = it.alt || "";
    }
    lb.classList.add("open");
  }
  function hide() { lb.classList.remove("open"); vid.pause(); }
  GALLERY.forEach(function (it, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "gitem";
    var th;
    if (it.video) {
      b.classList.add("is-video");
      b.setAttribute("aria-label", "Play video: " + (it.alt || ""));
      if (it.poster) {
        th = document.createElement("img"); th.src = it.poster; th.alt = ""; th.loading = "lazy";
      } else {
        th = document.createElement("video"); th.src = it.video + "#t=0.5";
        th.muted = true; th.preload = "metadata"; th.playsInline = true;
      }
      b.appendChild(th);
      var pl = document.createElement("span"); pl.className = "play"; pl.setAttribute("aria-hidden", "true"); pl.innerHTML = "&#9654;";
      b.appendChild(pl);
    } else {
      th = document.createElement("img"); th.src = it.src; th.alt = it.alt || ""; th.loading = "lazy";
      b.appendChild(th);
    }
    b.onclick = function () { show(i); };
    grid.appendChild(b);
  });
  lb.querySelector(".lb-close").onclick = hide;
  lb.querySelector(".lb-prev").onclick = function () { show(idx - 1); };
  lb.querySelector(".lb-next").onclick = function () { show(idx + 1); };
  lb.addEventListener("click", function (e) { if (e.target === lb) hide(); });
  document.addEventListener("keydown", function (e) {
    if (!lb.classList.contains("open")) return;
    if (e.key === "Escape") hide();
    if (e.key === "ArrowLeft") show(idx - 1);
    if (e.key === "ArrowRight") show(idx + 1);
  });
})();

// Phone menu button (the main menu folds away on small screens)
(function () {
  var top = document.querySelector(".top"), nav = top && top.querySelector("nav");
  if (!nav) return;
  var b = document.createElement("button");
  b.type = "button"; b.className = "nav-toggle"; b.setAttribute("aria-label", "Menu"); b.setAttribute("aria-expanded", "false");
  b.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M3 6h18M3 12h18M3 18h18"/></svg>';
  top.insertBefore(b, nav);
  b.addEventListener("click", function () {
    var open = top.classList.toggle("open");
    b.setAttribute("aria-expanded", open ? "true" : "false");
  });
})();


// Background slideshow (replaces the old GIF)
(function () {
  var home = document.body.classList.contains("home");
  var hosts = document.querySelectorAll(home ? ".page-bg" : ".hero .bg");
  if (home && !hosts.length) {
    var pb = document.createElement("div"); pb.className = "page-bg"; pb.setAttribute("aria-hidden", "true");
    document.body.insertBefore(pb, document.body.firstChild); hosts = [pb];
  }
  var still = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  Array.prototype.forEach.call(hosts, function (host) {
    var imgs = [], cur = -1;
    function next() {
      if (cur >= 0) imgs[cur].classList.remove("on");
      cur = (cur + 1) % imgs.length;
      imgs[cur].classList.add("on");
    }
    SLIDES.forEach(function (src) {
      var im = new Image(); im.className = "slide"; im.alt = ""; im.setAttribute("aria-hidden", "true");
      im.onload = function () { host.appendChild(im); imgs.push(im); if (imgs.length === 1) next(); };
      im.src = src;
    });
    if (!still) setInterval(function () { if (imgs.length > 1) next(); }, SLIDE_SECONDS * 1000);
  });
})();


// Social buttons: show logos instead of names
(function () {
  var links = document.querySelectorAll(".social a");
  if (!links.length) return;
  var css = document.createElement("link");
  css.rel = "stylesheet";
  css.href = "https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css";
  document.head.appendChild(css);
  var ICONS = {
    whatsapp: "fa-whatsapp", tiktok: "fa-tiktok", facebook: "fa-facebook-f",
    youtube: "fa-youtube", x: "fa-x-twitter", instagram: "fa-instagram", snapchat: "fa-snapchat"
  };
  Array.prototype.forEach.call(links, function (a) {
    var name = a.textContent.trim(), key = name.toLowerCase();
    if (!ICONS[key]) return;
    a.classList.add("icon"); a.dataset.brand = key;
    a.setAttribute("aria-label", name); a.title = name;
    a.innerHTML = '<i class="fa-brands ' + ICONS[key] + '" aria-hidden="true"></i>';
  });
})();