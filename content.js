// THIS IS THE ONLY FILE YOU NEED TO EDIT.
// Keep the quotes and commas. A blank "" link or date stays hidden.
// Images: put the file in this folder and write its name, e.g. cover: "beyond.jpg"
const SITE = {
  artist: "rulaa",
  tagline: "Self-produced music, made in FL Studio.",

  // Your artist profile links
  profiles: {
    "Spotify": "",
    "Apple Music": "",
    "SoundCloud": "",
    "YouTube": "",
    "Instagram": ""
  },

  // The release being hyped. Set show: false to hide the section.
  upcoming: {
    show: true,
    title: "Mirror Music",
    note: "The next project is on the way. \"beyond\" is out now to hold you over.",
    date: "",        // "2027-02-14" turns on a countdown
    cover: "",
    link: "",        // pre-save link
    linkText: "Pre-save"
  },

  // Newest first. The first one gets the big spot.
  // To add a release, copy one { ... }, block and paste it at the top.
  releases: [
    {
      title: "steadfast forever",
      type: "Album, December 14, 2026",
      cover: "",
      tracks: ["mania (the destroyer)","numb","withdrawals","lifetimes","yea, i'm sorry",
               "european holiday","come home","the protector","reprise","what for (bonus)"],
      links: { "Spotify": "", "Apple Music": "", "SoundCloud": "" },
      spotifyEmbed: ""   // paste the Spotify share link here to show a player
    },
    { title: "beyond", type: "Single", cover: "", links: { "Spotify": "", "Apple Music": "" } },
    { title: "Ada Lovelace", type: "Single", cover: "", links: { "Spotify": "" } }
  ]
};
