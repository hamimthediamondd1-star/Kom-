# টপ আপ শপ (Static Site)

## এডিট করবেন যেখানে
`products.js` — শপের নাম, WhatsApp/Telegram, ক্যাটাগরি, প্যাকেজ ও দাম।

## GitHub এ আপলোড
git init
git add .
git commit -m "first commit"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main

## Render এ হোস্টিং
1. render.com → New → Static Site → GitHub repo সিলেক্ট করুন
2. Build Command: খালি রাখুন | Publish Directory: .
3. Create Static Site চাপুন

## ডোমেইন
Render → Settings → Custom Domains → Add → আপনার ডোমেইন দিন।
ডোমেইন প্রোভাইডারে Render-এর দেওয়া CNAME/A রেকর্ড বসান (www এর জন্য CNAME, root এর জন্য A)।
