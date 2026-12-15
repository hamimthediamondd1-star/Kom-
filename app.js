const $ = (s) => document.querySelector(s);
let current = null, pick = null;

$("#brandName").textContent = CONFIG.shopName;
document.title = CONFIG.shopName + " | গেম টপ আপ";
$("#copy").textContent = `© ${CONFIG.shopName} ${new Date().getFullYear()} | সাপোর্ট: ${CONFIG.support}`;
$("#footLinks").innerHTML = CONFIG.footerLinks.map(([t,u]) => `<a href="${u}">${t}</a>`).join("");
$("#catNav").innerHTML = CATEGORIES.map(c => `<a href="#${c.id}">${c.name}</a>`).join("");

function render(q = "") {
  q = q.trim().toLowerCase();
  let html = "";
  CATEGORIES.forEach((c, ci) => {
    const items = c.items.map((it, ii) => [it, ii]).filter(([it]) => it.name.toLowerCase().includes(q));
    if (!items.length) return;
    html += `<h3 id="${c.id}">${c.name}</h3><div class="grid">` +
      items.map(([it, ii]) =>
        `<button class="item" data-c="${ci}" data-i="${ii}"><span class="ico">${c.icon}</span>${it.name}${it.hot ? "<br><small>Hot</small>" : ""}</button>`
      ).join("") + "</div>";
  });
  $("#shop").innerHTML = html || '<p class="empty">কিছু পাওয়া যায়নি। অন্য নামে খুঁজুন।</p>';
}

function openModal(item) {
  current = item; pick = null;
  $("#mTitle").textContent = item.name;
  $("#mUid").value = "";
  $("#mPacks").innerHTML = item.packs.map((p, i) =>
    `<button class="pack" data-p="${i}" aria-pressed="false">${p[0]}<b>${p[1]} টাকা</b></button>`).join("");
  update();
  $("#modal").hidden = false;
  $("#mUid").focus();
}

function update() {
  document.querySelectorAll(".pack").forEach((b, i) => b.setAttribute("aria-pressed", i === pick));
  const uid = $("#mUid").value.trim();
  const ok = pick !== null && uid;
  $("#mTotal").textContent = pick === null ? "একটি প্যাকেজ বেছে নিন" : `মোট: ${current.packs[pick][1]} টাকা`;
  const msg = ok ? encodeURIComponent(`অর্ডার\nসার্ভিস: ${current.name}\nপ্যাকেজ: ${current.packs[pick][0]}\nদাম: ${current.packs[pick][1]} টাকা\nUID/লিংক: ${uid}`) : "";
  $("#mWa").href = `https://wa.me/${CONFIG.whatsapp}?text=${msg}`;
  $("#mTg").href = `https://t.me/${CONFIG.telegram}?text=${msg}`;
  $("#mWa").classList.toggle("off", !ok);
  $("#mTg").classList.toggle("off", !ok);
}

$("#shop").addEventListener("click", e => {
  const b = e.target.closest(".item"); if (!b) return;
  openModal(CATEGORIES[b.dataset.c].items[b.dataset.i]);
});
$("#mPacks").addEventListener("click", e => {
  const b = e.target.closest(".pack"); if (!b) return;
  pick = +b.dataset.p; update();
});
$("#mUid").addEventListener("input", update);
$("#search").addEventListener("input", e => render(e.target.value));
$("#mClose").onclick = () => ($("#modal").hidden = true);
$("#modal").addEventListener("click", e => { if (e.target.id === "modal") e.target.hidden = true; });
document.addEventListener("keydown", e => { if (e.key === "Escape") $("#modal").hidden = true; });
render();
