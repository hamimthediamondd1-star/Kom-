// ==========================================
// [EDIT HERE]: আপনার ব্যক্তিগত নম্বর ও হোয়াটসঅ্যাপ দিন
// ==========================================
const APP_CONFIG = {
    whatsappNumber: "8801700000000", // 88 সহ আপনার WhatsApp নম্বর
    merchantNumbers: {
        nagad: { number: "01800000000", ussd: "*167#", label: "নগদ", upper: "NAGAD" },
        bkash: { number: "01700000000", ussd: "*247#", label: "bKash বিকাশ", upper: "bKash" },
        rocket: { number: "01900000000", ussd: "*322#", label: "ROCKET রকেট", upper: "ROCKET" }
    }
};

// ==========================================
// [EDIT HERE]: গেম ক্যাটাগরি ও ডায়মন্ড প্যাকেজ
// ==========================================
const GAME_CATEGORIES = [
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

// App State (LocalStorage থেকে সেভ থাকবে)
let walletBalance = Number(localStorage.getItem("kom_wallet_bal")) || 0;
let userOrders = JSON.parse(localStorage.getItem("kom_user_orders")) || [];
let userName = localStorage.getItem("kom_user_name") || "Salman";

let activeCategory = null;
let selectedPackage = null;
let orderPayType = "gateway"; // 'gateway' or 'wallet'

// Gateway State
let gatewayPurpose = "wallet"; // 'wallet' or 'order'
let gatewayAmount = 100;
let gatewayMethod = "nagad";
let pendingOrderData = null;

// Initialize UI
function initApp() {
    updateBalanceUI();
    document.getElementById("profile-name-input").value = userName;
    renderCategoryGrid();
    renderOrdersList();
}

function updateBalanceUI() {
    document.getElementById("header-balance").textContent = `${walletBalance} ৳`;
    document.getElementById("order-wallet-bal").textContent = `${walletBalance} ৳`;
}

// Switch SPA Views (Home, Order, Wallet, Orders, Profile)
function switchView(viewName) {
    document.querySelectorAll(".page-view").forEach(v => v.classList.remove("active"));
    document.getElementById(`view-${viewName}`).classList.add("active");

    document.querySelectorAll(".nav-item").forEach(btn => {
        btn.classList.remove("active");
        if (btn.getAttribute("data-nav") === viewName) btn.classList.add("active");
    });

    if (viewName === "orders") renderOrdersList();
    window.scrollTo(0, 0);
}

// Render Home Cards
function renderCategoryGrid() {
    const grid = document.getElementById("category-grid");
    grid.innerHTML = "";
    GAME_CATEGORIES.forEach(cat => {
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
        card.onclick = () => openOrderPage(cat);
        grid.appendChild(card);
    });
}

// Open Order Page for a Category
function openOrderPage(cat) {
    activeCategory = cat;
    selectedPackage = null;
    document.getElementById("order-category-title").textContent = cat.title;
    document.getElementById("order-total-btn").textContent = "৳0";

    const pkgList = document.getElementById("order-package-list");
    pkgList.innerHTML = "";
    cat.packages.forEach(pkg => {
        const item = document.createElement("div");
        item.className = "pkg-item";
        item.innerHTML = `<span>${pkg.name}</span><strong>৳${pkg.price}</strong>`;
        item.onclick = () => {
            document.querySelectorAll(".pkg-item").forEach(el => el.classList.remove("selected"));
            item.classList.add("selected");
            selectedPackage = pkg;
            document.getElementById("order-total-btn").textContent = `৳${pkg.price}`;
        };
        pkgList.appendChild(item);
    });

    switchView("order");
}

function selectOrderPayType(type) {
    orderPayType = type;
    document.getElementById("choice-gateway").classList.toggle("active", type === "gateway");
    document.getElementById("choice-wallet").classList.toggle("active", type === "wallet");
}

// Proceed Order Payment
function proceedOrderPayment() {
    const uid = document.getElementById("order-player-uid").value.trim();
    if (!uid) return alert("দয়া করে আপনার Free Fire Player UID দিন!");
    if (!selectedPackage) return alert("দয়া করে একটি প্যাকেজ সিলেক্ট করুন!");

    const orderObj = {
        id: "ORD-" + Math.floor(100000 + Math.random() * 900000),
        category: activeCategory.title,
        package: selectedPackage.name,
        price: selectedPackage.price,
        uid: uid,
        date: new Date().toLocaleString()
    };

    if (orderPayType === "wallet") {
        if (walletBalance < selectedPackage.price) {
            return alert("আপনার ওয়ালেটে পর্যাপ্ত ব্যালেন্স নেই! অনুগ্রহ করে অ্যাড মানি করুন অথবা ইনস্ট্যান্ট পেমেন্ট বেছে নিন।");
        }
        walletBalance -= selectedPackage.price;
        localStorage.setItem("kom_wallet_bal", walletBalance);
        updateBalanceUI();

        orderObj.status = "Completed (Wallet)";
        userOrders.unshift(orderObj);
        localStorage.setItem("kom_user_orders", JSON.stringify(userOrders));

        sendOrderToWhatsApp(orderObj, "Wallet Balance");
        switchView("orders");
    } else {
        pendingOrderData = orderObj;
        openPaymentGateway("order", selectedPackage.price);
    }
}

// ==================== PAYMENT GATEWAY FUNCTIONS ====================
function startAddMoneyGateway() {
    const amt = Number(document.getElementById("add-money-amount").value);
    if (amt < 10 || amt > 50000) {
        return alert("সর্বনিম্ন ১০ টাকা থেকে সর্বোচ্চ ৫০,০০০ টাকা যোগ করতে পারবেন।");
    }
    openPaymentGateway("wallet", amt);
}

function openPaymentGateway(purpose, amount) {
    gatewayPurpose = purpose;
    gatewayAmount = amount;

    document.getElementById("gw-pay-amount-1").textContent = amount.toFixed(2);
    document.getElementById("gw-pay-amount-2").textContent = amount;
    document.getElementById("gw-pay-amount-3").textContent = amount;
    document.getElementById("gw-trx-input").value = "";

    document.getElementById("gw-step-select").classList.remove("hidden");
    document.getElementById("gw-step-checkout").classList.add("hidden");
    document.getElementById("gateway-screen").classList.remove("hidden");
}

function selectGatewayMethod(method) {
    gatewayMethod = method;
    const info = APP_CONFIG.merchantNumbers[method];

    const brandLogo = document.getElementById("gw-selected-brand-logo");
    brandLogo.textContent = info.label;
    brandLogo.className = `gw-m-title ${method}-txt`;

    document.getElementById("gw-merchant-num").textContent = info.number;
    document.getElementById("gw-ussd").textContent = info.ussd;
    document.querySelectorAll(".gw-m-upper").forEach(el => el.textContent = info.upper);

    const coloredBox = document.getElementById("gw-colored-box");
    const verifyBtn = document.getElementById("gw-verify-btn");
    coloredBox.className = "gw-instruction-box";

    if (method === "bkash") {
        coloredBox.classList.add("bkash-theme");
        verifyBtn.style.background = "#9d174d";
    } else if (method === "rocket") {
        coloredBox.classList.add("rocket-theme");
        verifyBtn.style.background = "#581c87";
    } else {
        verifyBtn.style.background = "#a51428";
    }

    document.getElementById("gw-step-select").classList.add("hidden");
    document.getElementById("gw-step-checkout").classList.remove("hidden");
}

function gatewayBack() {
    const checkoutVisible = !document.getElementById("gw-step-checkout").classList.contains("hidden");
    if (checkoutVisible) {
        document.getElementById("gw-step-checkout").classList.add("hidden");
        document.getElementById("gw-step-select").classList.remove("hidden");
    } else {
        closeGateway();
    }
}

function closeGateway() {
    document.getElementById("gateway-screen").classList.add("hidden");
}

function copyGatewayNumber() {
    const num = document.getElementById("gw-merchant-num").textContent;
    navigator.clipboard.writeText(num);
    alert("নম্বর কপি হয়েছে: " + num);
}

function verifyGatewayPayment() {
    const trxId = document.getElementById("gw-trx-input").value.trim();
    if (trxId.length < 4) {
        return alert("দয়া করে সঠিক ট্রানজেকশন আইডি (TrxID) লিখুন!");
    }

    closeGateway();

    if (gatewayPurpose === "wallet") {
        walletBalance += gatewayAmount;
        localStorage.setItem("kom_wallet_bal", walletBalance);
        updateBalanceUI();
        alert(`ধন্যবাদ! আপনার ওয়ালেটে ৳${gatewayAmount} যোগ হয়েছে (TrxID: ${trxId})।`);
        switchView("home");
    } else if (gatewayPurpose === "order" && pendingOrderData) {
        pendingOrderData.status = `Pending Verify (${gatewayMethod.toUpperCase()})`;
        pendingOrderData.trxId = trxId;
        userOrders.unshift(pendingOrderData);
        localStorage.setItem("kom_user_orders", JSON.stringify(userOrders));

        sendOrderToWhatsApp(pendingOrderData, `${gatewayMethod.toUpperCase()} - TrxID: ${trxId}`);
        switchView("orders");
    }
}

function sendOrderToWhatsApp(order, payDetails) {
    const msg = `*New Top-Up Order (${order.id})*%0A` +
                `Category: ${order.category}%0A` +
                `Package: ${order.package}%0A` +
                `Player UID: ${order.uid}%0A` +
                `Price: ৳${order.price}%0A` +
                `Payment: ${payDetails}`;
    window.open(`https://wa.me/${APP_CONFIG.whatsappNumber}?text=${msg}`, "_blank");
}

// Render Orders History
function renderOrdersList() {
    const container = document.getElementById("orders-history-list");
    if (userOrders.length === 0) {
        container.innerHTML = `<div class="white-card" style="text-align:center; color:#64748b;">এখনো কোনো অর্ডার করা হয়নি।</div>`;
        return;
    }
    container.innerHTML = userOrders.map(o => `
        <div class="white-card">
            <div style="display:flex; justify-content:space-between; margin-bottom:6px;">
                <strong>${o.package}</strong>
                <span style="color:#050a66; font-weight:700;">৳${o.price}</span>
            </div>
            <p class="muted-text">UID: ${o.uid} | ID: ${o.id}</p>
            <p style="font-size:12px; color:#10b981; font-weight:600; margin-top:4px;">স্ট্যাটাস: ${o.status}</p>
        </div>
    `).join("");
}

// Save Profile Name
function saveProfileName() {
    const newName = document.getElementById("profile-name-input").value.trim();
    if (!newName) return;
    userName = newName;
    localStorage.setItem("kom_user_name", userName);
    alert("প্রোফাইল পরিবর্তন সংরক্ষণ করা হয়েছে!");
}

initApp();
