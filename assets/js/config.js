/* =========================================================================
   SITE CONFIG — apni saari details yahin badlo.
   Sirf quotes "..." ke andar ka text badalna. Commas aur brackets mat hatana.
   Khaali link ("") ka matlab: website par "Link coming soon" dikhega.
   ========================================================================= */
window.SITE = {
  name: "Vishal Saini",
  brand: "Infinite Vishal",
  initials: "VS",
  tagline: "Learning. Building. Growing.",
  roles: "Aspiring Entrepreneur | Digital Creator | Technology Enthusiast",
  headline: "Turning Ideas Into Projects.",
  location: "Rajasthan, India",
  intro:
    "I am Vishal Saini, a student and aspiring entrepreneur from Rajasthan, India. I am interested in technology, business, artificial intelligence, and digital creativity. I enjoy exploring new ideas and building projects that help me learn and grow.",

  about: [
    "I'm a student from Rajasthan who likes to understand how things work — from how a website is built to how a business finds its customers.",
    "My interests sit where technology meets business: artificial intelligence, web development, e-commerce and digital marketing. I also create content and edit videos for my personal brand, Infinite Vishal.",
    "I'm at the start of my journey. I learn by building small projects, testing ideas and improving them step by step."
  ],

  // Contact — email website par dikhega. Phone number jaan-boojh kar NAHI dikhaya gaya.
  email: "sainivishal0017@gmail.com",

  education: [
    {
      title: "Class 12",
      detail: "Stream: PCMB (Physics, Chemistry, Mathematics, Biology)",
      score: "72.60%"
    },
    {
      title: "Class 10",
      detail: "Mathematics: 91 · English: 77",
      score: "90.83%"
    }
  ],

  skills: [
    { group: "Technology", icon: "chip",   items: ["Artificial Intelligence", "Web Development", "Coding", "Digital Tools"] },
    { group: "Business",   icon: "chart",  items: ["Entrepreneurship", "E-commerce", "Business Research", "Digital Marketing"] },
    { group: "Creative",   icon: "play",   items: ["Content Creation", "YouTube", "Video Editing", "Personal Branding"] }
  ],

  // status: "Concept" | "In Progress" | "Live"
  // url: sirf asli link daalna (warna "" rehne do). github: repo link ho to daalna.
  projects: [
    {
      name: "GlowCart",
      category: "E-commerce · Reselling",
      status: "Concept",
      visual: "cart",
      description: "An e-commerce and reselling concept focused on trendy products, fashion, and digital marketing.",
      details: "GlowCart explores how a small online store can pick trending products, present them well and reach buyers through social media and digital marketing.",
      url: "",
      github: ""
    },
    {
      name: "Study Tracker",
      category: "Productivity · Web",
      status: "Concept",
      visual: "chart",
      description: "A study productivity website concept for daily targets, study hours, and progress summaries.",
      details: "Study Tracker is planned as a simple website where students set a daily study target, log their study hours and see progress summaries over time.",
      url: "",
      github: ""
    },
    {
      name: "Infinite Vishal",
      category: "Content · YouTube",
      status: "In Progress",
      visual: "play",
      description: "My personal content creation brand focused on business stories, technology, educational content, and interesting facts.",
      details: "Infinite Vishal is my YouTube brand. I make short, visual videos about business stories, technology, education and surprising facts.",
      url: "",
      github: ""
    }
  ],

  // Social links — khaali ("") ho to card par "Link coming soon" dikhega.
  socials: [
    { name: "YouTube",   handle: "Infinite Vishal", icon: "youtube",   url: "" },
    { name: "Instagram", handle: "GlowCart",        icon: "instagram", url: "" },
    { name: "GitHub",    handle: "sainivishal0017-cpu", icon: "github",    url: "https://github.com/sainivishal0017-cpu" },
    { name: "LinkedIn",  handle: "Vishal Saini",    icon: "linkedin",  url: "https://www.linkedin.com/in/vishal-saini-24253442a/" }
  ],

  resume: "resume/Vishal_Saini_Resume.pdf"
};
