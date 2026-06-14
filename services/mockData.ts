import { Movie, Actor, Article, MovieCredits, MovieVideo, Genre } from "@/types";

export const MOCK_GENRES: Genre[] = [
  { id: 28, name: "Action" },
  { id: 12, name: "Adventure" },
  { id: 53, name: "Thriller" },
  { id: 27, name: "Horror" },
  { id: 18, name: "Drama" },
  { id: 878, name: "Sci-Fi" },
  { id: 10749, name: "Romance" },
  { id: 16, name: "Animation" }
];

export const MOCK_MOVIES: Movie[] = [
  {
    id: 948713,
    title: "Dune: Part Two",
    overview: "Follow the mythic journey of Paul Atreides as he unites with Chani and the Fremen while on a path of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the known universe, he endeavors to prevent a terrible future only he can foresee.",
    poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=1200",
    release_date: "2024-03-01",
    vote_average: 8.3,
    vote_count: 4230,
    genre_ids: [878, 12, 18],
    runtime: 166,
    budget: 190000000,
    revenue: 712000000,
    status: "Released",
    tagline: "Long live the fighters."
  },
  {
    id: 872585,
    title: "Oppenheimer",
    overview: "The story of J. Robert Oppenheimer's role in the development of the atomic bomb during World War II, showing his life from his early academic work to his post-war hearings and political struggles.",
    poster_path: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1200",
    release_date: "2023-07-21",
    vote_average: 8.5,
    vote_count: 8900,
    genre_ids: [18, 36],
    runtime: 180,
    budget: 100000000,
    revenue: 957000000,
    status: "Released",
    tagline: "The world forever changes."
  },
  {
    id: 157336,
    title: "Interstellar",
    overview: "The adventures of a group of explorers who make use of a newly discovered wormhole to surpass the limitations on human space travel and conquer the vast distances involved in an interstellar voyage.",
    poster_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200",
    release_date: "2014-11-07",
    vote_average: 8.4,
    vote_count: 34500,
    genre_ids: [878, 18, 12],
    runtime: 169,
    budget: 165000000,
    revenue: 701729206,
    status: "Released",
    tagline: "Mankind was born on Earth. It was never meant to die here."
  },
  {
    id: 76600,
    title: "Everything Everywhere All at Once",
    overview: "An aging Chinese immigrant is swept up in an insane adventure, where she alone can save the world by exploring other universes connecting with the lives she could have led.",
    poster_path: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?q=80&w=1200",
    release_date: "2022-03-24",
    vote_average: 7.8,
    vote_count: 6500,
    genre_ids: [28, 878, 35],
    runtime: 139,
    budget: 25000000,
    revenue: 143000000,
    status: "Released",
    tagline: "The universe is so much bigger than you realize."
  },
  {
    id: 569094,
    title: "Spider-Man: Across the Spider-Verse",
    overview: "After reuniting with Gwen Stacy, Brooklyn's full-time, friendly neighborhood Spider-Man is catapulted across the Multiverse, where he encounters the Spider-Society, a team of Spider-People charged with protecting its very existence. But when the heroes clash on how to handle a new threat, Miles finds himself pitted against the other Spiders.",
    poster_path: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200",
    release_date: "2023-06-02",
    vote_average: 8.4,
    vote_count: 6200,
    genre_ids: [16, 28, 12, 878],
    runtime: 140,
    budget: 100000000,
    revenue: 690500000,
    status: "Released",
    tagline: "It's how you wear the mask."
  },
  {
    id: 27205,
    title: "Inception",
    overview: "Cobb, a skilled thief who is the absolute best in the dangerous art of extraction, steals valuable secrets from deep within the subconscious during the dream state, when the mind is at its most vulnerable. Cobb's rare ability has made him a coveted player in this treacherous new world of corporate espionage, but it has also made him an international fugitive.",
    poster_path: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=1200",
    release_date: "2010-07-16",
    vote_average: 8.4,
    vote_count: 35700,
    genre_ids: [28, 878, 12, 53],
    runtime: 148,
    budget: 160000000,
    revenue: 836836967,
    status: "Released",
    tagline: "Your mind is the scene of the crime."
  },
  {
    id: 155,
    title: "The Dark Knight",
    overview: "Batman raises the stakes in his war on crime. With the help of Lt. Jim Gordon and District Attorney Harvey Dent, Batman sets out to dismantle the remaining criminal organizations that plague the streets. The partnership proves to be effective, but they soon find themselves prey to a reign of chaos unleashed by a rising criminal mastermind known to the terrified citizens of Gotham as the Joker.",
    poster_path: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=1200",
    release_date: "2008-07-18",
    vote_average: 8.5,
    vote_count: 31900,
    genre_ids: [18, 28, 53],
    runtime: 152,
    budget: 185000000,
    revenue: 1004558444,
    status: "Released",
    tagline: "Why So Serious?"
  },
  {
    id: 496243,
    title: "Parasite",
    overview: "All unemployed, Ki-taek's family takes peculiar interest in the wealthy and glamorous Parks for their livelihood until they get entangled in an unexpected incident.",
    poster_path: "https://images.unsplash.com/photo-1594909122845-11baa439b7bf?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?q=80&w=1200",
    release_date: "2019-05-30",
    vote_average: 8.5,
    vote_count: 17500,
    genre_ids: [35, 18, 53],
    runtime: 132,
    budget: 11400000,
    revenue: 263000000,
    status: "Released",
    tagline: "Act like you own the place."
  },
  {
    id: 313369,
    title: "La La Land",
    overview: "Mia, an aspiring actress, serves lattes to movie stars in between auditions and Sebastian, a jazz musician, scrapes by playing cocktail party gigs in dingy bars, but as success mounts they are faced with decisions that begin to fray the fragile fabric of their love affair, and the dreams they worked so hard to maintain in each other threaten to rip them apart.",
    poster_path: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1200",
    release_date: "2016-12-09",
    vote_average: 7.9,
    vote_count: 16100,
    genre_ids: [35, 18, 10749],
    runtime: 128,
    budget: 30000000,
    revenue: 447407695,
    status: "Released",
    tagline: "Here's to the fools who dream."
  },
  {
    id: 129,
    title: "Spirited Away",
    overview: "A young girl, Chihiro, becomes trapped in a strange new world of spirits. When her parents undergo a mysterious transformation, she must call upon the courage she never knew she had to free her family.",
    poster_path: "https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=600",
    backdrop_path: "https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=1200",
    release_date: "2001-07-20",
    vote_average: 8.5,
    vote_count: 15800,
    genre_ids: [16, 12, 14],
    runtime: 125,
    budget: 19000000,
    revenue: 395800000,
    status: "Released",
    tagline: "Nothing that happens is ever forgotten, even if you can't remember it."
  }
];

