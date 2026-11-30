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
  { slug: "dr-val", name: "Dr Val Oje", initial: "V",
    role: "Physician, minister and author of Healing Demystified.",
    blurb: "[Placeholder] A few lines on Dr Val's calling, his medical work and why he teaches." },
  { slug: "dr-uzo", name: "Dr Uzo Oje", initial: "U",
    role: "Physician, minister and mentor.",
    blurb: "[Placeholder] A few lines on Dr Uzo's calling, her mentoring community and her writing." },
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
