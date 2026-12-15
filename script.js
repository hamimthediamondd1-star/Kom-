// ==========================================
// [EDIT HERE]: আপনার পেমেন্ট ও হোয়াটসঅ্যাপ নম্বর সেট করুন
// ==========================================
const CONFIG = {
    whatsappNumber: "8801700000000", // 88 সহ আপনার WhatsApp নম্বর দিন
    paymentNumbers: {
        bkash: "01700-000000",
        nagad: "01800-000000",
        rocket: "01900-000000"
    }
};

// ==========================================
// [EDIT HERE]: আপনার ডায়মন্ড প্যাকেজ এবং দাম পরিবর্তন করুন
// ==========================================
const packagesData = [
    { id: 1, name: "25 Diamond", price: 25 },
    { id: 2, name: "50 Diamond", price: 45 },
    { id: 3, name: "115 Diamond", price: 85 },
    { id: 4, name: "240 Diamond", price: 170 },
    { id: 5, name: "355 Diamond", price: 250 },
    { id: 6, name: "610 Diamond", price: 420 },
    { id: 7, name: "1240 Diamond", price: 830 },
    { id: 8, name: "Weekly Membership", price: 160 },
    { id: 9, name: "Monthly Membership", price: 780 }
];

// State Variables
let selectedPackage = null;
let selectedPayment = "bkash";

// DOM Elements
const packageListEl = document.getElementById("package-list");
const playerUidInput = document.getElementById("player-uid");
const checkUidBtn = document.getElementById("check-uid-btn");
const uidStatusEl = document.getElementById("uid-status");

const paymentCards = document.querySelectorAll(".payment-card");
const selectedMethodNameEl = document.getElementById("selected-method-name");
const payAmountDisplayEl = document.getElementById("pay-amount-display");
const merchantNumberEl = document.getElementById("merchant-number");
const copyNumberBtn = document.getElementById("copy-number-btn");

const summaryUidEl = document.getElementById("summary-uid");
const summaryPackageEl = document.getElementById("summary-package");
const summaryMethodEl = document.getElementById("summary-method");
const summaryTotalPriceEl = document.getElementById("summary-total-price");

const submitOrderBtn = document.getElementById("submit-order-btn");
const orderModal = document.getElementById("order-modal");
const modalWhatsappLink = document.getElementById("modal-whatsapp-link");
const closeModalBtn = document.getElementById("close-modal-btn");

// 1. Render Packages
function renderPackages() {
    packageListEl.innerHTML = "";
    packagesData.forEach(pkg => {
        const div = document.createElement("div");
        div.className = "package-item";
        div.innerHTML = `
            <div class="pkg-name"><i class="fa-solid fa-gem"></i> ${pkg.name}</div>
            <div class="pkg-price">৳${pkg.price}</div>
        `;
        div.addEventListener("click", () => selectPackage(pkg, div));
        packageListEl.appendChild(div);
    });
}

// 2. Select Package
function selectPackage(pkg, element) {
    document.querySelectorAll(".package-item").forEach(el => el.classList.remove("selected"));
    element.classList.add("selected");
    selectedPackage = pkg;

    // Update UI
    summaryPackageEl.textContent = pkg.name;
    summaryTotalPriceEl.textContent = `৳${pkg.price}`;
    payAmountDisplayEl.textContent = `৳${pkg.price}`;
}

// 3. UID Live Update & Check
playerUidInput.addEventListener("input", () => {
    const uid = playerUidInput.value.trim();
    summaryUidEl.textContent = uid ? uid : "দেওয়া হয়নি";
});

checkUidBtn.addEventListener("click", () => {
    const uid = playerUidInput.value.trim();
    if (uid.length < 6) {
        uidStatusEl.textContent = "দয়া করে সঠিক Player UID দিন (কমপক্ষে ৬ সংখ্যার)।";
        uidStatusEl.style.color = "#ef4444";
    } else {
        uidStatusEl.textContent = `UID (${uid}) ভেরিফাইড! অর্ডার করতে পারেন।`;
        uidStatusEl.style.color = "#10b981";
    }
});

// 4. Select Payment Method
paymentCards.forEach(card => {
    card.addEventListener("click", () => {
        paymentCards.forEach(c => c.classList.remove("active"));
        card.classList.add("active");
        
        selectedPayment = card.getAttribute("data-method");
        const methodDisplay = selectedPayment.charAt(0).toUpperCase() + selectedPayment.slice(1);
        
        selectedMethodNameEl.textContent = methodDisplay;
        summaryMethodEl.textContent = methodDisplay;
        merchantNumberEl.textContent = CONFIG.paymentNumbers[selectedPayment];
    });
});

// 5. Copy Merchant Number
copyNumberBtn.addEventListener("click", () => {
    const num = merchantNumberEl.textContent.replace("-", "");
    navigator.clipboard.writeText(num);
    copyNumberBtn.innerHTML = `<i class="fa-solid fa-check"></i> Copied`;
    setTimeout(() => {
        copyNumberBtn.innerHTML = `<i class="fa-regular fa-copy"></i> Copy`;
    }, 2000);
});

// 6. Submit Order & Send to WhatsApp
submitOrderBtn.addEventListener("click", () => {
    const uid = playerUidInput.value.trim();
    const senderNum = document.getElementById("sender-number").value.trim();
    const trxId = document.getElementById("trx-id").value.trim();

    if (!uid) {
        alert("দয়া করে আপনার Free Fire UID দিন!");
        playerUidInput.focus();
        return;
    }
    if (!selectedPackage) {
        alert("দয়া করে একটি ডায়মন্ড প্যাকেজ সিলেক্ট করুন!");
        return;
    }
    if (!senderNum || !trxId) {
        alert("দয়া করে পেমেন্ট নম্বর এবং Transaction ID (TrxID) লিখুন!");
        return;
    }

    // Create WhatsApp Message
    const message = `*New Top-Up Order*%0A` +
                    `------------------------%0A` +
                    `*Player UID:* ${uid}%0A` +
                    `*Package:* ${selectedPackage.name}%0A` +
                    `*Amount:* ৳${selectedPackage.price}%0A` +
                    `*Method:* ${selectedPayment.toUpperCase()}%0A` +
                    `*Sender:* ${senderNum}%0A` +
                    `*TrxID:* ${trxId}`;

    modalWhatsappLink.href = `https://wa.me/${CONFIG.whatsappNumber}?text=${message}`;
    orderModal.classList.remove("hidden");
});

closeModalBtn.addEventListener("click", () => {
    orderModal.classList.add("hidden");
});

// Initialize
merchantNumberEl.textContent = CONFIG.paymentNumbers.bkash;
renderPackages();

