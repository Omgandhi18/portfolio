/* Everything the site says lives here, so updating the portfolio
   is an edit to one file, not a hunt through components. */

export const profile = {
  name: "Om Gandhi",
  role: "Lead Mobile Engineer",
  location: "Ahmedabad, India",
  timezone: "Asia/Kolkata",
  email: "omgandhi255@gmail.com",
  resume: "Om_Gandhi_Resume.pdf",
  status: "Open to new roles · happy to relocate",
  links: {
    github: "https://github.com/Omgandhi18",
    linkedin: "https://www.linkedin.com/in/gandhiom/",
  },
};

export const hero = {
  kicker: "Lead Mobile Engineer · iOS · React Native",
  titleA: "I build calm apps",
  titleB: "for busy people.",
  lede:
    "I lead a team of five at Magenta Insights, shipping the iOS, Android and web apps of a five-product suite used by 13,000+ people. I care about clean architecture, boring releases and apps that simply don't crash.",
};

export const stats = [
  { value: 13000, suffix: "+", label: "people use the apps I lead", note: "and none of them have my number" },
  { value: 80, prefix: "~", suffix: "%", label: "fewer production bugs", note: "in one quarter, via Sentry and stubbornness" },
  { value: 95, prefix: "~", suffix: "%", label: "crash-free sessions", note: "working on the other 5" },
  { value: 5, label: "engineers on my team", note: "who also review my code, thankfully" },
];

export const about = {
  title: "Hi, I'm Om.",
  paragraphs: [
    "I've spent about three years turning messy requirements into apps that feel obvious. Most of it in native iOS with Swift and SwiftUI, a good chunk in React Native and TypeScript, and lately a fair bit of React on the web.",
    "At Magenta Insights I own the shared mobile architecture, the release pipeline, crash monitoring and code review. Before that I was an iOS developer at Athulya Tech, and somewhere in between I did an MSc in Edinburgh and taught labs to students who were, frankly, braver than me.",
    "Outside work I ship my own apps to the App Store, build tools I wish existed, and tinker with small hardware that mostly works.",
  ],
  facts: [
    ["Based in", "Ahmedabad, India"],
    ["Open to", "Remote or relocation"],
    ["Fuelled by", "Coffee breaks"],
    ["Currently", "Learning French, slowly"],
  ],
};

export const experience = [
  {
    when: "May 2025 – now",
    role: "Lead Mobile & Frontend Engineer",
    org: "Magenta Insights",
    where: "Ahmedabad",
    summary:
      "Engineering owner for the mobile and web apps of a five-product B2B SaaS suite (Magenta BI, CRM, On Field) used by 13,000+ people.",
    points: [
      "Lead and mentor a team of 5; set the code-review standards and PR process, including review of AI-assisted code.",
      "Designed the Clean Architecture + MVVM foundation every product's mobile app now shares.",
      "Cut production bugs by about 80% in one quarter by tracing recurring crashes in Sentry to their root causes.",
      "Moved releases from multi-day manual pushes to weekly shipping with Fastlane, TestFlight, OTA updates and GitHub Actions.",
      "Built Magenta On Field: offline-first sync, geofenced attendance and background location for teams on weak networks.",
      "Shipped Magenta BI 2.0, a shared shadcn/ui component library with Module Federation, and WhatsBi, a Chrome extension.",
    ],
    tags: ["Swift", "SwiftUI", "React Native", "TypeScript", "React", "Sentry", "Fastlane"],
  },
  {
    when: "Sep 2024 – Mar 2025",
    role: "Technical Demonstrator",
    org: "Edinburgh Napier University",
    where: "Edinburgh",
    summary: "Taught weekly labs alongside my MSc.",
    points: [
      "Ran labs for 15 to 30 students in software engineering, object-oriented programming in C# and algorithms.",
      "Hosted open Q&A and live-debugging sessions. Learned that 'it works on my machine' is not a teaching method.",
    ],
    tags: ["C#", "OOP", "Algorithms", "Teaching"],
  },
  {
    when: "Jan 2023 – Dec 2023",
    role: "iOS Developer",
    org: "Athulya Tech",
    where: "India",
    summary: "Started as an intern, promoted to full-time during onboarding.",
    points: [
      "Refactored live authentication and networking code in client apps onto Alamofire for better reliability and latency.",
      "Fixed frame drops by reworking view-lifecycle handling and adding Lottie animations.",
    ],
    tags: ["Swift", "UIKit", "Alamofire", "Lottie"],
  },
];

export const education = [
  {
    when: "2024 – 2025",
    title: "MSc Business Information Technology",
    org: "Edinburgh Napier University, UK",
    note: "Distinction. Dissertation on UPI adoption in India.",
  },
  {
    when: "2019 – 2023",
    title: "B.E. Computer Science & Engineering",
    org: "Gujarat Technological University",
    note: "Where the Android-in-Java era began.",
  },
];

export const work = [
  {
    name: "Magenta On Field",
    kind: "Field sales app",
    platforms: ["iOS", "Android"],
    blurb:
      "Visits, orders and attendance for field teams. Offline-first sync, geofenced check-ins and background location, built for patchy networks and older phones.",
    tone: "sage",
    glyph: "map",
  },
  {
    name: "Magenta BI 2.0",
    kind: "Analytics platform",
    platforms: ["iOS", "Android", "Web"],
    blurb:
      "Dashboards with drill-down filters, real-time sync and role-based views. I set up its mobile foundation on Clean Architecture and MVVM.",
    tone: "sun",
    glyph: "chart",
  },
  {
    name: "Magenta CRM",
    kind: "CRM",
    platforms: ["iOS", "Android", "Web"],
    blurb:
      "A CRM wired into Magenta BI, so leads and conversations arrive with the numbers already beside them.",
    tone: "ink",
    glyph: "people",
  },
  {
    name: "WhatsBi",
    kind: "Chrome extension",
    platforms: ["Web"],
    blurb: "Brings BI data and payment messages into WhatsApp Web, where business owners already spend their day.",
    tone: "sage",
    glyph: "chat",
  },
];

