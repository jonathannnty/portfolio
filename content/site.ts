/**
 * Site-wide configuration — the single source of truth for identity metadata.
 * Edit this file to change your name, tagline, socials, and contact address
 * everywhere at once.
 */

export type SocialLink = {
  label: string;
  href: string;
  handle: string;
};

export const site = {
  name: "Jonathan Ty",
  /** One line for search results and link previews. */
  tagline:
    "CS student at UC San Diego building full-stack web apps with React, Node.js, and AWS.",
  location: "San Diego, California",
  email: "jonathanty42@gmail.com",

  bio: [
    "I'm a computer science student at UC San Diego, minoring in Cognitive Science and Business Economics. I'm an instructional assistant in data structures and object-oriented design. I've also done research software work in a cognitive science lab. I build web apps with React, Next.js, and Node.js, and I've shipped features at an AI career platform.",
    "Next, I'm looking for a software engineering internship. I want to build full-stack products and work with experienced engineers, with machine learning and data pipelines as a second focus.",
  ],

  education: {
    degree: "B.S. in Computer Science",
    school: "UC San Diego",
    period: "Sep 2023 – Jun 2027",
    details: [
      "Minors: Cognitive Science and Business Economics",
      "Admitted to the B.S./M.S. program; M.S. in Computer Science expected Jun 2028",
      "GPA: 3.6",
    ],
  },

  socials: {
    github: {
      label: "GitHub",
      href: "https://github.com/jonathannnty",
      handle: "@jonathannnty",
    },
    linkedin: {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/jonathan-ty/",
      handle: "jonathan-ty",
    },
    strava: {
      label: "Strava",
      href: "https://www.strava.com/athletes/jonathanty",
      handle: "Jonathan Ty's Strava",
    },
    spotify: {
      label: "Spotify",
      href: "https://open.spotify.com/user/koshgh1r4l0hsu7w7lww2lt30?si=53def52cc28e4684",
      handle: "Spotify profile",
    },
    email: {
      label: "Email",
      href: "mailto:jonathanty42@gmail.com",
      handle: "jonathanty42@gmail.com",
    },
  } satisfies Record<string, SocialLink>,
} as const;
