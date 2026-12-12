export interface ChapterItem {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  iconName:
    | "Dumbbell"
    | "Salad"
    | "Scale"
    | "PiggyBank"
    | "CreditCard"
    | "Smile"
    | "Moon"
    | "ShieldCheck"
    | "BookOpen"
    | "Briefcase"
    | "Users"
    | "Focus";
  scorecard: string;
  sampleStat: string;
}

export interface RoadmapMonth {
  month: number;
  label: string;
  focus: string;
  chapter: string;
  keystoneAction: string;
}

export interface ChapterAnatomyItem {
  title: string;
  description: string;
  badge: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface TestimonialItem {
  name: string;
  rating: 5;
  highlight: string;
  quote: string;
}

export const PAIN_POINTS: string[] = [
  "You start exercising but stop after a few weeks.",
  "You promise to eat healthier but return to old habits.",
  "You want to save money but struggle to stay consistent.",
  "You plan to learn new skills but never get started.",
  "You keep saying you will change your life, but nothing really changes.",
];

export const CHAPTERS: ChapterItem[] = [
  {
    number: "01",
    title: "MOVE MORE",
    subtitle: "Exercise is the resolution that quietly improves all the others.",
    description:
      "Build a consistent exercise routine with realistic weekly schedules.",
    iconName: "Dumbbell",
    scorecard: "Active minutes per week (build toward 150) and sessions completed.",
    sampleStat: "25% of U.S. adults listed exercising more as their top 2026 resolution (YouGov).",
  },
  {
    number: "02",
    title: "EAT BETTER",
    subtitle: "Stop dieting. Start upgrading.",
    description:
      "Develop healthier eating habits without depending on extreme restrictions.",
    iconName: "Salad",
    scorecard: "Days per week you hit your \"add\" target.",
    sampleStat: "Approach goals succeeded 59% of the time vs. 47% for avoidance goals.",
  },
  {
    number: "03",
    title: "LOSE WEIGHT, SUSTAINABLY",
    subtitle: "The scale measures an outcome. Your habits are the engine.",
    description:
      "Focus on manageable habits rather than unsustainable shortcuts.",
    iconName: "Scale",
    scorecard: "Habit consistency (days per week) and the four-week weight or waist trend.",
    sampleStat: "Slow, steady habit-driven change beats extreme rules that collapse.",
  },
  {
    number: "04",
    title: "SAVE MORE MONEY",
    subtitle: "Wealth is built by the system you automate, not the discipline you muster.",
    description:
      "Build an automatic savings system and work towards an emergency fund.",
    iconName: "PiggyBank",
    scorecard: "Savings rate (percent of income saved) and months of essentials in your emergency fund.",
    sampleStat: "31% in the UK set a money resolution; 27% of U.S. adults had no emergency savings.",
  },
  {
    number: "05",
    title: "CRUSH YOUR DEBT",
    subtitle: "Every rupee, dollar or pound of interest you stop paying is a raise.",
    description:
      "Create a clear repayment strategy using practical debt-management methods.",
    iconName: "CreditCard",
    scorecard: "Total debt balance, tracked monthly, and number of debts fully cleared.",
    sampleStat: "Avalanche (highest interest) or Snowball (smallest balance) replaces dread with order.",
  },
  {
    number: "06",
    title: "MIND AND MOOD",
    subtitle: "A happier year is built from small daily inputs, not a single big decision.",
    description:
      "Build small daily practices that support emotional well-being.",
    iconName: "Smile",
    scorecard: "Average daily mood score for the week, and number of connection moments.",
    sampleStat: "\"Being happy\" was the #2 resolution (23% in YouGov's 2026 poll).",
  },
  {
    number: "07",
    title: "SLEEP LIKE IT MATTERS",
    subtitle: "The cheapest performance upgrade you will ever make.",
    description:
      "Develop a consistent sleep schedule and a practical wind-down routine.",
    iconName: "Moon",
    scorecard: "Nights per week with at least seven hours of sleep.",
    sampleStat: "30.5% of U.S. adults averaged less than the recommended 7+ hours per night.",
  },
  {
    number: "08",
    title: "BREAK A BAD HABIT",
    subtitle: "You cannot delete a habit, but you can replace it and get help doing so.",
    description:
      "Understand triggers and develop a structured approach to changing unwanted behaviours.",
    iconName: "ShieldCheck",
    scorecard: "Days since your quit date (or days meeting your limit), and cravings handled using your plan.",
    sampleStat: "Reframe, replace the payoff, remove triggers, and recruit professional or peer support.",
  },
  {
    number: "09",
    title: "LEARN SOMETHING NEW",
    subtitle: "Curiosity is a skill, and it compounds.",
    description:
      "Create a realistic learning routine and build new skills.",
    iconName: "BookOpen",
    scorecard: "Practice sessions per week and progress toward your show-it project.",
    sampleStat: "20 minutes a day adds up to over 120 hours of deliberate practice in a year.",
  },
  {
    number: "10",
    title: "LEVEL UP YOUR CAREER",
    subtitle: "Treat your career like a project with a plan, not a lottery ticket.",
    description:
      "Take practical steps towards career growth and professional development.",
    iconName: "Briefcase",
    scorecard: "Career Hours completed per month and conversations or applications made.",
    sampleStat: "A protected weekly Career Hour keeps your job from consuming your career growth.",
  },
  {
    number: "11",
    title: "INVEST IN PEOPLE",
    subtitle: "At the end of the year, your relationships will matter more than your résumé.",
    description:
      "Build meaningful connections through intentional relationships and regular communication.",
    iconName: "Users",
    scorecard: "Number of scheduled connections kept each month.",
    sampleStat: "29% in Finder's UK survey made family-related resolutions, driven best by recurring rituals.",
  },
  {
    number: "12",
    title: "RECLAIM YOUR ATTENTION",
    subtitle: "Your attention is your most valuable asset. Decide who gets it.",
    description:
      "Reduce digital distractions and develop better focus.",
    iconName: "Focus",
    scorecard: "Average daily screen time versus your baseline, and pages or minutes read per week.",
    sampleStat: "Replace default scrolling with deliberate choices like 20 pages a day or a walk.",
  },
];

export const CHAPTER_ANATOMY: ChapterAnatomyItem[] = [
  {
    badge: "01",
    title: "By the Numbers",
    description: "Research and survey findings from published habit studies and national resolution polls.",
  },
  {
    badge: "02",
    title: "Excuses, Retired",
    description: "The three most common obstacles people use to quit, paired with direct, practical responses.",
  },
  {
    badge: "03",
    title: "Your Plan",
    description: "Five concrete, sequential steps designed to survive a busy or difficult week.",
  },
  {
    badge: "04",
    title: "Your If-Then Plans",
    description: "Three ready-to-use implementation intentions (If situation X happens, then I do Y).",
  },
  {
    badge: "05",
    title: "Your First 7 Days",
    description: "A gentle, day-by-day starter schedule so you begin before you feel ready.",
  },
  {
    badge: "06",
    title: "Watch Out For",
    description: "The common psychological traps and all-or-nothing pitfalls that catch most people.",
  },
  {
    badge: "07",
    title: "Your Scorecard",
    description: "The single measurable weekly number that tells you clearly whether the system is working.",
  },
];

export const ROADMAP_MONTHS: RoadmapMonth[] = [
  {
    month: 1,
    label: "Month 1",
    focus: "Sleep Like It Matters",
    chapter: "Ch. 7",
    keystoneAction: "Fixed wake time and a wind-down routine",
  },
  {
    month: 2,
    label: "Month 2",
    focus: "Move More",
    chapter: "Ch. 1",
    keystoneAction: "Three scheduled sessions a week",
  },
  {
    month: 3,
    label: "Month 3",
    focus: "Eat Better",
    chapter: "Ch. 2",
    keystoneAction: "One daily \"add\" and five go-to meals",
  },
  {
    month: 4,
    label: "Month 4",
    focus: "Mind and Mood",
    chapter: "Ch. 6",
    keystoneAction: "Daily check-in and one connection a day",
  },
  {
    month: 5,
    label: "Month 5",
    focus: "Reclaim Your Attention",
    chapter: "Ch. 12",
    keystoneAction: "Phone-free bedroom and 20 pages a day",
  },
  {
    month: 6,
    label: "Month 6",
    focus: "Break a Bad Habit",
    chapter: "Ch. 8",
    keystoneAction: "Quit date with professional support",
  },
  {
    month: 7,
    label: "Month 7",
    focus: "Lose Weight, Sustainably",
    chapter: "Ch. 3",
    keystoneAction: "Habit goals and a four-week trend",
  },
  {
    month: 8,
    label: "Month 8",
    focus: "Save More Money",
    chapter: "Ch. 4",
    keystoneAction: "Automatic savings transfer on payday",
  },
  {
    month: 9,
    label: "Month 9",
    focus: "Crush Your Debt",
    chapter: "Ch. 5",
    keystoneAction: "Debt list and one target debt",
  },
  {
    month: 10,
    label: "Month 10",
    focus: "Learn Something New",
    chapter: "Ch. 9",
    keystoneAction: "Daily 20-minute practice",
  },
  {
    month: 11,
    label: "Month 11",
    focus: "Level Up Your Career",
    chapter: "Ch. 10",
    keystoneAction: "Weekly Career Hour",
  },
  {
    month: 12,
    label: "Month 12",
    focus: "Invest in People",
    chapter: "Ch. 11",
    keystoneAction: "Recurring rituals with your top five",
  },
];

export const AUDIENCE_CARDS = [
  {
    title: "People who struggle with consistency",
    detail: "You start strong in January, then lose momentum when real life hits a busy week.",
  },
  {
    title: "People who want healthier habits",
    detail: "Build sustainable routines for sleep, daily movement, and better nutrition without crash rules.",
  },
  {
    title: "People who want better financial discipline",
    detail: "Automate savings, build an emergency buffer, and follow a clear debt repayment strategy.",
  },
  {
    title: "People who want to improve their productivity",
    detail: "Protect your focus, cut default scrolling, and take deliberate steps in your career.",
  },
  {
    title: "People who want to learn and grow",
    detail: "Turn curiosity into a daily 20-minute practice and tangible projects instead of tutorial hopping.",
  },
  {
    title: "People who want a structured plan for the year",
    detail: "Follow a clear 12-month sequence—or pick 1 to 3 priorities for your next 90 days.",
  },
];

export const COMMITMENT_CONTRACT_FIELDS = [
  "My priority goal(s) for the next 90 days:",
  "Why this matters to me:",
  "My Minimum Viable Day (the tiny version I can always do):",
  "My three if-then plans:",
  "The person who will hold me accountable:",
  "My scorecard number and how often I will check it:",
  "My biggest likely excuse, and my answer to it:",
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    name: "Adars",
    rating: 5,
    highlight: "Finally stayed consistent past week three",
    quote:
      "Every January I used to start too hard and quit by February. The Minimum Viable Day and If-Then Plans in this eBook changed everything—even on my busiest workdays I keep the chain alive. If you are tired of starting over, buy this book today.",
  },
  {
    name: "Raja",
    rating: 5,
    highlight: "Practical, clear, and zero fluff",
    quote:
      "What sets The No Excuses Year apart is how structured every chapter is. You get five concrete steps, a 7-day starter schedule, and one weekly scorecard number instead of vague pep talks. Worth every rupee—get it if you want a real system.",
  },
  {
    name: "Adhiban",
    rating: 5,
    highlight: "The 12-Month Roadmap is pure gold",
    quote:
      "Trying to fix sleep, workouts, and finances all on day one never worked for me. Stacking one focus a month—starting with Sleep Like It Matters—made progress feel effortless. New buyers, don't hesitate: pick this up and start Month 1 right now.",
  },
  {
    name: "Ranganayaki",
    rating: 5,
    highlight: "Worksheets that turn plans into daily action",
    quote:
      "I printed the Commitment Contract and 30-Day Habit Tracker right after downloading the PDF, and checking off each box kept me motivated without stress. If you want a friendly, research-backed guide you will actually finish and use, buy this eBook.",
  },
  {
    name: "Harshan",
    rating: 5,
    highlight: "Helped me save money and reclaim my focus",
    quote:
      "The chapters on automating savings and reclaiming attention gave me immediate wins in the very first week. 'Never miss twice' removed all the guilt when a tough day happened. Highly recommend this playbook to anyone ready to make this year count.",
  },
];