export const apps = [
  {
    name: "Nova Key",
    platform: "macOS",
    line: "A command palette for your Mac, powered by Apple Foundation Models. Everything runs on-device, so it's fast and private.",
    detail: "One shortcut and it answers. No server, no inference bill.",
    href: "https://apps.apple.com/us/app/nova-key/id6754893146?mt=12",
    cta: "Mac App Store",
    color: "#2F5D8A",
    icon: "command",
  },
  {
    name: "Oink!",
    platform: "iOS",
    line: "A personal finance tracker that keeps your money data on your phone. SwiftData storage, live Swift Charts, zero backend.",
    detail: "Your spending stays between you and your phone.",
    href: "https://apps.apple.com/us/app/oink/id6705128036",
    cta: "App Store",
    color: "#D9677B",
    icon: "piggy",
  },
  {
    name: "Silo",
    platform: "iOS",
    line: "A wishlist that lives only on your phone. Share a product from Safari and Silo grabs the image, title and price on-device.",
    detail: "No account. No tracking. Just the stuff you want.",
    href: "https://apps.apple.com/us/app/silo-your-wishlist-stash/id6784780927",
    cta: "App Store",
    color: "#B08A3E",
    icon: "wheat",
  },
  {
    name: "Translo",
    platform: "iOS · macOS",
    line: "Offline translation with Google ML Kit. One SwiftUI codebase on iPhone and Mac, works on a plane.",
    detail: "Real-time, on-device, no API calls.",
    href: "https://github.com/Omgandhi18/LanguageTranslator",
    cta: "GitHub",
    color: "#3E8A72",
    icon: "languages",
  },
];

export const sideQuests = [
  {
    name: "Karm",
    line: "My own project tracker for bugs, features and tasks, with companies, roles and an MCP server so AI assistants can file issues too.",
    stack: "React 19 · Cloudflare Workers · D1",
    status: "In daily use",
  },
  {
    name: "Aura Card",
    line: "Digital business cards with themes and flip animations. Tap, flip, scan the QR, done.",
    stack: "React · Vercel",
    status: "Web version",
  },
  {
    name: "Desk Buddy",
    line: "A tiny round-screen gadget for my desk: a face, the weather, a Pomodoro timer and my open tasks.",
    stack: "ESP32-S3 · LVGL",
    status: "Being built",
  },
  {
    name: "Uttarayan Cleanup",
    line: "An upgrade game about cleaning up kite strings after Uttarayan. Collect, upgrade, repeat. Very niche, very satisfying.",
    stack: "Incremental game",
    status: "Prototype",
  },
];

export const skills = [
  {
    group: "Apple",
    items: ["Swift", "SwiftUI", "UIKit", "SwiftData", "Core Data", "Core ML", "Foundation Models", "Swift Charts", "WidgetKit", "XCTest"],
  },
  {
    group: "Cross-platform & web",
    items: ["React Native", "Expo", "TypeScript", "React", "Next.js", "Tailwind", "shadcn/ui", "Kotlin"],
  },
  {
    group: "Architecture",
    items: ["Clean Architecture", "MVVM", "VIPER", "Coordinators", "Modular design", "Offline-first", "REST APIs"],
  },
  {
    group: "Shipping",
    items: ["Fastlane", "TestFlight", "GitHub Actions", "CodePush", "EAS", "Sentry", "AI coding tools"],
  },
];

export const principles = [
  {
    title: "Boring architecture, exciting products",
    body: "Clear layers make the wrong code hard to write. That's how a team of five keeps five apps healthy.",
    joke: "Excitement belongs in the UI, not in production at 2 AM.",
  },
  {
    title: "Ship small, ship weekly",
    body: "Small releases are easy to review, easy to test and easy to roll back. Weekly beats heroic.",
    joke: "Friday deploys are allowed. Friday regrets are not.",
  },
  {
    title: "Fix the cause, not the symptom",
    body: "A crash report is a clue. Following it to the root is how we cut production bugs by about 80%.",
    joke: "I treat every stack trace like a murder mystery. The butler is usually a force unwrap.",
  },
  {
    title: "Explain it like a teammate",
    body: "Teaching labs taught me that a clear explanation saves more time than clever code.",
    joke: "If my PR description needs a PR description, I rewrite it.",
  },
];

export const phoneFeed = [
  { app: "TestFlight", title: "Build 214 is ready to test", body: "Released to 5 internal testers.", tone: "sage" },
  { app: "Sentry", title: "0 new issues today", body: "Suspicious. Checking again.", tone: "sun" },
  { app: "GitHub", title: "PR #418 approved", body: "\"Clean. Almost too clean.\"", tone: "ink" },
  { app: "Calendar", title: "Coffee break", body: "Recurring · every 2 hours · non-negotiable", tone: "sun" },
  { app: "App Store", title: "Your app is now live", body: "Version 2.4 · reviewed in under a day", tone: "sage" },
  { app: "Slack", title: "\"Can we just add one small feature?\"", body: "Sprint ends tomorrow.", tone: "ink" },
];

export const marquee = [
  "Swift",
  "SwiftUI",
  "React Native",
  "TypeScript",
  "Clean Architecture",
  "Offline-first",
  "Fastlane",
  "Sentry",
  "Core ML",
  "Expo",
  "React",
  "Weekly releases",
];
