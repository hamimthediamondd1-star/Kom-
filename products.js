// ===== এখানে আপনার শপের সব তথ্য এডিট করুন =====
const CONFIG = {
  shopName: "আপনার শপ",
  whatsapp: "8801XXXXXXXXX",      // দেশের কোডসহ নম্বর, + ছাড়া
  telegram: "your_username",      // @ ছাড়া
  support: "সকাল ৮টা – দুপুর ১২টা",
  footerLinks: [["আমাদের সম্পর্কে","#"],["শর্তাবলী","#"],["গোপনীয়তা নীতি","#"],["রিফান্ড নীতি","#"]]
};

const FF = [
  ["25 Diamond 💎",21],["50 Diamond 💎",40],["115 Diamond 💎",80],["240 Diamond 💎",160],
  ["355 Diamond 💎",249],["480 Diamond 💎",320],["Weekly Lite 🎫",43],["Weekly 🎫",160],["Monthly ⚡",790]
];
const SOCIAL = (n)=>[[`${n} - 1000`,100],[`${n} - 5000`,450],[`${n} - 10000`,850]];

const CATEGORIES = [
  {id:"ff", name:"FF UID TopUp", icon:"💎", items:[
    {name:"FF (UID) TOPUP (BD)", hot:true, packs:FF},
    {name:"Weekly & Monthly Top Up", packs:[["Weekly Lite 🎫",43],["Weekly 🎫",160],["Monthly ⚡",790]]},
    {name:"Level Up Pack", packs:[["Level 6",30],["Level 10",60],["Level 15",90]]}
  ]},
  {id:"offer", name:"FF Special Offer", icon:"🔥", items:[
    {name:"Special Weekly", hot:true, packs:[["Special Weekly",99]]},
    {name:"Special Monthly", hot:true, packs:[["Special Monthly",499]]}
  ]},
  {id:"tiktok", name:"Tik Tok", icon:"🎵", items:[
    {name:"Tik Tok Followers", packs:SOCIAL("Followers")},
    {name:"TikTok Video Likes", packs:SOCIAL("Likes")},
    {name:"TikTok Video Views", packs:SOCIAL("Views")}
  ]},
  {id:"insta", name:"Instagram", icon:"📸", items:[
    {name:"Instagram Followers", packs:SOCIAL("Followers")},
    {name:"Instagram Video Likes", packs:SOCIAL("Likes")}
  ]},
  {id:"subs", name:"Subscriptions", icon:"📺", items:[
    {name:"Netflix Subscription", packs:[["1 Month",500]]},
    {name:"Chorki Subscription", packs:[["1 Month",150]]},
    {name:"Bongo Subscription", packs:[["1 Month",120]]},
    {name:"YouTube Premium", packs:[["1 Month",200]]}
  ]}
];
