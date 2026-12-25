export type Project = {
  name: string
  what: string
  tech: string
  year: number
  url: string
}

export type ProjectGroup = { group: string; items: Project[] }

// Add a new project to the top of its group. The counts on the page update by themselves.
export const projectGroups: ProjectGroup[] = [
  {
    group: "AI apps and agents",
    items: [
      {
        name: "Tilly",
        what: "A farm notebook you talk to. It turns what you say into records.",
        tech: "TypeScript, Next.js",
        year: 2026,
        url: "https://github.com/techsplot/tilly",
      },
      {
        name: "Invoice and expense agent",
        what: "Reads invoices and receipts and checks them against rules. I'm still building it.",
        tech: "TypeScript",
        year: 2026,
        url: "https://github.com/techsplot/invoice-expense-autopilot",
      },
      {
        name: "DevAssistant",
        what: "Reads my GitHub notifications and Gmail, then plans my day.",
        tech: "TypeScript",
        year: 2026,
        url: "https://github.com/techsplot/dev-assistant",
      },
      {
        name: "Memory API",
        what: "Gives an AI assistant a memory that lasts between chats.",
        tech: "TypeScript, Express",
        year: 2026,
        url: "https://github.com/techsplot/mem0-express-api",
      },
      {
        name: "FarmMind",
        what: "The groundwork for a farming assistant: the API and the database. The AI part is not built.",
        tech: "TypeScript",
        year: 2026,
        url: "https://github.com/techsplot/farmmind",
      },
      {
        name: "GoalOS",
        what: "Plans a goal week by week, using what worked for other people.",
        tech: "React, Node.js",
        year: 2026,
        url: "https://github.com/techsplot/goalOS",
      },
      {
        name: "Mood movie finder",
        what: "Pick a mood and ask for a film that fits it.",
        tech: "React",
        year: 2026,
        url: "https://github.com/techsplot/mood_movie_recommender",
      },
      {
        name: "AgentGuard",
        what: "A demo dashboard that decides what an AI agent is allowed to do.",
        tech: "TypeScript, React",
        year: 2025,
        url: "https://github.com/techsplot/Agentguard_new",
      },
      {
        name: "LectureLab AI",
        what: "Turns a lecture into lessons, a summary and an article.",
        tech: "TypeScript, React",
        year: 2025,
        url: "https://github.com/techsplot/lecture-ai",
      },
      {
        name: "Disaster relief dashboard",
        what: "Tracks relief supplies and can text volunteers.",
        tech: "TypeScript, React",
        year: 2025,
        url: "https://github.com/techsplot/diaster_relief",
      },
      {
        name: "API Blok",
        what: "Documentation for APIs, with search and an AI helper. Built with a team.",
        tech: "Next.js",
        year: 2025,
        url: "https://github.com/techsplot/api_blok",
      },
    ],
  },
  {
    group: "Web apps and APIs",
    items: [
      {
        name: "Smart Health backend",
        what: "Appointments, prescriptions and pharmacy orders for a clinic.",
        tech: "Python, FastAPI",
        year: 2025,
        url: "https://github.com/techsplot/smart-health-backend",
      },
      {
        name: "Budget planner backend",
        what: "Tracks spending, budgets and savings goals.",
        tech: "Node.js",
        year: 2025,
        url: "https://github.com/techsplot/ai-budget-planner-backend",
      },
      {
        name: "Task API",
        what: "A small API for creating and reading tasks.",
        tech: "Node.js, Express",
        year: 2025,
        url: "https://github.com/techsplot/taskapi",
      },
      {
        name: "News app",
        what: "Shows news stories from a free news API.",
        tech: "Node.js, Express",
        year: 2025,
        url: "https://github.com/techsplot/newsapp",
      },
      {
        name: "Quote API",
        what: "Sends back a random quote. Packed with Docker.",
        tech: "Node.js, Docker",
        year: 2025,
        url: "https://github.com/techsplot/quote-api",
      },
      {
        name: "Product store",
        what: "A store page where you can add, edit and delete products.",
        tech: "React, Node.js",
        year: 2024,
        url: "https://github.com/techsplot/productstore",
      },
    ],
  },
  {
    group: "Built for my guides",
    items: [
      {
        name: "Meteor and Stripe payments",
        what: "The payment demo behind my Galaxy Cloud guide.",
        tech: "JavaScript, Meteor",
        year: 2026,
        url: "https://github.com/techsplot/meteor-stripe-demo",
      },
      {
        name: "Meteor auto deploy",
        what: "The app that deploys itself in my GitHub Actions guide.",
        tech: "JavaScript, Meteor",
        year: 2026,
        url: "https://github.com/techsplot/cicd-meteorgalaxy",
      },
      {
        name: "Authentik sign-in test",
        what: "The small app I used to test sign-in for my Vultr guide.",
        tech: "Node.js",
        year: 2025,
        url: "https://github.com/techsplot/authentik-oauth2-test",
      },
    ],
  },
]

// The 3 projects on the home page.
export const featuredProjects = [
  {
    name: "Tilly",
    what: "Tell it what you did on the farm today, in your own words. It keeps the record for you.",
    url: "https://github.com/techsplot/tilly",
  },
  {
    name: "DevAssistant",
    what: "It reads my GitHub notifications and Gmail, then gives me a plan for the day.",
    url: "https://github.com/techsplot/dev-assistant",
  },
  {
    name: "Memory API",
    what: "It gives an AI assistant a memory, so it still knows you in the next chat.",
    url: "https://github.com/techsplot/mem0-express-api",
  },
]
