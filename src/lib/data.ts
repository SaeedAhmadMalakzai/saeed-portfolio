import type {
  Certification,
  Education,
  NavLink,
  Profile,
  Project,
  Screenshot,
  Shelf,
  Skill,
  SocialLink,
} from "@/types";

export const profile: Profile = {
  name: "Saeed Ahmad Malakzai",
  shortName: "Saeed",
  title: "Full-Stack & Mobile Developer",
  bio: "Full-stack software developer with 5+ years of experience designing, building, and deploying production web, mobile, and desktop applications. Skilled in TypeScript/JavaScript (Next.js, React, Vue/Nuxt, Node.js), Python (Django, Flask, FastAPI), and Swift/SwiftUI. Experienced in real-time systems, payment and escrow integrations, database design, AI/LLM integration, and end-to-end deployment on Linux VPS and cloud platforms.",
  email: "samthedev@riseup.net",
  phone: "+93 7303 255 32",
  location: "Kabul, Afghanistan",
  githubUsername: "SaeedAhmadMalakzai",
};

export const navLinks: NavLink[] = [
  { href: "/#mobile", label: "Mobile" },
  { href: "/#web", label: "Web" },
  { href: "/#more", label: "More" },
  { href: "/#about", label: "About" },
  { href: "/#contact", label: "Contact" },
];

