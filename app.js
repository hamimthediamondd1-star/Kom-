const $ = (s) => document.querySelector(s);
const wa = (t="") => `https://wa.me/${CONFIG.whatsapp}${t ? "?text=" + encodeURIComponent(t) : ""}`;
const tg = `https://t.me/${CONFIG.telegram}`;
let current = null, pick = null;

// header, notice, footer
document.title = CONFIG.shopName;
$("#logoText").textContent = CONFIG.shopName;
$("#logo").src = CONFIG.logo;
$("#logo").onerror = (e) => e.target.remove();
$("#logo").onload = () => ($("#logoText").style.display = "none");
$("#noticeText").textContent = CONFIG.notice;
$("#noticeX").onclick = () => $("#notice").remove();
$("#copy").textContent = `© ${CONFIG.shopName} ${new Date().getFullYear()} | সাপোর্ট: ${CONFIG.support}`;
$("#footLinks").innerHTML = CONFIG.footerLinks.map(([t,u]) => `<a href="${u}">${t}</a>`).join("");
["#walletBtn","#nAdd"].forEach(s => $(s).href = wa("অ্যাড মানি করতে চাই"));
$("#nOrders").href = wa("আমার অর্ডারের খবর জানতে চাই");
$("#nWallet").href = wa("ওয়ালেট ব্যালেন্স জানতে চাই");
$("#nProfile").href = tg;
$("#fab").href = wa("সাপোর্ট দরকার");

// contact buttons
$("#contact").innerHTML = `
  <a class="cbtn c-wa" href="${wa()}" target="_blank" rel="noopener"><i>💬</i><div><small>চ্যাট</small>হোয়াটসঅ্যাপ</div></a>
  <a class="cbtn c-tg" href="${tg}" target="_blank" rel="noopener"><i>✈️</i><div><small>সাপোর্ট</small>টেলিগ্রাম</div></a>
  <a class="cbtn c-ms" href="https://m.me/${CONFIG.messenger}" target="_blank" rel="noopener"><i>🗨️</i><div><small>চ্যাট</small>মেসেঞ্জার</div></a>`;

// slider (image না থাকলে রঙিন ব্যানার)
const sl = $("#slider");
CONFIG.banners.forEach(src => {
  const d = document.createElement("div"); d.className = "slide";
  const im = new Image(); im.alt = ""; im.src = src;
  im.onload = () => d.replaceChildren(im);
  d.textContent = CONFIG.bannerText;
  sl.appendChild(d);
});
let si = 0;
setInterval(() => {
  const n = sl.children.length; if (n < 2) return;
  si = (si + 1) % n;
  sl.scrollTo({left: sl.clientWidth * si + si * 12, behavior: "smooth"});
}, 3500);

// products
function thumb(it, icon) {
  const t = document.createElement("div"); t.className = "thumb"; t.textContent = icon;
  if (it.img) { const im = new Image(); im.alt = ""; im.src = it.img; im.loading = "lazy"; im.onload = () => t.replaceChildren(im); }
  return t;
}
function render() {
  const shop = $("#shop"); shop.replaceChildren();
  CATEGORIES.forEach((c, ci) => {
    const h = document.createElement("h3"); h.id = c.id; h.textContent = c.name;
    const g = document.createElement("div"); g.className = "grid";
    c.items.forEach((it, ii) => {
      const b = document.createElement("button"); b.className = "item"; b.dataset.c = ci; b.dataset.i = ii;
      if (it.hot) b.insertAdjacentHTML("beforeend", '<span class="hot">HOT</span>');
      b.appendChild(thumb(it, c.icon));
      b.insertAdjacentHTML("beforeend", `<span class="n"></span>`);
      b.querySelector(".n").textContent = it.name;
      g.appendChild(b);
    });
    shop.append(h, g);
  });
}

function openModal(item) {
  current = item; pick = null;
  $("#mTitle").textContent = item.name;
  $("#mUid").value = "";
  $("#mPacks").innerHTML = item.packs.map((p, i) =>
    `<button class="pack" data-p="${i}" aria-pressed="false">${p[0]}<b>${p[1]} টাকা</b></button>`).join("");
  update(); $("#modal").hidden = false;
}
function update() {
  document.querySelectorAll(".pack").forEach((b, i) => b.setAttribute("aria-pressed", i === pick));
  const uid = $("#mUid").value.trim(), ok = pick !== null && uid;
  $("#mTotal").textContent = pick === null ? "একটি প্যাকেজ বেছে নিন" : `মোট: ${current.packs[pick][1]} টাকা`;
  const msg = ok ? `অর্ডার\nসার্ভিস: ${current.name}\nপ্যাকেজ: ${current.packs[pick][0]}\nদাম: ${current.packs[pick][1]} টাকা\nUID/লিংক: ${uid}` : "";
  $("#mWa").href = wa(msg);
  $("#mTg").href = `${tg}?text=${encodeURIComponent(msg)}`;
  $("#mWa").classList.toggle("off", !ok); $("#mTg").classList.toggle("off", !ok);
}
$("#shop").addEventListener("click", e => {
  const b = e.target.closest(".item"); if (b) openModal(CATEGORIES[b.dataset.c].items[b.dataset.i]);
});
$("#mPacks").addEventListener("click", e => { const b = e.target.closest(".pack"); if (b) { pick = +b.dataset.p; update(); } });
$("#mUid").addEventListener("input", update);
$("#mClose").onclick = () => ($("#modal").hidden = true);
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.target.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#modal").hidden = true; });
render();
