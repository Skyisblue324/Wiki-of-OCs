/* ==========================================================
   YOUR CONTENT — the only file you need to edit.
   ========================================================== */

/* 1. SITE SETTINGS (leave "" to hide an item) */
const WIKI = {
  title: "Skye's Wiki",
  tagline: "Meet Skye & friends here, with their lore too.",
  logo: "img/logo.png", // square image, ~64x64 or larger. "" = no logo
  banner: "img/temp_banner.jpg", // wide image for the home hero, e.g. "img/banner.jpg" (about 1920x1080, darker images read best)
  featured: "", // character id to feature on home. "" = random each visit
  subscribeUrl: "", // link to your newsletter/Discord/RSS. "" = no button
  // Optional "not found" page (off by default, uncomment to change):
  // notFoundImage: "img/404.png", // shown centered, message goes below it
  // notFoundMessage: "This page wandered off.",
};

/* 2. UPDATES — newest date shows in the home banner.
   Copy a line, change it, done. link is optional: leave it out for a plain
   info card. new: true adds a "New" label (remove it when it gets old). */
const UPDATES = [
  {
    date: "2026-10-07",
    tag: "New",
    title: "The wiki is open",
    text: "Ten characters are documented so far, with more on the way.",
    link: "#/characters",
  },
  {
    date: "2026-12-11",
    tag: "Secret",
    title: "Something goes hidden...",
    text: "I wonder where? What kind of secret am I hiding for?",
    link: "#/depth",
  },
  // {
  //   date: "2026-12-14",
  //   tag: "Character",
  //   title: "Edda Lorne is missing",
  //   text: "Her page now lists everything known about her disappearance.",
  //   link: "#/c/edda-lorne",
  // },
];

/* 3. CATEGORIES — how each character came to be (name: colour) */
const CATEGORIES = {
  Nature: "#80EF80",
  Galactic: "#6A0DAD",
  Celestial: "#FFD200",
  Tech: "#2776EA",
};

/* 4. CHARACTERS
   Required: id (unique, lowercase, no spaces), name, title, category, status, summary
   Optional: image, tags, info, sections, relations, special, alter

   info     = any "Label: value" pairs; they all appear in the infobox.
   sections = any number, any heading. Each can use any of:
              text: "one paragraph"  or  ["para 1", "para 2"]
              list: ["bullet", "bullet"]
              quote: "…", by: "who said it"
              timeline: [["When", "What happened"], ...]
   special  = true gives the portrait a slow, subtle shimmering border.
   new      = true shows a "New" label on the character. Delete it later.
   alter    = an alter ego. Adds a switch on the character page; only one
              form is shown at a time. Whatever you put inside replaces the
              main form's value, anything you leave out is inherited.
              Example (put it inside the character, after "relations"):
                alter: {
                  label: "Short switch label",   // optional, defaults to name
                  name: "Alter Name", title: "Alter Title",
                  image: "img/alter.png", summary: "...",
                  info: { Role: "...", Age: "..." },
                  sections: [{ h: "Personality", text: "..." }],
                },
   Write [[other-id]] inside any text to link to that character. */
