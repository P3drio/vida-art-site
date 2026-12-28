// Store: sort, color and size choice, a cart drawer, and checkout that links out to WhatsApp.
// No form and no payment field: the order is sent as a WhatsApp message and VIDA confirms it.
// Colors and sizes are placeholders until VIDA confirms its stock (BORRADOR, 2026-12-28).
(() => {
  // Pages can be swapped without a reload (preview router): drop the previous drawer first.
  document.querySelectorAll(".store-drawer, .store-scrim, .store-live").forEach((n) => n.remove());
  document.documentElement.classList.remove("store-open");
  const grid = document.getElementById("store-products");
  const sort = document.getElementById("store-sort");
  if (!grid) return;
  const es = document.documentElement.lang === "es";
  const T = es
    ? { color: "Color", size: "Talla", add: "Agregar al carrito", choose: "Elige una talla", added: "Agregado al carrito",
        cart: "Carrito", close: "Cerrar carrito", empty: "Tu carrito está vacío.", keep: "Seguir viendo", subtotal: "Subtotal",
        note: "VIDA confirma disponibilidad y entrega en tu campus por WhatsApp. El pago se coordina ahí.",
        send: "Enviar pedido por WhatsApp", remove: "Quitar", less: "Quitar uno", more: "Agregar uno", qty: "Cantidad",
        hello: "Hola VIDA, quiero hacer este pedido:", total: "Total", items: (n) => n + (n === 1 ? " artículo" : " artículos") }
    : { color: "Color", size: "Size", add: "Add to cart", choose: "Choose a size", added: "Added to cart",
        cart: "Cart", close: "Close cart", empty: "Your cart is empty.", keep: "Keep browsing", subtotal: "Subtotal",
        note: "VIDA confirms stock and pickup at your campus on WhatsApp. Payment is arranged there.",
        send: "Send order on WhatsApp", remove: "Remove", less: "Remove one", more: "Add one", qty: "Quantity",
        hello: "Hi VIDA, I would like to place this order:", total: "Total", items: (n) => n + (n === 1 ? " item" : " items") };
  const COLORS = [
    { k: "black", en: "Black", es: "Negro", hex: "#1b1818", img: "leotardo-nino.jpg" },
    { k: "cocoa", en: "Cocoa", es: "Cacao", hex: "#7a4a32", img: "leotardo-adulto.jpg" },
    { k: "wine", en: "Wine", es: "Vino", hex: "#6e1626", img: "leotardo-wine.jpg" },
    { k: "navy", en: "Navy", es: "Azul marino", hex: "#1a2448", img: "leotardo-navy.jpg" },
  ];
  const WA = "https://wa.me/17867680422?text=";
  const KEY = "vida-cart";
  // Color photos are listed in the page (a <template>, so nothing loads until a color is picked).
  const photos = {};
  const tpl = document.querySelector(".store-color-photos");
  if (tpl) tpl.content.querySelectorAll("img[data-color]").forEach((i) => { photos[i.dataset.color] = i.getAttribute("src"); });
  const photo = (k, fallback) => photos[k] || fallback.replace(/[^/]+$/, "") + COLORS.find((x) => x.k === k).img;
  const money = (n) => "$" + n.toFixed(2) + " USD";
  const colorName = (k) => { const c = COLORS.find((x) => x.k === k); return c ? (es ? c.es : c.en) : k; };
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text != null) n.textContent = text; return n; };
  let cart = [];
  try { cart = JSON.parse(localStorage.getItem(KEY) || "[]").filter((i) => i && i.id && i.qty > 0); } catch (e) { cart = []; }
  const save = () => { try { localStorage.setItem(KEY, JSON.stringify(cart)); } catch (e) { /* private mode */ } };

  // ---------- Sort ----------
  const originalOrder = Array.from(grid.children);
  if (sort) sort.addEventListener("change", () => {
    const products = [...originalOrder];
    if (sort.value === "price-low") products.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
    else if (sort.value === "price-high") products.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
    products.forEach((product) => grid.appendChild(product));
  });

  // ---------- Radio-like option buttons (arrow keys move, like a radio group) ----------
  function group(label, values, render, onPick) {
    const wrap = el("div", "store-opt");
    const head = el("p", "store-opt-label");
    const name = el("span", null, label + ": ");
    const val = el("b");
    head.append(name, val);
    const row = el("div", "store-opt-row");
    row.setAttribute("role", "radiogroup");
    row.setAttribute("aria-label", label);
    const btns = values.map((v, i) => {
      const b = el("button", "store-chip");
      b.type = "button";
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.tabIndex = i === 0 ? 0 : -1;
      render(b, v);
      b.addEventListener("click", () => pick(i));
      b.addEventListener("keydown", (e) => {
        const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
        if (!d) return;
        e.preventDefault();
        const j = (i + d + values.length) % values.length;
        btns[j].focus();
        pick(j);
      });
      row.append(b);
      return b;
    });
    function pick(i) {
      btns.forEach((b, k) => { b.setAttribute("aria-checked", String(k === i)); b.tabIndex = k === i ? 0 : -1; });
      val.textContent = btns[i].dataset.label;
      onPick(values[i]);
    }
    wrap.append(head, row);
    return { wrap, pick, value: () => { const i = btns.findIndex((b) => b.getAttribute("aria-checked") === "true"); return i < 0 ? null : values[i]; }, row, val };
  }

  // ---------- Product cards ----------
  const live = el("p", "sr-only store-live");
  live.setAttribute("aria-live", "polite");
  document.body.append(live);
  grid.querySelectorAll(".store-product[data-id]").forEach((card) => {
    const img = card.querySelector(".store-product-image img");
    const name = card.querySelector("h2").textContent.trim();
    const price = Number(card.dataset.price);
    const fallback = card.querySelector(".store-more-options");
    if (fallback) fallback.hidden = true;
    const first = img.getAttribute("src");
    COLORS.forEach((c) => { const pre = new Image(); pre.src = photo(c.k, first); });
    const color = group(T.color, COLORS.map((c) => c.k), (b, k) => {
      const c = COLORS.find((x) => x.k === k);
      b.classList.add("store-swatch");
      b.style.setProperty("--swatch", c.hex);
      b.dataset.label = es ? c.es : c.en;
      b.setAttribute("aria-label", b.dataset.label);
      b.title = b.dataset.label;
    }, (k) => { img.src = photo(k, first); img.alt = name + " · " + colorName(k); });
    const sizes = card.dataset.sizes.split(",");
    const size = group(T.size, sizes, (b, v) => { b.textContent = v; b.dataset.label = v; }, () => { card.classList.remove("needs-size"); hint.textContent = ""; });
    const hint = el("p", "store-hint");
    hint.id = card.dataset.id + "-hint";
    size.row.setAttribute("aria-describedby", hint.id);
    const add = el("button", "store-add");
    add.type = "button";
    add.setAttribute("aria-label", T.add + ": " + name);
    add.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 5v14M5 12h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>';
    add.addEventListener("click", () => {
      const s = size.value();
      if (!s) {
        card.classList.add("needs-size");
        hint.textContent = T.choose;
        size.row.querySelector(".store-chip").focus();
        return;
      }
      const c = color.value();
      const id = card.dataset.id + "|" + c + "|" + s;
      const line = cart.find((i) => i.id === id);
      if (line) line.qty += 1;
      else cart.push({ id, name, color: c, size: s, price, img: COLORS.find((x) => x.k === c).img, qty: 1 });
      save();
      renderCart();
      bump();
      live.textContent = T.added + ": " + name + ", " + colorName(c) + ", " + s;
      add.classList.remove("is-added");
      void add.offsetWidth;
      add.classList.add("is-added");
    });
    card.querySelector(".store-product-image").append(add);
    const opts = el("div", "store-options");
    opts.append(color.wrap, size.wrap, hint);
    (card.querySelector(".store-price") || card).after(opts);
    color.pick(Math.max(0, COLORS.findIndex((c) => c.k === card.dataset.color)));
    size.val.textContent = "—";
  });

  // ---------- Cart button + drawer ----------
  const head = document.querySelector(".store-collection-head");
  const openBtn = el("button", "store-cart-btn");
  openBtn.type = "button";
  openBtn.setAttribute("aria-haspopup", "dialog");
  openBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 8h12l-1 12H7L6 8Z M9 8a3 3 0 0 1 6 0" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/></svg>';
  const openLabel = el("span", null, T.cart);
  const badge = el("span", "store-cart-count", "0");
  badge.setAttribute("aria-hidden", "true");
  openBtn.append(openLabel, badge);
  const tools = el("div", "store-tools");
  if (sort) tools.append(sort.closest(".store-sort") || sort);
  tools.append(openBtn);
  if (head) head.append(tools);

  const scrim = el("div", "store-scrim");
  const drawer = el("aside", "store-drawer");
  drawer.setAttribute("role", "dialog");
  drawer.setAttribute("aria-modal", "true");
  drawer.setAttribute("aria-labelledby", "store-drawer-title");
  drawer.tabIndex = -1;
  const dHead = el("div", "store-drawer-head");
  const dTitle = el("h2", null, T.cart);
  dTitle.id = "store-drawer-title";
  const dClose = el("button", "store-drawer-close");
  dClose.type = "button";
  dClose.setAttribute("aria-label", T.close);
  dClose.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M6 6l12 12M18 6 6 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>';
  dHead.append(dTitle, dClose);
  const list = el("ul", "store-lines");
  const foot = el("div", "store-drawer-foot");
  drawer.append(dHead, list, foot);
  scrim.hidden = true;
  drawer.hidden = true;
  document.body.append(scrim, drawer);

  let lastFocus = null;
  const open = () => {
    lastFocus = document.activeElement;
    scrim.hidden = false; drawer.hidden = false;
    requestAnimationFrame(() => { document.documentElement.classList.add("store-open"); });
    dClose.focus();
  };
  const close = () => {
    document.documentElement.classList.remove("store-open");
    const done = () => { scrim.hidden = true; drawer.hidden = true; };
    const ms = parseFloat(getComputedStyle(drawer).transitionDuration) * 1000 || 0;
    setTimeout(done, ms);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  openBtn.addEventListener("click", open);
  dClose.addEventListener("click", close);
  scrim.addEventListener("click", close);
  drawer.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { e.preventDefault(); close(); return; }
    if (e.key !== "Tab") return;
    const f = [...drawer.querySelectorAll("button, a[href]")].filter((n) => !n.disabled && n.offsetParent !== null);
    if (!f.length) return;
    if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
    else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
  });

  const bump = () => { badge.classList.remove("is-bump"); void badge.offsetWidth; badge.classList.add("is-bump"); };
  function renderCart() {
    const count = cart.reduce((n, i) => n + i.qty, 0);
    const total = cart.reduce((n, i) => n + i.qty * i.price, 0);
    badge.textContent = String(count);
    badge.hidden = count === 0;
    openBtn.setAttribute("aria-label", T.cart + ", " + T.items(count));
    list.replaceChildren();
    foot.replaceChildren();
    if (!count) {
      const p = el("li", "store-empty", T.empty);
      list.append(p);
      const keep = el("button", "store-keep", T.keep);
      keep.type = "button";
      keep.addEventListener("click", close);
      foot.append(keep);
      return;
    }
    cart.forEach((line) => {
      const li = el("li", "store-line");
      const pic = el("img");
      pic.src = photo(line.color, grid.querySelector(".store-product-image img").getAttribute("src"));
      pic.alt = "";
      pic.width = 64; pic.height = 64;
      const info = el("div", "store-line-info");
      info.append(el("p", "store-line-name", line.name), el("p", "store-line-meta", colorName(line.color) + " · " + T.size + " " + line.size));
      const step = el("div", "store-step");
      step.setAttribute("role", "group");
      step.setAttribute("aria-label", T.qty + ": " + line.name);
      const minus = el("button", null, "−"); minus.type = "button"; minus.setAttribute("aria-label", T.less);
      const n = el("span", null, String(line.qty)); n.setAttribute("aria-live", "polite");
      const plus = el("button", null, "+"); plus.type = "button"; plus.setAttribute("aria-label", T.more);
      minus.addEventListener("click", () => { line.qty -= 1; if (line.qty <= 0) cart = cart.filter((i) => i !== line); save(); renderCart(); focusIn(); });
      plus.addEventListener("click", () => { line.qty += 1; save(); renderCart(); focusIn(); });
      step.append(minus, n, plus);
      const rm = el("button", "store-remove", T.remove);
      rm.type = "button";
      rm.addEventListener("click", () => { cart = cart.filter((i) => i !== line); save(); renderCart(); focusIn(); });
      const right = el("div", "store-line-right");
      right.append(el("p", "store-line-price", money(line.qty * line.price)), rm);
      info.append(step);
      li.append(pic, info, right);
      list.append(li);
    });
    const sub = el("p", "store-subtotal");
    sub.append(el("span", null, T.subtotal), el("b", null, money(total)));
    const note = el("p", "store-note", T.note);
    const lines = cart.map((i) => "• " + i.qty + " × " + i.name + " (" + colorName(i.color) + ", " + T.size.toLowerCase() + " " + i.size + ") " + money(i.qty * i.price));
    const msg = [T.hello, ...lines, T.total + ": " + money(total)].join("\n");
    const send = el("a", "store-checkout", T.send);
    send.href = WA + encodeURIComponent(msg);
    send.target = "_blank";
    send.rel = "noopener";
    send.setAttribute("aria-label", T.send + (es ? " (abre en otra pestaña)" : " (opens in a new tab)"));
    foot.append(sub, note, send);
  }
  const focusIn = () => { if (!drawer.hidden) (drawer.querySelector(".store-step button") || dClose).focus(); };
  renderCart();
})();
