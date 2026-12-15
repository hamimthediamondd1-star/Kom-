// ===== এখানে সব তথ্য এডিট করুন =====
const CONFIG = {
  shopName: "আপনার শপ",
  logo: "logo.png",                 // নিজের লোগো ফাইল (না থাকলে নাম দেখাবে)
  whatsapp: "8801XXXXXXXXX",        // দেশের কোডসহ, + ছাড়া
  telegram: "your_username",        // @ ছাড়া
  messenger: "your.page",           // facebook পেজ/ইউজারনেম (m.me/...)
  notice: "সমস্যায় আমাদের টেলিগ্রামে মেসেজ দিন। ১৮ বছর বা তার বেশি বয়সীদের জন্য।",
  banners: ["banner1.jpg", "banner2.jpg", "banner3.jpg"],  // না থাকলে রঙিন ব্যানার দেখাবে
  bannerText: "দ্রুত ও নিরাপদ টপ আপ",
  support: "সকাল ৮টা – দুপুর ১২টা",
  footerLinks: [["আমাদের সম্পর্কে","#"],["শর্তাবলী","#"],["গোপনীয়তা নীতি","#"],["রিফান্ড নীতি","#"]]
};

// img: প্রোডাক্টের ছবির ফাইলের নাম (GitHub এ আপলোড করবেন)। না থাকলে আইকন দেখাবে।
const FF = [["25 Diamond 💎",21],["50 Diamond 💎",40],["115 Diamond 💎",80],["240 Diamond 💎",160],["355 Diamond 💎",249],["480 Diamond 💎",320],["Weekly Lite 🎫",43],["Weekly 🎫",160],["Monthly ⚡",790]];
const SOC = (n) => [[`${n} - 1000`,100],[`${n} - 5000`,450],[`${n} - 10000`,850]];

const CATEGORIES = [
  {id:"ff", name:"FF UID TopUp", icon:"💎", items:[
    {name:"FF ID LIKE", hot:true, img:"ff-like.png", packs:[["100 Like",50],["500 Like",200]]},
    {name:"Weekly & Monthly Top Up", img:"weekly-monthly.png", packs:[["Weekly Lite 🎫",43],["Weekly 🎫",160],["Monthly ⚡",790]]},
    {name:"Weekly Lite 🎫 (UID)", img:"weekly-lite.png", packs:[["Weekly Lite",43]]},
    {name:"FF (UID) TOPUP (BD)", img:"ff-bd.png", packs:FF},
    {name:"FF (UID) TOPUP (INDO)", img:"ff-indo.png", packs:FF},
    {name:"Level Up Pack", img:"level-up.png", packs:[["Level 6",30],["Level 10",60],["Level 15",90]]}
  ]},
  {id:"offer", name:"FF Special Offer", icon:"🔥", items:[
    {name:"FREE DIAMOND TOPUP", img:"free-diamond.png", packs:[["Free Diamond",0]]},
    {name:"Special Weekly - 99 Tk 🔥", img:"special-weekly.png", packs:[["Special Weekly",99]]},
    {name:"Special Monthly - 499 Tk 🔥", img:"special-monthly.png", packs:[["Special Monthly",499]]}
  ]},
  {id:"tiktok", name:"Tik Tok", icon:"🎵", items:[
    {name:"Tik Tok Followers", img:"tt-followers.png", packs:SOC("Followers")},
    {name:"TikTok Video Likes", img:"tt-likes.png", packs:SOC("Likes")},
    {name:"TikTok Video Views", img:"tt-views.png", packs:SOC("Views")}
  ]},
  {id:"insta", name:"Instagram", icon:"📸", items:[
    {name:"Instagram Followers", img:"ig-followers.png", packs:SOC("Followers")},
    {name:"Instagram Video Likes", img:"ig-likes.png", packs:SOC("Likes")},
    {name:"Instagram Video Views", img:"ig-views.png", packs:SOC("Views")}
  ]},
  {id:"fb", name:"Facebook", icon:"📘", items:[
    {name:"Facebook ID Blue Verified (Blue Badge)", img:"fb-blue.png", packs:[["Blue Badge",1500]]},
    {name:"Facebook Followers (Page)", img:"fb-followers.png", packs:SOC("Followers")},
    {name:"Facebook Post Reaction", img:"fb-reaction.png", packs:SOC("Reaction")}
  ]},
  {id:"yt", name:"YouTube", icon:"▶️", items:[
    {name:"YouTube Premium", img:"yt-premium.png", packs:[["1 Month",200]]},
    {name:"YouTube Subscribers", img:"yt-subs.png", packs:SOC("Subscribers")},
    {name:"YouTube Video Views", img:"yt-views.png", packs:SOC("Views")}
  ]},
  {id:"tg", name:"Telegram", icon:"✈️", items:[
    {name:"Telegram Premium", img:"tg-premium.png", packs:[["1 Month",400]]},
    {name:"Telegram Members", img:"tg-members.png", packs:SOC("Members")},
    {name:"Telegram Post Reaction", img:"tg-reaction.png", packs:SOC("Reaction")}
  ]},
  {id:"subs", name:"Subscriptions", icon:"📺", items:[
    {name:"Netflix Subscription", img:"netflix.png", packs:[["1 Month",500]]},
    {name:"Chorki Subscription", img:"chorki.png", packs:[["1 Month",150]]},
    {name:"Bongo Subscription", img:"bongo.png", packs:[["1 Month",120]]}
  ]}
];