/* 
// ===== ALTER EGO EXAMPLE 2: MINIMAL VERSION ==================
    // You do not have to rewrite everything. Here only name, title
    // and summary change. Image, infobox, sections, relations and tags
    // are all inherited from Edda above.
    alter: {
      name: "Ed",
      title: "The Street Mapper",
      summary: "Edda's casual side, sketching alleyways for fun.",
},
*/
const CHARACTERS = [
  {
    id: "skye-akira",
    name: "Skye Akira",
    title: "Python Programmer",
    category: "Nature",
    status: "Alive",
    image: "img/skye-akira.png",
    // tags: ["noble", "strategist", "fire"],
    info: {
      Role: "Programmer",
      Species: "Geometrians",
      Age: "19",
      Gender: "Male",
    },
    summary:
      "The main characters amongst many characters, always smile and happy.",
    sections: [
      {
        h: "Personality",
        text: "Calm and easy-going, he's so friendly.",
      },
      {
        h: "Background",
        text: "Skye came from nature and reside to the city. With his little brother, Leafy. They're working together.",
      },
      {
        h: "History",
        timeline: [
          ["2021", "First Release."],
          ["2022-2023", "Reworked, new appearance."],
          ["2024", "Improved shapes (slight 3D)."],
          ["2025-Now", "On stage: Instagram"],
        ],
      },
      // { h: "Abilities", list: ["Master tactician", "Controlled flame"] },
      {
        h: "Notable quote",
        quote: "Believe the process.",
        by: "Skye Akira",
      },
    ],
    relations: [
      { id: "leafy-soren", label: "Little Brother" },
      { id: "proto", label: "His AI Archer" },
    ],
  },
  {
    id: "leafy-soren",
    name: "Leafy Soren",
    title: "Your Local MC",
    category: "Nature",
    status: "Alive",
    image: "img/leafy-soren.png",
    // tags: ["leader", "navigator", "water"],
    info: {
      Role: "Host of your show",
      Species: "Geometrians",
      Age: "17",
      Gender: "Male",
    },
    summary:
      "Looking forward for your show! I'll attend right there as soon as possible with this microphone are ready.",
    sections: [
      {
        h: "Background",
        text: "Little brother of Skye. He capable of anything about with his microphone.",
      },
      // { h: "Personality", text: "TBA." },
    ],
    relations: [
      { id: "skye-akira", special: true, label: "Brother" },
      { id: "juno-pell", label: "Protégé" },
    ],
  },
  {
    id: "starry-galactica",
    name: "Starry Galactica",
    title: "Star Guardian",
    category: "Galactic",
    status: "Alive",
    special: true,
    image: "img/starry-galactica.jpeg",
    // tags: ["spy", "scholar"],
    info: {
      Role: "Star Guardian",
      Species: "Star, Geometrians",
      Age: "25",
      Gender: "Female",
    },
    summary: "Shine your night skies with my star! That brings hope and joy.",
    sections: [
      {
        h: "Background",
        text: "She born from the star, ofc she is cool. She can do antigravitational power and her star is main power.",
      },
    ],
    relations: [{ id: "solaris-eclipsor", label: "Her Father" }],
  },
  {
    id: "aery-celestia",
    name: "Aery Celestia",
    title: "Angel Guardian",
    category: "Celestial",
    status: "Alive",
    special: true,
    image: "img/aery-celestia.jpg",
    // tags: ["young", "scout"],
    info: {
      Role: "Leader of war above the cloud",
      Species: "Angel, Geometrians",
      Age: "27",
      Gender: "Female",
    },
    summary: "We shall protect these natures, and take care of them.",
    sections: [
      {
        h: "Background",
        text: " Ἡ προστάτις τῆς γῆς ἐξ οὐρανοῦ κατέβη. (The Protector of the Earth descended from the heavens.)",
      },
    ],
    relations: [{ id: "gabe-celestia", label: "Assistant" }],
  },
  {
    id: "proto",
    name: "P.R.O.T.O",
    title: "Archer Cat",
    category: "Tech",
    status: "Alive",
    image: "img/proto.png",
    // tags: ["rogue", "trader"],
    info: {
      Role: "Archer",
      Species: "Robot",
      Age: "12",
      Gender: "???",
    },
    summary: "My bow is ready! Let's take some aim.",
    sections: [
      {
        h: "Background",
        text: "P.R.O.T.O (Perfect Ranged Operative Terrible Organizer) are Skye's invention. It supposed to be everyday AI Assistant but somehow it's only good at archery, not were as it designed.",
      },
    ],
    relations: [{ id: "skye-akira", label: "Its inventor" }],
  },
  {
    id: "gabe-celestia",
    name: "Gabe Celestia",
    title: "Angel Messenger",
    category: "Celestial",
    status: "Alive",
    special: true,
    image: "img/gabe-celestia.png",
    // tags: ["mystic", "priest"],
    info: {
      Role: "Messenger",
      Species: "Angel, Geometrians",
      Age: "28",
      Gender: "Male",
    },
    summary: "Everyone! Shall not worries, we have something for you!",
    sections: [
      {
        h: "Background",
        text: " Ὁ ἀγγελιοφόρος ἐξ οὐρανοῦ τὸ μήνυμα τῷ κόσμῳ ἤνεγκεν. (The messenger from heaven brought the message to the world.)",
        // h: "Abilities",
        // list: ["Speaks with the recently deceased (allegedly)"],
      },
    ],
    relations: [{ id: "aery-celestia", label: "His Bestie" }],
  },
  {
    id: "iris",
    name: "Iris Vance",
    title: "The Bounty Agent",
    category: "Tech",
    status: "Alive",
    image: "img/iris.png",
    // tags: ["hunter", "veteran"],
    info: {
      Role: "Bounty Hunter Agent",
      Species: "Geometrians",
      Age: "25",
      Gender: "Female",
    },
    summary: "Let's take a mission and aim at the target.",
    sections: [
      {
        h: "Background",
        text: "Born with one eye blind, nevertheless she still resilient, agile, and responsible for her duty while retains her professionalism.",
      },
    ],
    relations: [{ id: "kyle", label: "BF?" }],

    // ===== ALTER EGO EXAMPLE 1: FULL VERSION =====================
    // HOW TO: copy this whole "alter: { ... }" block and paste it
    // inside any character, after their last field. Keep the comma
    // after the closing brace. That is all: a switch button then
    // appears on that character's page automatically.
    // Rules: a field you write here REPLACES the main one. A field
    // you leave out is INHERITED from the main form (above).
    alter: {
      label: "", // text on the switch button (optional, defaults to name)
      name: "Viola Hex", // replaces the main name
      title: "The Bravery Agent", // replaces the title
      image: "img/viola-hex.jpeg", // e.g. "img/brann-ketter.png" (empty = inherits Bram's image)
      status: "Alive",
      summary:
        "If we can't have fun tonight, we'll do double .45 ACPs for the mission!",
      info: {
        // replaces the WHOLE infobox
        Role: "Agent",
        Species: "Geometrians",
        Age: "25",
        Gender: "Female",
      },
      sections: [
        // replaces ALL sections. Same format as normal sections
        {
          h: "Background",
          text: "She so denial about her eyepatch, also emotionally unstable (can be wild on some case), at least she still responsible about anything that her cause, right?",
        },
        // { h: "Secret", text: "Nobody knows this is [[bram-ketter]]." },
      ],
      // tags and relations are not written here, so they come from Bram
    },
  },
  {
    id: "hachi-haruki",
    name: "Hachi Haruki",
    title: "The Pilot who can't fly",
    category: "Nature",
    status: "Alive",
    image: "img/hachi-haruki.jpeg",
    // tags: ["bee", "pilot"],
    info: {
      Role: "Pilot",
      Species: "Bee, Geometrians",
      Age: "18",
      Gender: "Male",
    },
    summary: "I wish if I could fly, I really wanted for.",
    sections: [
      {
        h: "Origin of Name",
        text: "His name came from hachi「蜂」 which mean honey bee, haruki「春気」was meant to be the spirit of the spring.",
      },
      {
        h: "Background",
        text: "He is a pilot y'know. I mean we don't have budget for his expensive plane. It's like how bee like to fly, but he can't.",
      },
    ],
    relations: [{ id: "axo", label: "Animal Friend" }],
  },
  {
    id: "dan-cobalt",
    name: "Dan Cobalt",
    title: "Duelist/Artist",
    category: "Nature",
    status: "Alive",
    image: "img/dan-cobalt.png",
    // tags: ["", "tragic"],
    info: {
      Role: "Artists",
      Species: "Geometrians",
      Age: "21",
      Gender: "Male",
    },
    summary:
      "I was a painter but now with the rapier I got, I'm also a duelist!",
    sections: [
      {
        h: "Background",
        text: "He is justice man with his sword. Any evil fear of his charisma.",
      },
    ],
    relations: [{ id: "creator", label: "Unknown" }],
  },
  {
    id: "axo",
    name: "Axo the Adventurer",
    title: "Adventurer",
    category: "Nature",
    status: "Alive",
    image: "img/axo.png",
    // tags: ["child", "mystery", "fire"],
    info: {
      Role: "Adventurer",
      Species: "Axolotl, Geometrians",
      Age: "15",
      Gender: "Male",
    },
    summary: "A kid came from the sea, who trying to exploring the lands.",
    sections: [
      {
        h: "Background",
        text: "Axo bored with his sea friends. Err... I mean his friends is fishes. No wonder why nobody would talk to him.",
      },
    ],
    relations: [{ id: "hachi-haruki", label: "Friend" }],
  },
  {
    id: "creator",
    name: "Creator",
    title: "???",
    category: "Celestial",
    status: "Alive",
    image: "img/creator.png",
    special: true,
    new: true,
    // tags: ["child", "mystery", "fire"],
    info: {
      Role: "Creator",
      Species: "Unknown",
      Age: "19",
      Gender: "Male",
    },
    summary:
      "I'm writing, watching and taking care of them with their journey I wrote.",
    sections: [
      {
        h: "Background",
        text: "Αυτός έφερε τους Geometrians στη ζωή με τη δύναμή του. (He brought the Geometrians to life with his power.)",
      },
    ],
    relations: [{ id: "dan-cobalt", label: "Blessed Protector of Nature" }],
  },
  {
    id: "wizardy",
    name: "Wizardy",
    title: "Wizard Apprentice",
    category: "Nature",
    status: "Alive",
    image: "img/wizardy.jpeg",
    new: true,
    // tags: ["child", "mystery", "fire"],
    info: {
      Role: "Wizard",
      Species: "Nature",
      Age: "20",
      Gender: "Female",
    },
    summary: "You should look at my magic, they're cool.",
    sections: [
      {
        h: "Background",
        text: "Supposed to be halloween character but can be anything here.",
      },
    ],
    // relations: [{ id: "kael-voss", label: "Ward of" }],
  },
  {
    id: "kyle",
    name: "Kyle Justus",
    title: "Sniper Agent",
    category: "Tech",
    status: "Alive",
    image: "img/kyle.jpeg",
    new: true,
    // tags: ["child", "mystery", "fire"],
    info: {
      Role: "Sniper Assasin",
      Species: "Tech",
      Age: "24",
      Gender: "Male",
    },
    summary: "Snipe down the target.",
    sections: [
      {
        h: "Background",
        text: "He is an assassin, with sniper. He can command any of his sniper folks.",
      },
    ],
    relations: [{ id: "iris", label: "GF?" }],
  },
  {
    id: "solaris-eclipsor",
    name: "Solaris Eclipsor",
    title: "Eclipse Guardian",
    category: "Galactic",
    status: "Alive",
    image: "img/solaris-eclipsor.jpeg",
    special: true,
    new: true,
    // tags: ["child", "mystery", "fire"],
    info: {
      Role: "Guardian of Eclipse",
      Species: "Galactic",
      Age: "42",
      Gender: "Male",
    },
    summary: "I am the one between the light and the darkness.",
    sections: [
      {
        h: "Background",
        text: "I shall protect the light and darkness of this universe.",
      },
    ],
    relations: [{ id: "starry-galactica", label: "His daughter" }],
  },
];

