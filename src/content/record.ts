export type Row = { what: string; where: string; detail: string; when: string };

export const degree = {
  title: "BSc Computer and Communications Engineering",
  place: "Makerere University, second year",
};

// The first four appear on the homepage. All of them appear on /academia.
export const training: Row[] = [
  {
    what: "GCI",
    where: "Matsuo Laboratory, University of Tokyo",
    detail: "Data science",
    when: "September 2026 to January 2027, in progress",
  },
  {
    what: "Managerial Leadership Skills",
    where: "CTPA Institute",
    detail: "One-month online programme",
    when: "In progress",
  },
  {
    what: "MIIC Graduate Innovation Program",
    where: "Makerere Innovation and Incubation Center",
    detail: "Recognised as MIIC Startup Founder",
    when: "Completed November 2025",
  },
  {
    what: "Management Innovation Challenge",
    where: "Uganda Management Institute and MIIC",
    detail: "Certificate of participation",
    when: "25 August to 24 September 2026",
  },
  {
    what: "Solar Cohort 2026",
    where: "Rolfes SDG Academy",
    detail: "Eight-week online programme on the Sustainable Development Goals, with a group community project",
    when: "Completed 2026",
  },
];

export const shortCourses: Row[] = [
  {
    what: "Introduction to Deep Learning with PyTorch",
    where: "DataCamp",
    detail: "4 hours",
    when: "Completed 9 August 2026",
  },
  {
    what: "Introduction to AI Agents",
    where: "DataCamp",
    detail: "1 hour 30 minutes",
    when: "Completed 14 February 2026",
  },
];

export const recognition: Row[] = [
  { what: "Winner, and Most Creative Solution", where: "JLOS Hackathon", detail: "MANYA", when: "2026" },
  {
    what: "Second runner-up",
    where: "AI Fest inter-university hackathon",
    detail: "Ferox Guardian",
    when: "9 May 2026",
  },
];

export const roles: (Row & { draft: string })[] = [
  {
    what: "Co-Lead",
    where: "Makerere AWS Builders Club",
    detail: "Previously webmaster",
    when: "Since July 2026",
    draft: "What have you organised or changed as Co-Lead?",
  },
  {
    what: "Campus Ambassador",
    where: "Zindi",
    detail: "Makerere University",
    when: "Since July 2026",
    draft: "How many sessions, how many students, and what came of it?",
  },
  {
    what: "Ambassador",
    where: "Alliance for AI",
    detail: "Makerere University",
    when: "Since February 2026",
    draft: "What does the role involve, and what have you done in it?",
  },
];

export const talks: Row[] = [
  {
    what: "Speaker",
    where: "PyData Kampala",
    detail: "Linear regression in Python",
    when: "27 March 2026",
  },
];
