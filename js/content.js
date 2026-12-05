/* =====================================================================
   content.js: ALL THE TEXT ON YOUR WEBSITE LIVES HERE
   ---------------------------------------------------------------------
   Edit this file to change what the site says. No other file needed.

   A few rules so nothing breaks:
   • Text goes inside quotes: "like this". If your text contains a
     double quote, use single quotes around it instead: 'She said "hi"'.
   • Items in a list [ ... ] are separated by commas.
   • To add an item, copy an existing one (including its { } braces and
     the comma after it), paste it below, and edit it.
   • Leave a link as "" and the site shows "(link coming soon)" instead.

   LaTeX MATH:
   • Formulas use LaTeX. Inside this file, write TWO backslashes for
     every one LaTeX backslash: \frac becomes \\frac, \pi becomes \\pi.
   • In normal text you can also write inline math as $x^2$.
   ===================================================================== */

const SITE = {
  name: "Elina Zak",
  tagline: "Math student at Waterloo. Currently proving things that were settled in 1821.",

  about:
    "I'm a first-year Mathematics student at the University of Waterloo. I'm happiest working on proofs and calculus, the moments where an idea that looked complicated turns out to follow from something simple. I'm exploring where pure math leads, from analysis to research to its applications in science and finance. Outside of math, I compete with the UW Powerlifting Team, train with the UW Strength Club, run the UWaterloo Roblox Club, and paint.",

  // Favourite results: formula is LaTeX (double backslashes!)
  results: [
    {
      name: "Fundamental Theorem of Calculus",
      formula: "\\frac{d}{dx}\\int_a^x f(t)\\,dt = f(x)",
      note: "Differentiation and integration undo each other. Newton and Leibniz then spent years arguing over who noticed first.",
    },
    {
      name: "Euler's Identity",
      formula: "e^{i\\pi} + 1 = 0",
      note: "Five fundamental constants, one equation. Overexposed on mugs, but it earned it.",
    },
    {
      name: "The Basel Problem",
      formula: "\\sum_{n=1}^{\\infty} \\frac{1}{n^2} = \\frac{\\pi^2}{6}",
      note: "Add up the reciprocals of the squares and π shows up uninvited.",
    },
    {
      name: "The Irrationality of √2",
      formula: "\\sqrt{2} \\notin \\mathbb{Q}",
      note: "The first proof that made me want more. The Pythagoreans reportedly took it worse.",
    },
  ],

  research: {
    title: "Who Is Generative AI For? A Review of Education, Access, and the Emerging Generative AI Divide",
    author: "Elina Zak (sole author)",
    status: "Preprint · Submitted to OSF Preprints · 2026",
    summary:
      "A narrative review asking two separate questions: who uses generative AI, and who benefits from it. Survey data show adoption is strongly stratified by education, yet randomized and field experiments find the largest productivity gains often go to less experienced workers. The review calls this a usage–benefit paradox and identifies five mechanisms behind the gap.",
    links: [
      // Opens the PDF in this folder. Switch to your OSF DOI later,
      // e.g. "https://doi.org/10.31219/osf.io/xxxxx"
      { label: "Read preprint", url: "Zak_2026_Who_Is_Generative_AI_For_PREPRINT.pdf" },
      { label: "ORCID", url: "https://orcid.org/0009-0007-0731-7843" },
    ],
  },

  // Projects: "button" is the button's text (defaults to "Try the app").
  // Links starting with https:// open in a new tab; taylor.html opens in the same tab.
  // A project with link: "" shows no button.
  projects: [
    {
      title: "Taylor Series Visualizer",
      date: "Dec 2026",
      description:
        "An interactive tool for exploring Taylor polynomials of sin x, cos x, eˣ and ln(1+x). Choose a centre and a number of terms, and the approximation and its formula update live.",
      tags: ["JavaScript", "LaTeX", "Calculus"],
      link: "taylor.html",
      button: "Open the visualizer",
    },
    {
      title: "RepCoach AI",
      date: "May 2026",
      description:
        "A strength training app for powerlifters and weightlifters. Lifters plan workouts, log sets with exact weights, follow structured weekly programs and track progress over time.",
      tags: ["Base44", "AI-assisted development"],
      link: "https://exuberant-beacon-student-path.base44.app",
      button: "Try the app",
    },
    {
      title: "PathFinder",
      date: "May 2026",
      description:
        "A university planning guide with a program-matching questionnaire, program explorer, scholarship finder and application tracker.",
      tags: ["Base44", "AI-assisted development"],
      link: "https://yellow-path-find-go.base44.app",
      button: "Try the app",
    },
    {
      title: "BloomBudget",
      date: "June 2026",
      description:
        "A gamified personal finance app where tracking spending and hitting savings goals grows a tropical garden, from seedlings to a full ecosystem.",
      tags: ["Base44", "Product design"],
      link: "https://talented-grow-your-wealth.base44.app",
      button: "Try the app",
    },
    {
      title: "GlowLog",
      date: "2026",
      description:
        "An AI-powered skincare journal that tracks daily skin progress, shows which products are working, and gives personalized insights.",
      tags: ["Base44", "AI-assisted development"],
      link: "https://perky-glow-log-daily.base44.app",
      button: "Try the app",
    },
  ],

  buildingNext: [
    { title: "Epsilon-Delta Explorer", note: "An interactive take on the definition of a limit." },
    { title: "Riemann Sum Visualizer", note: "Rectangles, approaching an integral." },
    { title: "Fourier Series Drawing Machine", note: "Draws anything using only rotating circles. Impressive, slightly unsettling." },
  ],

  coursework: [
    {
      term: "Fall 2026",
      courses: [
        { code: "MATH 135", name: "Algebra for Honours Mathematics" },
        { code: "MATH 137", name: "Calculus 1 for Honours Mathematics" },
        { code: "CS 115", name: "Introduction to Computer Science 1" },
        { code: "ENGL 119", name: "Communications in Mathematics & Computer Science" },
      ],
    },
    {
      term: "Winter 2027",
      courses: [
        { code: "MATH 136", name: "Linear Algebra 1 for Honours Mathematics" },
        { code: "MATH 138", name: "Calculus 2 for Honours Mathematics" },
        { code: "CS 116", name: "Introduction to Computer Science 2" },
        { code: "BIOL 239", name: "Genetics" },
      ],
    },
  ],
  tools: "Tools: Python, Racket, JavaScript, LaTeX",

  // role is optional; use "" for none
  beyond: [
    { name: "UW Powerlifting Team", role: "Member", text: "Competing, and accidentally generating a dataset I can't stop analysing." },
    { name: "UW Strength Club, UWSC", role: "Member", text: "Training. Mostly a lot of picking things up and putting them down." },
    { name: "UWaterloo Roblox Club", role: "President", text: "Yes, really. Game design, scripting and the delicate art of herding university students." },
    { name: "Painting", role: "", text: "The one place I'm not expected to be precise." },
  ],

  contact: {
    line: "Open to co-op and research roles. I reply faster than my proofs get marked.",
    email: "elinacaprettazak@gmail.com",
    linkedin: "https://www.linkedin.com/in/elina-zak",
    github: "https://github.com/ElinaCZak", // hidden if left as ""
    orcid: "https://orcid.org/0009-0007-0731-7843",
    resume: "resume.pdf", // put resume.pdf next to index.html
  },

  footer: {
    line: "Built with plain HTML, CSS and an unreasonable amount of LaTeX.",
    copyright: "© 2026 Elina Zak",
  },
};
