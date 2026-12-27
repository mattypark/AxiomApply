export type HomeFaqItem = { question: string; answer: string };

/**
 * Single source of truth for the homepage FAQ accordion and its FAQPage
 * JSON-LD. Kept outside client components so Server Components and structured
 * data builders stay 1:1 synced with visible page copy.
 */
export const HOME_FAQ_ITEMS: ReadonlyArray<HomeFaqItem> = [
  {
    question: "Who is Axiom Pathways for?",
    answer:
      "Axiom Pathways is a free 501(c)(3) nonprofit for high school and early-college students who want real startup internships. We evaluate applicants on what they have built, such as a GitHub repo, deployed site, app, or growth project, with no GPA cutoff and no resume screen.",
  },
  {
    question: "How much does Axiom Pathways cost?",
    answer:
      "Axiom Pathways costs $0 for students at every stage. We are a nonprofit, not a tuition-based internship program. The daily internship feed is open to everyone without an account, and applying to the hand-matched startup network is free.",
  },
  {
    question: "How long does it take to hear back after applying?",
    answer:
      "Every applicant hears back within 14 days, either way. One of our two co-founders reads every application by hand with no automated keyword filters or ATS scans. If we match you to a role, our intro email names the startup, the role, and who you report to.",
  },
  {
    question: "Can high school students under 18 get a startup internship through Axiom?",
    answer:
      "Yes. High school students under 18 make up a core part of the Axiom network. Before any placement begins, a parent or guardian signs the placement agreement. Unpaid roles are permitted only when structured as real learning with a named mentor, never as free labor.",
  },
  {
    question: "What is the difference between the open internship feed and the Axiom network?",
    answer:
      "The open feed at /internships refreshes public summer, fall, winter, and spring internships daily from trackers like Simplify GitHub and Interndock with no account required. The Axiom network at /apply lets you submit one 7-minute application to be hand-matched directly to hiring startup founders.",
  },
  {
    question: "Which startups hire interns through Axiom Pathways?",
    answer:
      "Axiom partners with early-stage and venture-backed startups across AI, biotech, hardware, consumer, marketplace, and go-to-market teams. Current network startups include FinalDose (YC P26), TypeOS (YC X25), Corgi (YC S24), Anvara, Tally, Topit AI, Quarter Life Crisis, and a YC S26 hardware startup.",
  },
  {
    question: "Are Axiom startup internships paid or remote?",
    answer:
      "Pay and location vary by startup and are scoped before matching begins. Startups state upfront whether a role is remote, hybrid, or in-person, the weekly hours, and whether it offers hourly pay, a stipend, equity, or structured unpaid learning.",
  },
  {
    question: "How can a startup founder hire an intern through Axiom?",
    answer:
      "Founders submit a short application at /onboarding?side=startup naming the role, weekly hours, mentor, and what an intern will ship in week one. Co-founder Matthew Park reviews every startup request by hand within a few days, then opens access to vetted intern profiles and hand-matched intros of 2 to 4 candidates.",
  },
];
