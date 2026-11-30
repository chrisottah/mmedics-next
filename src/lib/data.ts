export const nav = [
  { label: "Ministers", href: "/ministers", children: [
    { label: "Dr Val Oje", href: "/ministers/dr-val" },
    { label: "Dr Uzo Oje", href: "/ministers/dr-uzo" },
  ]},
  { label: "Books", href: "/books", children: [
    { label: "Healing Demystified", href: "/books/healing-demystified" },
    { label: "All books and workbooks", href: "/books" },
  ]},
  { label: "Community", href: "/swat", children: [
    { label: "SWAT", href: "/swat" },
    { label: "SWAT TV", href: "/swat-tv" },
  ]},
  { label: "Learn", href: "/school-of-healing", children: [
    { label: "School of Healing", href: "/school-of-healing" },
    { label: "Messages", href: "/messages" },
  ]},
  { label: "Events", href: "/events" },
  { label: "Contact", href: "/contact" },
];

export const ministers = [
  { slug: "dr-val", short: "Dr Val", name: "Dr Val Oje", initial: "V",
    role: "Physician, minister and author of Healing Demystified.",
    blurb: "[Placeholder] A few lines on Dr Val's calling, his medical work and why he teaches.",
    tagline: "[Placeholder] One sentence on Dr Val's calling and ministry focus.",
    bio: [
      "[Placeholder] Dr Val's background in medicine, how he came into ministry, and the milestones that shaped his work.",
      "[Placeholder] How SWAT and the School of Healing began, and the thinking behind Healing Demystified.",
    ],
    focus: ["Divine healing", "Mentorship", "Teaching", "Medical ministry"] },
  { slug: "dr-uzo", short: "Dr Uzo", name: "Dr Uzo Oje", initial: "U",
    role: "Physician, minister and mentor.",
    blurb: "[Placeholder] A few lines on Dr Uzo's calling, her mentoring community and her writing.",
    tagline: "[Placeholder] One sentence on Dr Uzo's calling and ministry focus.",
    bio: [
      "[Placeholder] Dr Uzo's background in medicine, her calling into ministry, and the milestones that shaped her work.",
      "[Placeholder] Her mentoring and teaching community, and the book she has written.",
    ],
    focus: ["Mentorship", "Teaching", "Medical ministry"] },
];

export const books = [
  { slug: "healing-demystified", title: "Healing Demystified", author: "dr-val", authorName: "Dr Val Oje",
    blurb: "[Placeholder] Back-cover description of the book and who it is for. Includes an interactive workbook.",
    from: "#1b3558", to: "#0a1728" },
  { slug: "dr-uzo-book", title: "[Dr Uzo's book]", author: "dr-uzo", authorName: "Dr Uzo Oje",
    blurb: "[Placeholder] Back-cover description of the book and who it is for.",
    from: "#3f4f46", to: "#16201b" },
];

export const chapters = [
  { n: 1, title: "[Chapter title]", done: true },
  { n: 2, title: "[Chapter title]", done: true },
  { n: 3, title: "[Chapter title]", done: true },
  { n: 4, title: "[Chapter title]", done: true },
  { n: 5, title: "[Chapter title]", done: false },
];

export const events = [
  { day: "14", month: "Dec", title: "[Placeholder] Winter Healing Conference", where: "Lagos, Nigeria, in person", who: "Dr Val" },
  { day: "21", month: "Dec", title: "[Placeholder] Women of Purpose Retreat", where: "Online, livestreamed", who: "Dr Uzo" },
  { day: "04", month: "Jan", title: "[Placeholder] SWAT New Year Prayer Summit", where: "Telegram and SWAT TV", who: "SWAT" },
];

export const learnPoints = [
  "[Placeholder] What the reader will understand by the end of the book",
  "[Placeholder] A practical skill or habit the book builds",
  "[Placeholder] The change the workbook helps the reader make",
];

export const formats = [
  { name: "Physical copy", text: "[Placeholder] Shipped to your door. Link to store or partner." },
  { name: "Digital edition", text: "[Placeholder] Instant access on any device. Link to checkout." },
  { name: "Online workbook", text: "Guided exercises for every chapter, with your progress saved." },
];

export const videos = [
  { title: "[Placeholder] Sunday teaching", speaker: "Dr Val", kind: "Recording", date: "Nov 2026" },
  { title: "[Placeholder] Women of Purpose live session", speaker: "Dr Uzo", kind: "Live", date: "21 Dec" },
  { title: "[Placeholder] Prayer and healing night", speaker: "Dr Val", kind: "Recording", date: "Oct 2026" },
  { title: "[Placeholder] Guest minister conversation", speaker: "Guest", kind: "Recording", date: "Oct 2026" },
  { title: "[Placeholder] Mentoring Q and A", speaker: "Dr Uzo", kind: "Recording", date: "Sep 2026" },
  { title: "[Placeholder] SWAT New Year Prayer Summit", speaker: "SWAT", kind: "Live", date: "4 Jan" },
];

export const messages = [
  { title: "[Placeholder] Healing begins with understanding", speaker: "Dr Val", topic: "Healing", date: "Nov 2026" },
  { title: "[Placeholder] Walking through a season of waiting", speaker: "Dr Uzo", topic: "Faith", date: "Nov 2026" },
  { title: "[Placeholder] The physician and the prayer", speaker: "Dr Val", topic: "Medicine and ministry", date: "Oct 2026" },
  { title: "[Placeholder] Building a mentoring circle", speaker: "Dr Uzo", topic: "Mentorship", date: "Oct 2026" },
  { title: "[Placeholder] A guest word on restoration", speaker: "Guest", topic: "Healing", date: "Sep 2026" },
];

export const modules = [
  { title: "[Module title]", text: "[Placeholder] What this part of the training covers and what students will be able to do afterwards." },
  { title: "[Module title]", text: "[Placeholder] What this part of the training covers and what students will be able to do afterwards." },
  { title: "[Module title]", text: "[Placeholder] What this part of the training covers and what students will be able to do afterwards." },
  { title: "[Module title]", text: "[Placeholder] What this part of the training covers and what students will be able to do afterwards." },
];

// Placeholder pricing. Replace with real prices and currency (or load from your backend).
export const currency = "$";
export const prices: Record<string, number> = { "healing-demystified": 15, "dr-uzo-book": 12 };
export const money = (n: number) => `${currency}${n.toFixed(2)}`;
