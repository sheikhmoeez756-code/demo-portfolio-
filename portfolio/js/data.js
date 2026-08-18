const SITE = {

  /* ---------- 1. THE BASICS ---------- */

  // navbar + footer
  name: "moiz.",

  // browser tab
  role: "Web Developer",

  // the line Google shows under your link
  pageDescription: "Portfolio of a web developer building applications people rely on.",


  /* ---------- 2. THE TOP OF THE PAGE (hero) ---------- */

  hero: {
    // green pill — "" hides it
    badge: "Open to work",

    // big headline
    headline: "I build web applications<br>that people rely on.",

    // paragraph under it
    intro: "I'm a web developer based in [your city]. I've spent the last [X] years " +
      "building [the kind of things you build], and I care most about " +
      "[the thing you actually care about].",

    // your photo — e.g. "images/me.jpg", or "" for the placeholder
    photo: "",
    photoAlt: "",   // alt text

    // buttons — url: "" hides one
    buttons: {
      primary: { label: "See my work", url: "#work" },
      secondary: { label: "Resume", url: "resume.pdf", download: true },
    },

    // numbers under the photo
    stats: [
      { value: "X", label: "Years of experience" },
      { value: "X", label: "Projects shipped" },
    ],
  },


  /* ---------- 3. PROJECTS — "Things I've built" ---------- */

  work: {
    navLabel: "Work",              // navbar
    eyebrow: "Work",               // small grey word above the title
    title: "Things I've built",
    subtitle: "A few projects I'm happy to talk about in detail.",

    /* Copy a { } block to add a project — no limit. Delete one to remove it. */
    projects: [

      {
        // picture — swap in your own, or "" for none
        image: "images/project-1.svg",
        imageAlt: "ME",                      

        kicker: "[Result or key fact]",      // small grey line above the name
        title: "Project name",
        description: "What it does and why you built it, in one or two lines.",
        tags: ["Tech", "Tech"],
        link: { label: "GitHub repo", url: "#" },   // url: "" hides it
      },

      {
        image: "images/project-2.svg",
        imageAlt: "",
        kicker: "[Result or key fact]",
        title: "Project name",
        description: "What it does and why you built it, in one or two lines.",
        tags: ["Tech", "Tech", "Tech"],
        link: { label: "Live demo", url: "#" },
      },

      {
        image: "images/project-3.svg",
        imageAlt: "",
        kicker: "[Result or key fact]",
        title: "Project name",
        description: "What it does and why you built it, in one or two lines.",
        tags: ["Tech", "Tech"],
        link: { label: "Read more", url: "#" },
      },

      {
        image: "images/project-4.svg",
        imageAlt: "",
        kicker: "[Result or key fact]",
        title: "Project name",
        description: "What it does and why you built it, in one or two lines.",
        tags: ["Tech", "Tech", "Tech"],
        link: { label: "Live demo", url: "#" },
      },

      // <-- paste more projects here

    ],
  },


  /* ---------- 4. SKILLS — "What I do" ---------- */

  skills: {
    navLabel: "What I do",
    eyebrow: "Skills",
    title: "What I do",

    /* Copy a { } block to add a card.
       icon: frontend backend database performance code design people chat rocket star */
    list: [

      {
        icon: "frontend",
        title: "Frontend",
        description: "Building clean, responsive interfaces that work on any screen.",
        tags: ["React", "TypeScript", "JavaScript", "Tailwind CSS"],
      },

      {
        icon: "backend",
        title: "Backend",
        description: "Databases, auth and APIs — the parts users don't see.",
        tags: ["Supabase", "PostgreSQL"],
      },

      {
        icon: "performance",
        title: "Performance",
        description: "Keeping pages fast, light and smooth to use.",
        tags: ["Vite", "Lighthouse"],
      },

      {
        icon: "people",
        title: "Working with people",
        description: "Learning in public, sharing work and taking feedback well.",
        tags: ["Git & GitHub", "Code review"],
      },

    ],
  },


  /* ---------- 5. EXPERIENCE — "Where I've worked" ---------- */

  experience: {
    navLabel: "Experience",
    eyebrow: "Experience",
    title: "Where I've worked",

    // optional paragraph — "" hides it
    subtitle: "Optional: 2–3 sentences about your path so far. How you got into " +
      "this, what kind of work you gravitate toward.",

    // one { } block per job, newest first
    jobs: [

      {
        date: "[Year] — Present",
        title: "Your title",
        meta: "Company · City or Remote",
        description: "What you actually did there, in plain words.",
      },

      {
        date: "[Year] — [Year]",
        title: "Your title",
        meta: "Company",
        description: "Same again.",
      },

    ],
  },


  /* ---------- 6. CONTACT — the dark box at the bottom ---------- */

  contact: {
    navLabel: "Contact",           // the dark navbar button
    eyebrow: "Contact",
    title: "Get in touch",
    subtitle: "One or two honest sentences. Say what you're looking for and how fast you reply.",

    // the big white button
    email: "you@example.com",

    // copy a { } block to add more
    links: [
      { label: "GitHub", url: "#" },
      { label: "LinkedIn", url: "#" },
    ],
  },


  /* ---------- 7. FOOTER ---------- */

  // the year and your name go in front of this
  footerNote: "Built with HTML, CSS and JavaScript.",

};


/* COLOURS — optional. Leave "" to keep the default. */

const THEME = {
  main: "",         // buttons, navbar text, contact box   e.g. "#193047"
  mainHover: "",    // lighter version of main             e.g. "#24405a"
  accent: "",       // the green dot                       e.g. "#22c55e"
  icon: "",         // skill icons                         e.g. "#3b6ea5"
  background: "",   // page background                     e.g. "#e6e6e6"
};


/* ICONS — the skill card drawings (24x24 svg). You can ignore this. */

const ICONS = {
  frontend: '<rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/>',
  backend: '<rect x="2.5" y="5.5" width="19" height="13" rx="3"/><path d="M2.5 10.5h19"/>',
  database: '<ellipse cx="12" cy="6" rx="7.5" ry="3"/><path d="M4.5 6v12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"/><path d="M4.5 12c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3"/>',
  performance: '<path d="M13 2.5 5.5 13.5H11l-1 8 8.5-11.5H13z"/>',
  code: '<path d="M8.5 7.5 4 12l4.5 4.5M15.5 7.5 20 12l-4.5 4.5M13.5 4.5l-3 15"/>',
  design: '<path d="M4 20h4L18.5 9.5a2.83 2.83 0 0 0-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  people: '<circle cx="12" cy="5" r="2.5"/><path d="M12 7.5v5m0 0 4 4m-4-4-4 4M6.5 11h11"/>',
  chat: '<path d="M20.5 12a7.5 7.5 0 0 1-10.9 6.7L4 20.5l1.4-5.4A7.5 7.5 0 1 1 20.5 12"/>',
  rocket: '<path d="M12 2.5c3 2.2 4.5 5.4 4.5 9L12 15l-4.5-3.5c0-3.6 1.5-6.8 4.5-9"/><circle cx="12" cy="9" r="1.8"/><path d="M9.5 15.5 7.5 21l4.5-2.2L16.5 21l-2-5.5"/>',
  star: '<path d="m12 3.5 2.6 5.5 6 .9-4.3 4.2 1 6-5.3-2.8L6.7 20l1-6L3.4 9.9l6-.9z"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.6-8.96 5.5 5.5 0 0 1 10.7-1.2A4.25 4.25 0 0 1 17.5 18.5z"/>',
};
