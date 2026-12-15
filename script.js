// ==========================================
// [EDIT HERE]: আপনার WhatsApp ও পেমেন্ট নম্বর দিন
// ==========================================
const SITE_CONFIG = {
    whatsappNumber: "8801700000000", // 88 সহ আপনার হোয়াটসঅ্যাপ নম্বর
    payments: {
        bkash: "bKash Personal: 01700-000000",
        nagad: "Nagad Personal: 01800-000000",
        rocket: "Rocket Personal: 01900-000000"
    }
};

// ==========================================
// [EDIT HERE]: হোমপেজের কার্ডগুলো (KBD Top Up স্টাইল)
// ==========================================
const categories = [
    {
        title: "FF ID LIKE",
        artText: "FF ID LIKE",
        icon: "fa-thumbs-up",
        bg: "linear-gradient(135deg, #1d4ed8, #0ea5e9)",
        hot: true,
        packages: [
            { name: "100 Likes", price: 20 },
            { name: "300 Likes", price: 50 },
            { name: "500 Likes", price: 80 }
        ]
    },
    {
        title: "Weekly & Monthly Top Up",
        artText: "WEEKLY & MONTHLY",
        icon: "fa-crown",
        bg: "linear-gradient(135deg, #4338ca, #7e22ce)",
        hot: false,
        packages: [
            { name: "Weekly Membership", price: 160 },
            { name: "Monthly Membership", price: 780 },
            { name: "Weekly + Monthly", price: 930 }
        ]
    },
    {
        title: "Weekly Lite (UID)",
        artText: "WEEKLY LITE",
        icon: "fa-gem",
        bg: "linear-gradient(135deg, #0369a1, #1e3a8a)",
        hot: false,
        packages: [
            { name: "Weekly Lite (1x)", price: 45 },
            { name: "Weekly Lite (2x)", price: 88 }
        ]
    },
    {
        title: "UID Top Up",
        artText: "UID TOP UP",
        icon: "fa-bolt",
        bg: "linear-gradient(135deg, #2563eb, #0284c7)",
        hot: true,
        packages: [
            { name: "25 Diamond", price: 25 },
            { name: "50 Diamond", price: 45 },
            { name: "115 Diamond", price: 85 },
            { name: "240 Diamond", price: 170 },
            { name: "355 Diamond", price: 250 },
            { name: "610 Diamond", price: 420 },
            { name: "1240 Diamond", price: 830 }
        ]
    },
    {
        title: "Indonesia Top Up",
        artText: "INDONESIA TOP UP",
        icon: "fa-globe",
        bg: "linear-gradient(135deg, #b91c1c, #1e293b)",
        hot: false,
        packages: [
            { name: "70 Diamond (ID)", price: 65 },
            { name: "140 Diamond (ID)", price: 125 },
            { name: "355 Diamond (ID)", price: 310 }
        ]
    },
    {
        title: "Level Up Pass",
        artText: "1270 DIAMOND LEVEL UP",
        icon: "fa-angles-up",
        bg: "linear-gradient(135deg, #1d4ed8, #312e81)",
        hot: false,
        packages: [
            { name: "Full Level Up Pass", price: 185 }
        ]
    }
];

let currentCategory = "";
let selectedPkg = null;
let selectedPayMethod = "bkash";

// Render Home Cards
const gridEl = document.getElementById("category-grid");
categories.forEach((cat, index) => {
    const card = document.createElement("div");
    card.className = "game-card";
    card.innerHTML = `
        ${cat.hot ? '<span class="hot-badge">HOT</span>' : ''}
        <div class="card-art" style="background: ${cat.bg};">
            <i class="fa-solid ${cat.icon}"></i>
            <div class="card-art-title">${cat.artText}</div>
        </div>
        <div class="card-label">${cat.title}</div>
    `;
    card.onclick = () => openOrderModal(cat.title, cat.packages);
    gridEl.appendChild(card);
});

// Open Modal
function openOrderModal(title, packages = null) {
    currentCategory = title;
    selectedPkg = null;
    document.getElementById("modal-category-title").textContent = title;
    document.getElementById("modal-total").textContent = "৳0";

    const pkgContainer = document.getElementById("modal-packages");
    pkgContainer.innerHTML = "";

    const list = packages || [
        { name: "Add ৳100 Wallet", price: 100 },
        { name: "Add ৳200 Wallet", price: 200 },
        { name: "Add ৳500 Wallet", price: 500 },
        { name: "Add ৳1000 Wallet", price: 1000 }
    ];

    list.forEach(pkg => {
        const div = document.createElement("div");
        div.className = "pkg-option";
        div.innerHTML = `<span>${pkg.name}</span><strong>৳${pkg.price}</strong>`;
        div.onclick = () => {
            document.querySelectorAll(".pkg-option").forEach(el => el.classList.remove("selected"));
            div.classList.add("selected");
            selectedPkg = pkg;
            document.getElementById("modal-total").textContent = `৳${pkg.price}`;
        };
        pkgContainer.appendChild(div);
    });

    document.getElementById("topup-modal").classList.remove("hidden");
}

function closeOrderModal() {
    document.getElementById("topup-modal").classList.add("hidden");
}

// Payment Tabs
document.querySelectorAll(".pay-tab").forEach(tab => {
    tab.onclick = () => {
        document.querySelectorAll(".pay-tab").forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        selectedPayMethod = tab.getAttribute("data-pay");
        document.getElementById("pay-number-label").textContent = SITE_CONFIG.payments[selectedPayMethod];
    };
});

// Submit Order to WhatsApp
function submitWhatsAppOrder() {
    const uid = document.getElementById("player-uid").value.trim();
    const sender = document.getElementById("sender-num").value.trim();
    const trx = document.getElementById("trx-id").value.trim();

    if (!uid) return alert("Player UID লিখুন!");
    if (!selectedPkg) return alert("একটি প্যাকেজ সিলেক্ট করুন!");
    if (!sender || !trx) return alert("পেমেন্ট নম্বর এবং TrxID দিন!");

    const msg = `*New Order - ${currentCategory}*%0A` +
                `Player UID: ${uid}%0A` +
                `Package: ${selectedPkg.name}%0A` +
                `Amount: ৳${selectedPkg.price}%0A` +
                `Method: ${selectedPayMethod.toUpperCase()}%0A` +
                `Sender: ${sender}%0A` +
                `TrxID: ${trx}`;

    window.open(`https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
}
