// Facts from the public Google Maps listing, checked 1 Dec 2026. Hours are in lib/hours.ts.
export const site = {
  name: "Silong Slow Bar",
  listing: "Silong Coffee House Tagaytay",
  address: "4W78+345, Patutong Malaki North, Tagaytay City, Cavite",
  directions: "https://maps.app.goo.gl/naWxLonNeQPQSqf68",
  mapEmbed: "https://www.google.com/maps?q=14.1126395,120.9153486&z=16&output=embed",
  instagram: "https://www.instagram.com/silongtagaytay/",
  story: "https://www.instagram.com/silongtagaytay/p/Dcsx8QDm9xL/",
  facebook: "https://www.facebook.com/profile.php?id=61594116710019",
  rating: "4.4",
  reviewCount: 50,
};

export const nav = [
  { href: "/#home", label: "Home" },
  { href: "/menu", label: "Menu" },
  { href: "/#about", label: "About" },
  { href: "/#faqs", label: "FAQs" },
  { href: "/#visit", label: "Visit" },
];

// Excerpts from public Google reviews. Cuts are marked with an ellipsis.
export const reviews = [
  {
    quote:
      "I think I just found my newest favorite cafe in Tagaytay! … I can say the owner really is passionate in giving the best experience to their customers.",
    author: "Kaela I.",
    stars: 5,
  },
  {
    quote:
      "It has this homey, cozy charm that reminds you of being welcomed into a traditional Filipino home.",
    author: "Ma Geneva A.",
    stars: 5,
  },
  {
    quote:
      "very nice place, good food and drinks and customer service. … place looks small from the outside but it has several seats and tables with lovely and relaxing interior.",
    author: "Dyan R.",
    stars: 4,
  },
];

// From the shop's "FAQs" Instagram highlight.
export const faqs = [
  {
    q: "How big is your space?",
    a: ["We keep our space intentionally small, welcoming up to 40 guests at a time. We want Silong to feel comfortable and unhurried, a place where you can enjoy your coffee, share a conversation, or simply take a break from a busy day."],
  },
  {
    q: "Do you accept walk-ins?",
    a: ["Oo naman! Walk-ins are always welcome. If all tables are occupied upon your arrival, our team will guide you to queue outside and provide you with a menu card so you can check our offerings while waiting for a seat."],
  },
  {
    q: "Can I work or study at Silong?",
    a: [
      "Pwedeng pwede! We have power outlets available for your devices so you can settle in and get some work done.",
      "We kindly ask everyone to be mindful of orders and seat duration, especially during peak hours when foot traffic is high.",
    ],
  },
  {
    q: "Is Silong pet-friendly?",
    a: [
      "Yes, we welcome pets! You can bring your furry companions along while you enjoy your visit.",
      "We just ask that you keep them close and comfortable and remain considerate of other guests sharing the space.",
    ],
  },
];