export const MOCK_ACTORS: Actor[] = [
  {
    id: 1190668,
    name: "Timothée Chalamet",
    profile_path: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300",
    known_for_department: "Acting",
    known_for: [
      { id: 948713, title: "Dune: Part Two", poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600", media_type: "movie" },
      { id: 157336, title: "Interstellar", poster_path: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=600", media_type: "movie" }
    ]
  },
  {
    id: 2037,
    name: "Cillian Murphy",
    profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300",
    known_for_department: "Acting",
    known_for: [
      { id: 872585, title: "Oppenheimer", poster_path: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600", media_type: "movie" },
      { id: 155, title: "The Dark Knight", poster_path: "https://images.unsplash.com/photo-1531259683007-016a7b628fc3?q=80&w=600", media_type: "movie" },
      { id: 27205, title: "Inception", poster_path: "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?q=80&w=600", media_type: "movie" }
    ]
  },
  {
    id: 224513,
    name: "Florence Pugh",
    profile_path: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300",
    known_for_department: "Acting",
    known_for: [
      { id: 948713, title: "Dune: Part Two", poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600", media_type: "movie" },
      { id: 872585, title: "Oppenheimer", poster_path: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600", media_type: "movie" }
    ]
  },
  {
    id: 505710,
    name: "Zendaya",
    profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300",
    known_for_department: "Acting",
    known_for: [
      { id: 948713, title: "Dune: Part Two", poster_path: "https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600", media_type: "movie" },
      { id: 569094, title: "Spider-Man: Across the Spider-Verse", poster_path: "https://images.unsplash.com/photo-1635805737707-575885ab0820?q=80&w=600", media_type: "movie" }
    ]
  },
  {
    id: 11288,
    name: "Robert Downey Jr.",
    profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300",
    known_for_department: "Acting",
    known_for: [
      { id: 872585, title: "Oppenheimer", poster_path: "https://images.unsplash.com/photo-1440404653325-ab127d49abc1?q=80&w=600", media_type: "movie" }
    ]
  }
];

export const MOCK_CREDITS: Record<number, MovieCredits> = {
  948713: {
    cast: [
      { id: 1190668, name: "Timothée Chalamet", character: "Paul Atreides", profile_path: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300", known_for_department: "Acting" },
      { id: 505710, name: "Zendaya", character: "Chani", profile_path: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300", known_for_department: "Acting" },
      { id: 224513, name: "Florence Pugh", character: "Princess Irulan", profile_path: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300", known_for_department: "Acting" },
      { id: 85, name: "Austin Butler", character: "Feyd-Rautha Harkonnen", profile_path: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=300", known_for_department: "Acting" }
    ],
    crew: [
      { id: 2724, name: "Denis Villeneuve", job: "Director", department: "Directing", profile_path: null },
      { id: 1374241, name: "Greig Fraser", job: "Director of Photography", department: "Camera", profile_path: null },
      { id: 947, name: "Hans Zimmer", job: "Original Music Composer", department: "Sound", profile_path: null }
    ]
  },
  872585: {
    cast: [
      { id: 2037, name: "Cillian Murphy", character: "J. Robert Oppenheimer", profile_path: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300", known_for_department: "Acting" },
      { id: 11288, name: "Robert Downey Jr.", character: "Lewis Strauss", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300", known_for_department: "Acting" },
      { id: 5081, name: "Emily Blunt", character: "Kitty Oppenheimer", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300", known_for_department: "Acting" },
      { id: 18277, name: "Matt Damon", character: "Leslie Groves", profile_path: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=300", known_for_department: "Acting" }
    ],
    crew: [
      { id: 525, name: "Christopher Nolan", job: "Director", department: "Directing", profile_path: null },
      { id: 525, name: "Christopher Nolan", job: "Writer", department: "Writing", profile_path: null },
      { id: 947, name: "Ludwig Göransson", job: "Original Music Composer", department: "Sound", profile_path: null }
    ]
  },
  157336: {
    cast: [
      { id: 10297, name: "Matthew McConaughey", character: "Cooper", profile_path: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300", known_for_department: "Acting" },
      { id: 1813, name: "Anne Hathaway", character: "Brand", profile_path: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=300", known_for_department: "Acting" },
      { id: 3896, name: "Jessica Chastain", character: "Murph", profile_path: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300", known_for_department: "Acting" },
      { id: 1190668, name: "Timothée Chalamet", character: "Young Tom", profile_path: "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?q=80&w=300", known_for_department: "Acting" }
    ],
    crew: [
      { id: 525, name: "Christopher Nolan", job: "Director", department: "Directing", profile_path: null },
      { id: 947, name: "Hans Zimmer", job: "Original Music Composer", department: "Sound", profile_path: null }
    ]
  }
};

export const MOCK_VIDEOS: Record<number, MovieVideo[]> = {
  948713: [
    { id: "1", key: "Way9DexNyUA", name: "Dune: Part Two | Official Trailer 3", site: "YouTube", type: "Trailer", official: true }
  ],
  872585: [
    { id: "1", key: "uYPbbEGQyec", name: "Oppenheimer | Official Trailer", site: "YouTube", type: "Trailer", official: true }
  ],
  157336: [
    { id: "1", key: "zSWdZVtXT7E", name: "Interstellar - Trailer", site: "YouTube", type: "Trailer", official: true }
  ],
  76600: [
    { id: "1", key: "wxN1T1uxQ2g", name: "Everything Everywhere All At Once - Official Trailer", site: "YouTube", type: "Trailer", official: true }
  ],
  569094: [
    { id: "1", key: "cqGjhVJWtEg", name: "Spider-Man: Across the Spider-Verse - Official Trailer", site: "YouTube", type: "Trailer", official: true }
  ]
};

export const MOCK_ARTICLES: Article[] = [
  {
    slug: "dune-part-two-review",
    title: "Dune: Part Two - A Cinematic Triumph of Scale and Sound",
    excerpt: "Denis Villeneuve's sci-fi epic returns to the desert sands of Arrakis, delivering an auditory and visual masterpiece that redefines what modern blockbusters can achieve.",
    content: `# Dune: Part Two — A Cinematic Triumph of Scale and Sound

### The Return to Arrakis
Denis Villeneuve's *Dune: Part Two* picks up exactly where its predecessor left off, thrusting audiences back into the brutal, sun-scorched world of Arrakis with renewed purpose and extraordinary confidence. The director's vision has never felt more complete.

---

### Visual Poetry and Practical Scale
The production design is staggering. Cinematographer Greig Fraser employs anamorphic lenses and IMAX photography to capture the immensity of the desert world, making every frame feel like a painting. The Harkonnen sequences, shot in stark black-and-white, create a truly alien aesthetic.

> "The battle sequences are choreographed with a rhythmic intensity that feels both chaotic and deliberately poetic."

The sandworm riding sequence alone is worth the price of admission — a masterclass in spectacle filmmaking that grounds its digital effects in tactile, practical reality.

---

### Character and Performance
Timothée Chalamet commands the screen with a quiet intensity that slowly erupts into messianic fury. Zendaya's Chani evolves from an observer to the film's moral conscience. Austin Butler is chillingly effective as the villainous Feyd-Rautha.

---

### The Verdict
**Dune: Part Two** is a rare blockbuster that trusts its audience with complexity. Hans Zimmer's score pulses like a living organism beneath every frame.

**PeaceVerse Rating: 5 / 5 Stars**`,
    coverImage: "https://images.unsplash.com/photo-1547483238-f400e65ccd56?q=80&w=1200",
    author: {
      name: "Arthur Pendelton",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150"
    },
    date: "2024-03-05",
    readingTime: "6 min read",
    movieId: 948713,
    category: "Sci-Fi"
  },
  {
    slug: "oppenheimer-cinematic-masterpiece",
    title: "Oppenheimer: The Dark Complexity of the Atomic Age",
    excerpt: "Christopher Nolan's biographical masterpiece is a tense, claustrophobic exploration of J. Robert Oppenheimer's life, showing the devastating weight of scientific progress.",
    content: `# Oppenheimer: The Dark Complexity of the Atomic Age

### A Mind Under Siege
Christopher Nolan's *Oppenheimer* is not a comfortable film. It places you inside the fractured mind of J. Robert Oppenheimer — a man brilliant enough to split the atom and haunted enough to regret it.

---

### Non-Linear Mastery
Nolan's signature non-linear storytelling is deployed here with surgical precision. The intercutting between the Trinity test, the security hearing, and the political machinations of Lewis Strauss creates mounting tension that never dissipates.

> "Nolan shoots the Trinity detonation with a silence that is more terrifying than any sound effect could be."

Cillian Murphy's performance is career-defining. His eyes carry the weight of a man who understands exactly what he has unleashed upon the world.

---

### Robert Downey Jr.'s Comeback
Lewis Strauss, played by Robert Downey Jr., is the film's true antagonist — a petty, jealous bureaucrat who dismantles a genius out of wounded pride. It's the finest work of Downey's career.

---

### The Verdict
*Oppenheimer* is the rare three-hour film that feels too short. It is a monument of American cinema.

**PeaceVerse Rating: 5 / 5 Stars**`,
    coverImage: "https://images.unsplash.com/photo-1461360370896-922624d12aa1?q=80&w=1200",
    author: {
      name: "Clara Vance",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150"
    },
    date: "2023-07-25",
    readingTime: "8 min read",
    movieId: 872585,
    category: "Drama"
  },
  {
    slug: "interstellar-time-gravity-love",
    title: "Interstellar: Exploring the Gravity of Love and Time",
    excerpt: "Ten years later, Christopher Nolan's space-time odyssey stands tall as one of the most emotional and scientifically grounded science-fiction epics ever put to film.",
    content: `# Interstellar: Exploring the Gravity of Love and Time

### A Decade in the Stars
A decade after its release, *Interstellar* remains one of the most audacious science-fiction films ever made — a film that dares to suggest that love itself might be a physical force capable of transcending spacetime.

---

### Science as Poetry
Theoretical physicist Kip Thorne served as scientific consultant, resulting in depictions of black holes and time dilation that hold up to scientific scrutiny. The Gargantua sequence remains one of the most beautiful visual effects achievements in cinema history.

> "The ticking-clock tension of time dilation — where every hour on Miller's planet equals seven years on Earth — is almost unbearably effective."

---

### Hans Zimmer's Organs
The pipe organ score composed by Hans Zimmer is intrinsic to the film's emotional architecture. It doesn't just accompany the images — it *is* the emotional language of the film.

Matthew McConaughey's performance in the tesseract sequence remains one of the great cinematic moments of the 2010s.

---

### The Verdict
*Interstellar* rewards patience with profound emotional resonance. It is cinema operating at the outer boundary of what the medium can achieve.

**PeaceVerse Rating: 4.5 / 5 Stars**`,
    coverImage: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=1200",
    author: {
      name: "Marcus Thorne",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150"
    },
    date: "2024-01-15",
    readingTime: "5 min read",
    movieId: 157336,
    category: "Sci-Fi"
  },
  {
    slug: "everything-everywhere-all-at-once-explained",
    title: "Chaos, Love, and Laundry: The Multiverse Masterpiece Explained",
    excerpt: "How a genre-bending film about tax audits and hotdog hands managed to sweep the Oscars and deliver the most profound emotional message of the decade.",
    content: `# Chaos, Love, and Laundry: The Multiverse Masterpiece Explained

### A Film About Everything
*Everything Everywhere All at Once* begins as a movie about a Chinese-American immigrant struggling with a tax audit and ends as a meditation on nihilism, generational trauma, and the radical act of choosing love in a meaningless universe.

---

### The Daniels' Anarchic Vision
Directors Daniel Kwan and Daniel Scheinert — "the Daniels" — create a visual language that is entirely their own. The film's rapid-fire editing, absurdist imagery, and tonal whiplash feel chaotic but are meticulously controlled.

> "The film argues that the very randomness and chaos of existence is what makes each small act of connection miraculous."

Michelle Yeoh gives the performance of a lifetime, conveying confusion, grief, love, and rage within a single scene.

---

### Why It Won Everything
The film's sweep of the 2023 Academy Awards — including Best Picture and Best Director — was a validation of risk-taking in mainstream cinema. It proves that the most personal stories can also be the most universal.

---

### The Verdict
An overwhelming, exhausting, tender masterpiece. Watch it twice.

**PeaceVerse Rating: 5 / 5 Stars**`,
    coverImage: "https://images.unsplash.com/photo-1500964757637-c85e8a162699?q=80&w=1200",
    author: {
      name: "Arthur Pendelton",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=150"
    },
    date: "2022-04-10",
    readingTime: "7 min read",
    movieId: 76600,
    category: "Action"
  },
  {
    slug: "spider-man-across-the-spider-verse-visual-triumph",
    title: "Across the Spider-Verse: A Symphony of Animated Styles",
    excerpt: "Diving deep into the groundbreaking, boundary-pushing artistic animation of the Spider-Verse sequel that leaves traditional CGI animation far in the dust.",
    content: `# Across the Spider-Verse: A Symphony of Animated Styles

### Animation Reimagined
*Spider-Man: Across the Spider-Verse* is not just the best animated film in years — it is one of the boldest artistic achievements in recent cinema, animated or otherwise. Sony's animation team has fundamentally reimagined what hand-drawn and computer animation can accomplish together.

---

### Each Universe, Its Own Style
The film's most radical achievement is its visual pluralism. Each Spider-universe has its own distinct artistic style — Gwen Stacy's world uses watercolor washes, the Spot dimension is rendered in crude scribbles, Mumbai's Spider-Man inhabits a Bollywood-influenced realm of bold primary colors.

> "The film treats animation not as a medium for making things look 'real' but as a pure artistic language."

Every frame is dense with visual information — background gags, Easter eggs, and stylistic flourishes reward repeated viewing on pause.

---

### Miles Morales Grows Up
The film deepens Miles Morales as a character in ways that feel genuinely emotionally sophisticated. His conflict with Miguel O'Hara raises real questions about fate, sacrifice, and the cost of heroism.

---

### The Verdict
A breathtaking visual experience and emotionally resonant story. The cliffhanger ending is almost cruel.

**PeaceVerse Rating: 5 / 5 Stars**`,
    coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=1200",
    author: {
      name: "Clara Vance",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150"
    },
    date: "2023-06-08",
    readingTime: "5 min read",
    movieId: 569094,
    category: "Animation"
  }
];