/* 5. ABOUT PAGE (the "About" tab): text on the left, image on the right.
   text  = one string per paragraph. [[character-id]] links to a character.
   links = optional buttons, e.g. { label: "GitHub", url: "https://github.com/you" } */
const ABOUT = {
  title: "About me",
  image: "img/about.jpg", // any picture. "" = a shapes placeholder
  text: [
    "Hello there, it's me the owner of Skye & Friends.",
    "I have been drawing for about 5 years (since 2022). Skye right now is the not one you see (the originals is looks not that great, I keep it myself first), it has been changed a lot over the time. I'm glad now he and his friends are improved.",
    "I'm hiding their stories by you know not being go viral, just in case when I feel ready to share about their lores!",
    "Anyways, I'm Machine Learning Practicioner (AI related topics too) also really like to draw as well.",
  ],
  links: [
    { label: "GitHub", url: "https://github.com/Skyisblue324" },
    { label: "Instagram", url: "https://www.instagram.com/skyisblueofficial/" },
  ],
};

/* 6. THE DEPTHS — seven exclusive characters, one per deadly sin.
   They are NOT in Characters, search, Random or the cast: the only way in is the
   "Descend" button at the bottom of the home page and the Characters page.
   Same fields as CHARACTERS (info, sections, relations, alter ...), plus:
     sin   = Pride, Greed, Lust, Envy, Gluttony, Wrath or Sloth (picks their motion)
     color = their colour
   Everything below is placeholder: rename and rewrite it. image: "" shows shapes. */
