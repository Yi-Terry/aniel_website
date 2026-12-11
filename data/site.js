// All of the site's editable content lives here.

export const fisherman = {
  name: "Aniel",
  location: "Offshore · New York",
  tagline: "Chasing tuna, swapping stories, and always making one more cast.",
  photo: "/images/profile.jpg", // hero background + About photo
  photoCaption: "Yellowfin tuna, offshore NY",
  bio: [
    "By day I serve with the NYPD. On my days off, you'll find me on a boat somewhere past the horizon, waiting for the reel to scream.",
    "I started out casting off piers around the city and caught the offshore bug the first time I saw a tuna crash bait on the surface. Now I spend every spare weekend chasing yellowfin and bluefin, learning from the captains and crews who know these waters best.",
  ],
  stats: [
    { value: "NY", label: "Home waters" },
    { value: "Tuna", label: "Favorite target" },
    { value: "∞", label: '"One more cast"' },
  ],
};

// icon: instagram | tiktok | youtube | facebook
export const socials = [
  { name: "Instagram", handle: "@salty.spitoon1", url: "https://www.instagram.com/salty.spitoon1/", icon: "instagram" },
  { name: "TikTok", handle: "@yourhandle", url: "#", icon: "tiktok" },
  { name: "YouTube", handle: "Your Channel", url: "#", icon: "youtube" },
  { name: "Facebook", handle: "Your Page", url: "#", icon: "facebook" },
];

export const club = {
  heading: "Brothers & sisters on the water",
  description:
    "I'm a proud member of the NYPD fishing club, a crew of officers who trade the patrol car for a rod and reel whenever we get the chance. It's about decompressing, building friendships off the job, and passing the sport on to the next generation.",
  activities: [
    "Group charters and offshore trips",
    "Friendly tournaments and bragging rights",
    "Youth fishing days and community events",
    "Sharing tips, spots (some of them) and gear",
  ],
  url: "https://www.instagram.com/nypd_fishing_club/",
  linkLabel: "Follow @nypd_fishing_club",
};

// Use `specs` for label/value rows, or `items` for a simple bullet list.
export const gear = [
  {
    icon: "🎣",
    title: "Topwater / Popping",
    specs: [
      ["Rod", "8' heavy spinning rod, PE 5–8"],
      ["Reel", "14000-size spinning reel"],
      ["Line", "65 lb braid + 80 lb fluoro leader"],
      ["Lures", "Poppers & stickbaits"],
    ],
  },
  {
    icon: "⚓",
    title: "Jigging",
    specs: [
      ["Rod", "5'8\" conventional jigging rod"],
      ["Reel", "High-speed conventional"],
      ["Line", "80 lb braid + 100 lb fluoro"],
      ["Lures", "200–300 g speed jigs"],
    ],
  },
  {
    icon: "🌊",
    title: "Trolling / Chunking",
    specs: [
      ["Rod", "Stand-up rod with roller tip"],
      ["Reel", "2-speed lever drag"],
      ["Line", "Mono top shot over braid"],
      ["Bait", "Spreader bars, ballyhoo, butterfish"],
    ],
  },
  {
    icon: "🧰",
    title: "Always in the bag",
    items: [
      "Fighting belt & harness",
      "Gloves and pliers",
      "Polarized sunglasses",
      "Sunscreen and a dry change of clothes",
    ],
  },
];

// The first catch is shown large. Leave `image` out to show a "coming soon" card.
// `position` (optional) is a CSS object-position, e.g. "50% 30%", to tune the crop per photo.
// Add new photos to public/images/ and reference them as "/images/your-file.jpg".
export const catches = [
  {
    species: "Yellowfin Tuna",
    location: "Offshore NY",
    image: "/images/yellowfin.jpg",
    alt: "Large yellowfin tuna held across the lap on a charter boat",
    tag: "Personal best",
  },
  {
    species: "Striped Bass",
    location: "From the beach",
    image: "/images/striped-bass.jpg",
    alt: "Striped bass on the sand with a green-tube jig in its mouth, next to a spinning rod and reel",
    position: "40% 100%", // optional: object-position, to choose which part of the photo shows
  },
  {
    species: "Tautog (Tog)",
    location: "Off the rocks",
    image: "/images/tautog.jpg",
    alt: "Tautog lying on the rocks next to a spinning rod and reel",
    position: "100% 50%",
  },
  { species: "Bluefin Tuna" },
  { species: "Fluke" },
];
