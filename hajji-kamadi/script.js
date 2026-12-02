// ===== Settings: edit these =====
var PHONE = "256756102711"; // WhatsApp number: country code first, no + or spaces
var MENU = [
  { group: "Lusaniya", items: [
    ["Lusaniya for 1 person", 35000, "images/menu/lusaniya-1.jpg"],
    ["Lusaniya for 2 people", 50000, "images/menu/lusaniya-2.jpg"],
    ["Lusaniya for 3 people", 70000, "images/menu/lusaniya-3.jpg"],
    ["Lusaniya for 4 people", 80000, "images/menu/lusaniya-4.jpg"],
    ["Lusaniya for 5 people", 90000, "images/menu/lusaniya-5.jpg"],
    ["Lusaniya for 7 people", 120000, "images/menu/lusaniya-7.jpg"],
    ["Lusaniya for 10 people", 200000, "images/menu/lusaniya-10.jpg"] ] },
  { group: "Chicken", items: [
    ["Full chicken plain", 30000, "images/menu/full-chicken-plain.jpg"],
    ["Half chicken plain", 15000, "images/menu/half-chicken-plain.jpg"],
    ["Half chicken + chips", 20000, "images/menu/half-chicken-chips.jpg"],
    ["Full chicken + chips", 35000, "images/menu/full-chicken-chips.jpg"],
    ["Half chicken pilao", 25000, "images/menu/half-chicken-pilao.jpg"],
    ["Full chicken pilao", 40000, "images/menu/full-chicken-pilao.jpg"],
    ["Chips plain", 5000, "images/menu/chips-plain.jpg"],
    ["Toppings (Kachumbali)", 5000, "images/menu/toppings-kachumbali.jpg"] ] }
];

// Gallery photos: put image files in the "images" folder and list them here
var GALLERY = [
  { src: "images/plate-1.jpg", alt: "Grilled chicken with chips, kachumbali and ketchup" },
  { src: "images/plate-2.jpg", alt: "Grilled chicken with chips and fresh salad" }
];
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
  // Menu page: build the price list from MENU
  var list = document.getElementById("menuList");
  if (list) {
    MENU.forEach(function (g) {
      var h = document.createElement("h3"); h.textContent = g.group; list.appendChild(h);
      g.items.forEach(function (it) {
        var d = document.createElement("div"); d.className = "item";
        var t = makeThumb(it);
        var n = document.createElement("div"); n.className = "name"; n.textContent = it[0];
        var dots = document.createElement("span"); dots.className = "dots";
        var p = document.createElement("span"); p.className = "price"; p.textContent = money(it[1]);
        var a = document.createElement("a"); a.className = "add wa"; a.href = "#"; a.textContent = "Order";
        a.dataset.msg = "Hello, I would like to order: " + it[0];
        d.append(t, n, dots, p, a); list.appendChild(d);
      });
    });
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
  function refresh() { var t = 0; rows.forEach(function (r) { r.out.textContent = r.qty; t += r.qty * r.price; }); totalEl.textContent = money(t); }
  MENU.forEach(function (g) {
    g.items.forEach(function (it) {
      var r = { name: it[0], price: it[1], qty: 0 };
      var row = document.createElement("div"); row.className = "orow";
      var lab = document.createElement("div"); lab.className = "olabel"; lab.textContent = r.name;
      var p = document.createElement("span"); p.textContent = money(r.price); lab.appendChild(p);
      var st = document.createElement("div"); st.className = "stepper";
      var minus = btn("\u2212", "Remove one " + r.name), plus = btn("+", "Add one " + r.name);
      r.out = document.createElement("output"); r.out.textContent = "0";
      minus.onclick = function () { if (r.qty > 0) { r.qty--; refresh(); } };
      plus.onclick = function () { if (r.qty < 20) { r.qty++; refresh(); } };
      st.append(minus, r.out, plus); row.append(makeThumb(it), lab, st); box.appendChild(row); rows.push(r);
    });
  });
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
  function show(i) { idx = (i + GALLERY.length) % GALLERY.length; big.src = GALLERY[idx].src; big.alt = GALLERY[idx].alt || ""; lb.classList.add("open"); }
  function hide() { lb.classList.remove("open"); }
  GALLERY.forEach(function (it, i) {
    var b = document.createElement("button"); b.type = "button"; b.className = "gitem";
    var im = document.createElement("img"); im.src = it.src; im.alt = it.alt || ""; im.loading = "lazy";
    b.appendChild(im); b.onclick = function () { show(i); }; grid.appendChild(b);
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