const DEPTHS_PAGE = {
  button: "Descend", // label of the button
  back: "Ascend", // label of the way back up
  title: "SEVEN ECHOES",
  text: "The manifestation of Skye's and other, don't worry they're not real.",
};
const DEPTHS = [
  {
    id: "pride",
    sin: "Pride",
    color: "#b78cff",
    name: "Leafy Gloria",
    title: "Sin of Pride",
    status: "Alive",
    image: "img/depths/pride.jpeg", // e.g. "img/depths/pride.png"
    summary: "He always seeks for anything for sake of his own business.",
    info: { Role: "Attention Seeker", Age: "?" },
    sections: [
      {
        h: "Personality",
        text: "He always wanted to be watched, praise, and many more.",
      },
    ],
  },
  {
    id: "greed",
    sin: "Greed",
    color: "#e0b83c",
    name: "Starry Philomathia",
    title: "Sin of Greed",
    status: "Alive",
    image: "img/depths/greed.jpeg",
    summary:
      "She really like knowledge but fanatically gone wrong, she really thirst of it.",
    info: { Role: "Gatekeeper of Knowledge", Age: "?" },
    sections: [
      {
        h: "Personality",
        text: "She really hate when someone know her knowledge.",
      },
    ],
  },
  {
    id: "lust",
    sin: "Lust",
    color: "#ff5d9e",
    name: "Hachi Iroke",
    title: "Sin of Lust",
    status: "Alive",
    image: "img/depths/lust.jpeg",
    summary:
      "He is blindfolded and punished with one leg cut down, the darkness try to prevent his lust.",
    info: { Role: "Unknown", Age: "?" },
    sections: [
      {
        h: "Personality",
        text: "He do something that we shouldn't see. He'll bite you and ripping your flesh.",
      },
    ],
  },
  {
    id: "envy",
    sin: "Envy",
    color: "#46c97a",
    name: "Failed Product",
    title: "Sin of Envy",
    status: "Alive",
    image: "img/depths/envy.jpeg",
    summary:
      "It doesn't happy, it always mimicking other. It jealous to someone's success.",
    info: { Role: "Mimicker", Age: "?" },
    sections: [
      {
        h: "Personality",
        text: "It is full of failure, it is desperate, it is hateful.",
      },
    ],
  },
  {
    id: "gluttony",
    sin: "Gluttony",
    color: "#ff9a3d",
    name: "Gabe Aprosopia",
    title: "Sin of Gluttony",
    status: "Alive",
    image: "img/depths/glutton.jpeg",
    summary: "His face distorted by the darkness, he hides the truth about it.",
    info: { Role: "Unknown", Age: "?" },
    sections: [
      { h: "Personality", text: "He lurks near you and charge at you." },
    ],
  },
  {
    id: "wrath",
    sin: "Wrath",
    color: "#ff4b3e",
    name: "Aery Aichmia",
    title: "Sin of Wrath",
    status: "Alive",
    image: "img/depths/wrath.jpeg",
    summary:
      "She never calm, there is many bloods of sacrifice inside her mind.",
    info: { Role: "Temperamental Angel", Age: "?" },
    sections: [
      {
        h: "Personality",
        text: "Never get in sight of her sight. She thirst of blood.",
      },
    ],
  },
  {
    id: "other",
    sin: "All",
    color: "#6f8fb8",
    name: "Skye Agapia",
    title: "The Self",
    status: "Alive",
    image: "img/depths/self.jpeg",
    summary: "He needs a love, so long.",
    info: { Role: "Self", Age: "?" },
    sections: [
      {
        h: "Personality",
        text: "He is not real [[skye-akira]], but how does the darkness know him? He needs a love that he haven't felt before.",
      },
    ],
  },
];
