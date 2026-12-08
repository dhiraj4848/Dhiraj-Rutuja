// Edit everything about the invite here. All values below come from the printed card.

export type Moment = { src: string; caption: string };
export type ScheduleItem = { time: string; title: string; note?: string };
export type Person = {
  honorific: string;   // "Mr." / "Ms."
  name: string;
  lineage: string[];   // family lines, in the order they should appear
  place: string;       // native place / address line
};

export const invite = {
  // Top invocation line on the card.
  invocation: "॥ Shri Ganeshay Namah ॥",
  // Monogram shown in the loader splash and hero.
  monogram: "DR",

  // Short names (used across hero, loader, footer, page title).
  groom: "Dhiraj",
  bride: "Rutuja",
  connector: "and",

  // Formal invitation line from the card.
  blessing:
    "With the blessings of the Almighty and our elders, we cordially invite you and your family to the wedding of",

  // Full family details for the invitation section.
  groomDetails: {
    honorific: "Mr.",
    name: "Dhiraj",
    lineage: [
      "Grandson of Late Kisan Laxman Pawar and",
      "eldest son of Shri. Somnath Kisan Pawar",
    ],
    place: "Vedapur (Manjarwadi), Tal. Khatav, Dist. Satara",
  } as Person,

  brideDetails: {
    honorific: "Ms.",
    name: "Rutuja",
    lineage: [
      "Granddaughter of Late Janardan Baburao Bodhe (Inamdar) and",
      "daughter of Shri. Tukaram Janardan Bodhe (Inamdar)",
    ],
    place: "Dughi, Tal. Koregaon, Dist. Satara",
  } as Person,

  // Wedding start, with timezone offset: drives the countdown.
  dateISO: "2027-01-02T14:25:00+05:30",
  date: { month: "JAN", day: "2", year: "2027", weekday: "Saturday" },
  dateLong: "Saturday, 2nd January 2027",
  time: "2:25 PM",

  // Welcome message shown over page 2. The tail renders on its own last line.
  welcome:
    "Your presence is a cherished part of our celebration. Join us as we gather with love, laughter and blessings to celebrate",
  welcomeTail: "the beginning of our beautiful journey.",

  venue: {
    name: "Radheshyam Mangal Karyalay",
    address: ["Koregaon", "Dist. Satara", "Maharashtra"],
    mapsUrl: "https://maps.google.com/?q=Radheshyam+Mangal+Karyalay+Koregaon+Satara",
    // Scan-for-directions QR shown on the venue page.
    qrImage: "/asset/LocationQr.jpeg" as string | null,
  },

  // Put your photos in /public/photos. A soft placeholder shows until they exist.
  moments: [
    { src: "/photos/1.jpg", caption: "Where it all began" },
    { src: "/photos/2.jpg", caption: "Two hearts, one story" },
    { src: "/photos/3.jpg", caption: "Forever starts here" },
    { src: "/photos/4.jpg", caption: "Together, always" },
    { src: "/photos/5.jpeg", caption: "Our favourite moment" },
  ] as Moment[],

  // The three functions from the card, in chronological order.
  schedule: [
    { time: "Jan 2 · 8:30 AM", title: "Engagement", note: "Wedding hall" },
    { time: "Jan 2 · 11:20 AM", title: "Haldi", note: "Wedding hall" },
    { time: "Jan 2 · 2:25 PM", title: "Wedding", note: "Radheshyam Mangal Karyalay" },
  ] as ScheduleItem[],

  // Closing lines from the card.
  closing: "Your presence and blessings will make the occasion complete.",
  family: "The Pawar Family",
};
