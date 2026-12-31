export const site = {
  name: "Ahamada Shamuran Mubiru",
  intro:
    "I build intelligent systems, explore ideas and work towards technology that makes a difference in African contexts.",
  email: "ahmadshamurannba@gmail.com",
  linkedin: "https://www.linkedin.com/in/ahamada-mubiru-shamuran/",
  github: "https://github.com/Ahmad-nba",
  place: "Kampala, Uganda",
  // The deploy workflow sets SITE_URL. Change the fallback if you buy a domain.
  url: (process.env.SITE_URL || "https://ahmad-nba.github.io").replace(/\/$/, ""),
};

export const mainNav = [
  { href: "/about", label: "About" },
  { href: "/academia", label: "Academia" },
  { href: "/work", label: "Work" },
  { href: "/thinking", label: "Thinking" },
  { href: "/leadership", label: "Leadership" },
  { href: "/contact", label: "Contact" },
];

export const pageMeta = (title: string, description: string, path: string) => ({
  title,
  description,
  alternates: { canonical: `${site.url}${path}/` },
  openGraph: {
    title: `${title}, ${site.name}`,
    description,
    url: `${site.url}${path}/`,
    images: [`${site.url}/og.png`],
  },
});