export const socialLinks: SocialLink[] = [
  { name: "GitHub", url: "https://github.com/SaeedAhmadMalakzai" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/malakzay/" },
];

export const skills: Skill[] = [
  { name: "TypeScript", category: "Languages" },
  { name: "JavaScript", category: "Languages" },
  { name: "Python", category: "Languages" },
  { name: "Swift", category: "Languages" },
  { name: "Kotlin", category: "Languages" },
  { name: "Java", category: "Languages" },
  { name: "Next.js", category: "Frontend" },
  { name: "React", category: "Frontend" },
  { name: "Vue.js / Nuxt", category: "Frontend" },
  { name: "Node.js / NestJS", category: "Backend" },
  { name: "Django / Flask / FastAPI", category: "Backend" },
  { name: "PostgreSQL / PostGIS", category: "Databases" },
  { name: "SwiftUI", category: "Mobile" },
  { name: "Jetpack Compose", category: "Mobile" },
  { name: "Docker / Linux", category: "DevOps" },
];

/** Screenshot helpers, one per capture size, so every image carries its real dimensions */
const sized = (width: number, height: number) => (src: string, alt: string): Screenshot => ({ src, alt, width, height });
const iphone = sized(600, 1304);
const android = sized(600, 1336);
/** A website at 1440 by 900 */
const desktop = sized(1440, 900);

/** Display order: mobile apps, web platforms, tools, then contributions */
export const projects: Project[] = [
  {
    slug: "24tabib",
    app: { type: "MobileApplication", operatingSystem: "Android, iOS", category: "HealthApplication" },
    title: "24Tabib — Health App for Afghanistan (Android & iOS)",
    name: "24Tabib",
    kicker: "Android · iOS · Health",
    tagline: "A health app for families in Afghanistan, in Pashto, Dari and English.",
    summary:
      "Find a doctor or hospital, see each hospital’s Ministry of Public Health grade, book a visit, reach the nearest emergency room and ask for blood donors, in Pashto, Dari and English.",
    description:
      "Health app that helps families in Afghanistan find a doctor or hospital, see each hospital's Ministry of Public Health grade, book a visit, reach the nearest emergency room and ask for blood donors, in Pashto, Dari and English. It searches 11,682 health facilities today.",
    highlights: [
      "Built native Android (Kotlin, Jetpack Compose) and iOS (SwiftUI) apps on a NestJS API with PostgreSQL and PostGIS, plus road-time routing to the nearest hospitals",
      "Designed booking on the Solar Hijri calendar, family profiles, a private health timeline and a doctor mode for confirming visits",
      "Built blood-donor requests that never reveal phone numbers: hospitals ask, nearby donors who opted in decide for themselves",
      "Added Google sign-in and private chats for blood donations and visits that keep phone numbers hidden and close on their own 24 hours later",
      "Right-to-left Pashto and Dari throughout, dark mode and large text, guarded by more than 2,300 automated tests including screenshot tests of every screen",
    ],
    image: "/images/projects/24tabib-cover-ios.jpg",
    screens: [
      iphone("/images/projects/24tabib-ios-2.1.jpg", "24Tabib home on iPhone: search, emergency room times and the next visit"),
      iphone("/images/projects/24tabib-ios-6.2.jpg", "Emergency rooms near you on a map, with the list of hospitals"),
      iphone("/images/projects/24tabib-ios-3.9.jpg", "Hospital page with its 2026 Ministry of Public Health grade"),
      iphone("/images/projects/24tabib-ios-3.1.jpg", "Find care: search and specialities"),
      iphone("/images/projects/24tabib-ios-4.4.jpg", "Visit booked, with its reference code"),
      iphone("/images/projects/24tabib-ios-7.1.jpg", "Blood Connect: find blood or become a donor"),
      iphone("/images/projects/24tabib-ios-8.3.jpg", "Private chat with a donor; phone numbers stay hidden on both sides"),
      iphone("/images/projects/24tabib-ios-10.1.jpg", "Home in Dari, right to left"),
    ],
    stage: [1, 0, 2],
    tags: ["Kotlin", "Jetpack Compose", "SwiftUI", "NestJS", "PostgreSQL", "PostGIS"],
    pageUrl: "https://24tabib.vercel.app",
    downloadUrl: "https://24tabib.vercel.app/24tabib.apk",
    downloadLabel: "Download for Android",
    status: { label: "Download · test version", tone: "download" },
    facts: [
      { label: "Platforms", value: "Android (Kotlin, Jetpack Compose) and iOS (SwiftUI)" },
      { label: "Backend", value: "NestJS API on PostgreSQL with PostGIS" },
      { label: "Scale", value: "11,682 health facilities searchable" },
    ],
    shelf: "mobile",
  },
  {
    slug: "sayhello",
    app: { type: "MobileApplication", operatingSystem: "iOS", category: "EducationalApplication" },
    title: "SayHello — Language Exchange App (iOS)",
    name: "SayHello",
    kicker: "iOS · Language exchange",
    tagline: "A language exchange app for iPhone, built around live voice rooms.",
    summary:
      "Live voice rooms, partner chats with corrections, and word games played together, in five app languages.",
    description:
      "Native iPhone app for practising languages with real people: live voice rooms, one-to-one chats and calls, partner matching, in-room word games and a daily vocabulary habit. Available in English, Arabic, Pashto, Urdu and Chinese.",
    highlights: [
      "Built live voice rooms with up to eight speakers on stage, an open audience, raise-hand requests, host tools and shareable room links over WebRTC and Socket.IO",
      "Added Pair Up partner matching (both people see the profile first and both accept), Quick Hello, chats with voice messages and translation, and voice and video calls with report and block",
      "Designed an arcade of word and reflex games played inside rooms, run by a server-authoritative Node.js game engine with ratings and weekly leagues",
      "Protected teen accounts (13+) with age bands, and shipped Sign in with Apple, Face ID lock and 450+ backend tests",
    ],
    image: "/images/projects/sayhello-cover.jpg",
    screens: [
      iphone("/images/projects/sayhello-09-welcome.jpg", "Welcome screen"),
      iphone("/images/projects/sayhello-01-speak.jpg", "Speak: live voice rooms to join"),
      iphone("/images/projects/sayhello-02-room.jpg", "Inside a live voice room: five people on stage and the chat"),
      iphone("/images/projects/sayhello-03-chats.jpg", "Chats with language partners"),
      iphone("/images/projects/sayhello-04-thread.jpg", "A chat with a correction card and a voice message"),
      iphone("/images/projects/sayhello-05-sparks.jpg", "Partner suggestions and short posts with translation"),
      iphone("/images/projects/sayhello-06-play.jpg", "Play: the daily word, quick matches and word games"),
      iphone("/images/projects/sayhello-06c-drop-four.jpg", "A Drop Four match against a partner"),
      iphone("/images/projects/sayhello-08-word-wallet.jpg", "Word Wallet: saved words with review strength"),
      iphone("/images/projects/sayhello-dark-04-thread.jpg", "Chat in dark mode"),
    ],
    stage: [1, 2, 6],
    tags: ["Swift", "SwiftUI", "SpriteKit", "WebRTC", "Socket.IO", "Node.js", "PostgreSQL"],
    pageUrl: "https://sayhello-app.vercel.app",
    status: { label: "Coming to the App Store", tone: "soon" },
    facts: [
      { label: "Platform", value: "iPhone (Swift, SwiftUI)" },
      { label: "Backend", value: "Node.js with Socket.IO and PostgreSQL" },
      { label: "App languages", value: "English, Arabic, Pashto, Urdu and Chinese" },
    ],
    shelf: "mobile",
  },
  {
    slug: "afghanistan-statistics",
    app: { type: "WebApplication", operatingSystem: "Web", category: "ReferenceApplication" },
    title: "Afghanistan Statistics and Geospatial Data — Public Statistics on a Map",
    name: "Afghanistan Statistics and Geospatial Data",
    kicker: "Web · Open data · Maps",
    tagline: "Afghanistan’s public statistics on one map, in English, Dari and Pashto.",
    summary:
      "Public statistics and maps for Afghanistan’s 34 provinces and 457 districts, from 20 publishers. Every number links back to the dataset it came from.",
    description:
      "Independent collection of Afghanistan's public statistics and maps: population, health, education, agriculture, displacement, food security and hazards for 34 provinces and 457 districts. It holds 211 statistics and 43,846 values from 44 datasets and 20 publishers, in English, Dari and Pashto. Every number on the map links back to its dataset, publisher, period and verification state. It is not a government website.",
    highlights: [
      "Built the reader's side in React and MapLibre: a data panel beside the map with a divider you can drag, a statistic picker, a page for every province and district, comparisons between places and CSV downloads",
      "Wrote the data pipeline in Python: each dataset loads on its own schedule, is checked, and is held for review when something looks wrong; every source file is archived",
      "Drew the map from my own vector tiles: boundaries, roads, rivers, health facilities, schools, markets and earthquakes over hillshade and 3D terrain",
      "Kept sensitive sites off the map with one rule that reads place names in English, Dari and Pashto: no military, police, prison or embassy locations",
      "Published it as a read-only copy on Vercel: a static page, one Python function and a database login that can only read",
      "Right-to-left Dari and Pashto throughout and keyboard access, covered by more than 900 backend tests and 72 interface tests",
    ],
    image: "/images/projects/stats.jpg",
    gallery: [
      desktop("/images/projects/stats-kabul.jpg", "Kabul province at a glance: each figure with its source and its rank among the 34 provinces"),
      desktop("/images/projects/stats-picker.jpg", "Choosing a statistic: 211 of them in 16 topics"),
      desktop("/images/projects/stats-dari.jpg", "The same map in Dari, right to left"),
      desktop("/images/projects/stats-sources.jpg", "Data sources: every dataset with its publisher, licence and last update"),
    ],
    phone: iphone("/images/projects/stats-phone.jpg", "Afghanistan Statistics and Geospatial Data on a phone: population by district, the figures under the map"),
    tags: ["React 19", "TypeScript", "MapLibre GL", "PMTiles", "FastAPI", "PostgreSQL", "PostGIS"],
    liveUrl: "https://afghanistan-statistics.vercel.app",
    status: { label: "Live", tone: "live" },
    facts: [
      { label: "Built with", value: "React 19, TypeScript and MapLibre GL on FastAPI and PostGIS" },
      { label: "Data", value: "211 statistics from 44 datasets and 20 publishers" },
      { label: "Languages", value: "English, Dari and Pashto" },
    ],
    shelf: "web",
  },
  {
    slug: "rana",
    app: { type: "WebApplication", operatingSystem: "Web", category: "ReferenceApplication" },
    title: "Rana — Afghanistan Disaster and Aid Data",
    name: "Rana",
    kicker: "Web · Disaster and aid data",
    tagline: "Disasters, needs and aid in Afghanistan, counted from public records.",
    summary:
      "Floods, earthquakes and cold in Afghanistan since 2012: the people they hit and the help recorded for them, district by district. Every figure names its source.",
    description:
      "Public record of disasters and aid in Afghanistan. It counts more than 6,900 disasters recorded since 2012, follows six emergencies, maps people in need, flood and earthquake risk and displacement for all 457 districts, and lists the funding reported for each emergency. It is built to show what is still missing after a disaster: the need, minus what organisations delivered and promised. It is a pilot that holds public records only, so today it shows the estimated need and says plainly that no deliveries are recorded yet.",
    highlights: [
      "Built the website in Next.js: a yearly chart of disasters with people killed or homes destroyed mirrored below the line, and the same figures as a map or a table",
      "Built the API in NestJS on PostgreSQL and PostGIS with hand-written SQL; it re-reads its USGS, GDACS, FTS and OCHA sources on a schedule",
      "Added pages for emergencies, provinces and districts, and a record of incidents you can choose by year, month, day or range and download as CSV",
      "Gave it its name, Rana (رڼا, “light”), a logo, and one motion idea to match: the chart draws in year by year",
      "Checked the main pages against WCAG 2.2 AA with automated accessibility tests; more than 300 interface tests and 490 API tests",
    ],
    image: "/images/projects/rana.jpg",
    fullImage: "/images/projects/rana-full.jpg",
    gallery: [
      desktop("/images/projects/rana-emergency.jpg", "One emergency: the Kunar–Nangarhar earthquake of 31 August 2025"),
      desktop("/images/projects/rana-incidents.jpg", "What was recorded, by year, month, day or any range of days"),
      desktop("/images/projects/rana-places.jpg", "Places: every province with its disasters, losses and people in need"),
      desktop("/images/projects/rana-explore.jpg", "Explore: each view answers one question from public records"),
    ],
    phone: iphone("/images/projects/rana-phone.jpg", "Rana on a phone: the totals since 2012 and the latest emergency"),
    tags: ["Next.js 16", "React 19", "TypeScript", "NestJS", "PostgreSQL", "PostGIS", "MapLibre GL"],
    liveUrl: "https://relief-ledger-afghanistan.vercel.app",
    status: { label: "Live · pilot", tone: "live" },
    facts: [
      { label: "Built with", value: "Next.js 16 and React 19 on a NestJS API" },
      { label: "Data", value: "PostgreSQL with PostGIS; public records from OCHA, USGS, IOM and others" },
      { label: "Scope", value: "Pilot with public records only" },
    ],
    shelf: "web",
  },
  {
    slug: "ai-site-builder",
    app: { type: "WebApplication", operatingSystem: "Web", category: "DeveloperApplication" },
    title: "AI Site Builder — Describe a Website, Get the Code",
    name: "AI Site Builder",
    kicker: "Web · AI tool",
    tagline: "Describe a website in plain words and get working code back.",
    summary: "Describe a website in plain words and get a working one-page site you can preview and download.",
    description:
      "Web app that turns a short brief into a working one-page website (HTML and CSS) you can preview live and download as a ZIP, streamed from free AI models.",
    highlights: [
      "Streams generation over Server-Sent Events from a serverless function, with keep-alive pings while reasoning models think",
      "Falls back across several models when one stalls or returns nothing, with a per-model time limit",
      "Live preview, code view and one-click ZIP download",
    ],
    image: "/images/projects/sitebuilder.jpg",
    tags: ["Angular 17", "TypeScript", "Vercel Functions", "SSE", "OpenRouter"],
    liveUrl: "https://sitebuilder-af.vercel.app",
    status: { label: "Live", tone: "live" },
    facts: [
      { label: "Built with", value: "Angular 17 and TypeScript" },
      { label: "Backend", value: "Vercel Functions streaming over SSE" },
      { label: "Models", value: "Free models, with fallback when one stalls" },
    ],
    shelf: "tools",
  },
  {
    slug: "calculator-android",
    app: { type: "MobileApplication", operatingSystem: "Android", category: "UtilitiesApplication" },
    title: "Calculator_Android — Scientific Calculator",
    name: "Calculator_Android",
    kicker: "Android · Utility",
    tagline: "A scientific calculator for Android with its own expression engine.",
    summary: "Scientific calculator with its own expression engine and 33 unit tests.",
    description:
      "Scientific calculator for Android with a clean dark keypad, a collapsible scientific panel and a hand-written expression engine.",
    highlights: [
      "Wrote a tokenizer and recursive-descent evaluator with operator precedence and implicit multiplication",
      "Scientific panel with trigonometry (degrees or radians), roots, powers, logarithms, factorials and constants",
      "33 unit tests on the engine, kept separate from the interface",
    ],
    image: "/images/projects/calculator-cover.jpg",
    screens: [
      android("/images/projects/calculator-01-basic.jpg", "Basic keypad with the running expression"),
      android("/images/projects/calculator-02-scientific.jpg", "Scientific panel open: sin(30) + √16 in degrees"),
      android("/images/projects/calculator-03-result.jpg", "Factorials and powers: 5! + 2^10"),
    ],
    stage: [0, 1, 2],
    tags: ["Java", "Android", "ViewBinding", "JUnit"],
    pageUrl: "https://calculator-android.vercel.app",
    downloadUrl: "https://calculator-android.vercel.app/calculator-android.apk",
    downloadLabel: "Download for Android",
    status: { label: "Download", tone: "download" },
    facts: [
      { label: "Platform", value: "Android (Java, ViewBinding)" },
      { label: "Engine", value: "Own tokenizer and recursive-descent evaluator" },
      { label: "Tests", value: "33 unit tests on the engine" },
    ],
    shelf: "tools",
  },
  {
    slug: "appra",
    app: { type: "WebSite", operatingSystem: "Web", category: "BusinessApplication" },
    title: "Appra — Digital Agency Website",
    name: "Appra",
    kicker: "Web · Agency site",
    tagline: "Website and admin dashboard for a digital agency.",
    summary: "Secured the admin area and added featured projects for a digital agency’s website.",
    description:
      "Website and admin dashboard for a digital agency that builds software, websites and mobile apps.",
    highlights: [
      "Secured the admin area with real server-side admin checks and closed previously open admin routes",
      "Added featured projects, a responsive hero and deployment documentation",
    ],
    image: "/images/projects/appra.jpg",
    fullImage: "/images/projects/appra-full.jpg",
    tags: ["Next.js 16", "TypeScript", "Supabase", "Tailwind CSS"],
    liveUrl: "https://appra-lovat.vercel.app",
    status: { label: "Live · contribution", tone: "live" },
    facts: [
      { label: "My role", value: "Contributor" },
      { label: "Built with", value: "Next.js 16, TypeScript and Supabase" },
    ],
    contribution: "Contributor",
  },
];

export const education: Education[] = [
  {
    institution: "Kardan University, Kabul",
    degree: "Bachelor of Computer Science",
    period: "Graduated 2025",
    description:
      "Final year project: enterprise network design and deployment for a fintech environment.",
  },
];

export const certifications: Certification[] = [
  { name: "Meta Backend Developer", issuer: "Coursera", date: "" },
  { name: "Meta React Native Developer", issuer: "Coursera", date: "" },
  { name: "Microsoft Gen AI Engineering", issuer: "Microsoft", date: "" },
  { name: "FastAPI & Backend Development", issuer: "Packt", date: "" },
  { name: "AWS Certified Developer Associate (course)", issuer: "Packt", date: "" },
  { name: "Cybersecurity Certification", issuer: "ISC²", date: "2026" },
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getShelf(shelf: Shelf): Project[] {
  return projects.filter((project) => project.shelf === shelf);
}

/** The project after this one in display order, wrapping round to the first */
export function getNextProject(slug: string): Project {
  const index = projects.findIndex((project) => project.slug === slug);
  return projects[(index + 1) % projects.length];
}

/** The screens shown on a project's band and stage, in order */
export function getStageScreens(project: Project): Screenshot[] {
  const screens = project.screens ?? [];
  if (!project.stage) return screens.slice(0, 3);
  return project.stage.map((index) => screens[index]).filter(Boolean);
}