export const FAQS: FaqItem[] = [
  {
    question: "What is The No Excuses Year?",
    answer:
      "The No Excuses Year is a 35-page practical digital guide built around twelve common life resolutions—covering health, money, habits, sleep, skills, career, relationships, and focus. Every chapter turns one goal into research-backed rules, excuse-busting answers, a five-step plan, three if-then plans, a seven-day starter schedule, pitfalls to avoid, and a weekly scorecard.",
  },
  {
    question: "What format is the eBook available in?",
    answer:
      "It is delivered as a clean, universal PDF file (The_No_Excuses_Year.pdf) formatted for crisp reading and printable worksheets.",
  },
  {
    question: "How will I receive the eBook?",
    answer:
      "Immediately after completing your purchase, you will receive instant digital access to download The_No_Excuses_Year.pdf.",
  },
  {
    question: "Is this suitable for beginners?",
    answer:
      "Yes. Every chapter starts with a Minimum Viable Day—the smallest version you can still do on a tired or busy day—and a gentle 7-day starter week designed so you can begin before you feel ready.",
  },
  {
    question: "Do I need to follow all twelve resolutions at once?",
    answer:
      "No. The book explicitly advises against trying all twelve on January 1st. Instead, pick one to three priorities for the next 90 days, or follow the 12-Month Roadmap one focus per month.",
  },
  {
    question: "Does the eBook include a yearly roadmap?",
    answer:
      "Yes. \"Your 12-Month Roadmap\" gives you a suggested month-by-month sequence from Sleep in Month 1 through Investing in People in Month 12, powered by the Stacking Rule using each habit's Minimum Viable Day.",
  },
  {
    question: "Does it include practical worksheets?",
    answer:
      "Yes. Included at the back of the book are two ready-to-use worksheets: Your Commitment Contract and the 30-Day Habit Tracker with a Weekly Scorecard table.",
  },
  {
    question: "Can I read it on my phone, tablet, or computer?",
    answer:
      "Yes. Because it is a standard PDF eBook, it opens cleanly on iOS, Android, iPads/tablets, macOS, Windows, and any modern browser or PDF reader, and you can print the worksheets anytime.",
  },
  {
    question: "Is the purchase a physical book or a digital download?",
    answer:
      "This is a 100% digital eBook download. No physical copy is shipped, which means you get instant access right after checkout.",
  },
  {
    question: "What should I do if I have trouble downloading the eBook?",
    answer:
      "If you encounter an issue downloading the file, use the support email listed in the footer with your purchase confirmation so we can assist you promptly.",
  },
];
