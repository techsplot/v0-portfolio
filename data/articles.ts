export type Article = { title: string; url: string }

export type ArticleGroup = { site: string; items: Article[] }

// Add a new article to the top of its site. The counts on the page update by themselves.
export const articleGroups: ArticleGroup[] = [
  {
    site: "Vultr Docs",
    items: [
      {
        title: "How to Create Reusable VM Templates with Cloud-Init on Proxmox VE",
        url: "https://docs.vultr.com/how-to-create-reusable-vm-templates-with-cloud-init-on-proxmox-ve",
      },
      {
        title: "How to Deploy Flowise: Open-Source Visual LLM Workflow Builder",
        url: "https://docs.vultr.com/how-to-deploy-flowise-open-source-visual-llm-workflow-builder",
      },
      {
        title: "How to Deploy LiteLLM: Open-Source AI Gateway",
        url: "https://docs.vultr.com/how-to-deploy-litellm-open-source-ai-gateway",
      },
      {
        title: "How to Deploy Qdrant: Open-Source Vector Database for AI Applications",
        url: "https://docs.vultr.com/how-to-deploy-qdrant-open-source-vector-database-for-ai-applications",
      },
      {
        title: "How to Deploy MLflow: Open-Source Machine Learning Experiment Tracking",
        url: "https://docs.vultr.com/how-to-deploy-mlflow-open-source-machine-learning-experiment-tracking",
      },
      {
        title: "How to Deploy Langfuse: Open-Source LLM Observability Platform",
        url: "https://docs.vultr.com/how-to-deploy-langfuse-open-source-llm-observability-platform",
      },
      {
        title: "How to Deploy LocalAI: Self-Hosted AI Model Management Platform",
        url: "https://docs.vultr.com/how-to-deploy-localai-self-hosted-ai-model-management-platform",
      },
      {
        title: "How to Deploy a Self-Hosted OAuth2 Provider on Vultr Using Authentik and Docker Compose",
        url: "https://docs.vultr.com/how-to-deploy-a-self-hosted-oauth2-provider-on-vultr-using-authentik-and-docker-compose",
      },
    ],
  },
  {
    site: "Galaxy Cloud blog",
    items: [
      {
        title: "Understanding DDP and Best Practices for Subscriptions",
        url: "https://blog.galaxycloud.app/understanding-ddp-and-best-practices-for-subscriptions/",
      },
      {
        title: "Meteor + Stripe: Payments from Zero to Deploy",
        url: "https://blog.galaxycloud.app/meteor-stripe-payments-from-zero-to-deploy/",
      },
      {
        title: "Meteor + TypeScript: Setup and Best Practices in 2026",
        url: "https://blog.galaxycloud.app/meteor-typescript-setup-and-best-practices-in-2026/",
      },
      {
        title: "CI/CD for Meteor Apps on Galaxy: Setup from Scratch with GitHub Actions",
        url: "https://blog.galaxycloud.app/ci-cd-for-meteor-apps-on-galaxy-setup-from-scratch-with-github-actions/",
      },
      {
        title: "A Practical Guide to Graceful Shutdown in Node.js Applications",
        url: "https://blog.galaxycloud.app/a-practical-guide-to-graceful-shutdown-in-node-js-applications/",
      },
      {
        title: "Error Handling and Logging in Node.js with Winston",
        url: "https://blog.galaxycloud.app/error-handling-and-logging-in-node-js-with-winston/",
      },
    ],
  },
  {
    site: "DEV Community",
    items: [
      {
        title: "How to Build an AI Dev Assistant with GitHub and Gmail APIs Using Nango",
        url: "https://dev.to/techsplot/how-to-build-an-ai-dev-assistant-with-github-and-gmail-apis-using-nango-346m",
      },
      {
        title: "Your AI has no memory. Here's How to Add One with Node.js and Mem0",
        url: "https://dev.to/techsplot/your-ai-has-no-memory-heres-how-to-add-one-with-nodejs-and-mem0-2fbh",
      },
      {
        title: "Building Reliable Systems in Elixir: The \"Let It Crash\" Philosophy",
        url: "https://dev.to/techsplot/building-reliable-systems-in-elixir-the-let-it-crash-philosophy-dpg",
      },
      {
        title: "Why Learning Elixir (and programming) Still Matters in the AI Era",
        url: "https://dev.to/techsplot/why-learning-elixir-and-programming-still-matters-in-the-ai-era-15jg",
      },
      {
        title: "From Local Model to Production API: A Practical CI/CD Workflow for Machine Learning",
        url: "https://dev.to/techsplot/from-local-model-to-production-api-a-practical-cicd-workflow-for-machine-learning-2l0j",
      },
      {
        title: "AgentGuard: Secure and Govern Your AI Agents with Auth0 for AI",
        url: "https://dev.to/techsplot/agentguard-secure-and-govern-your-ai-agents-with-auth0-for-ai-1gn",
      },
      {
        title: "AI-Powered Disaster Relief Dashboard with KendoReact, Twilio, and Gemini",
        url: "https://dev.to/techsplot/ai-powered-disaster-relief-dashboard-with-kendoreact-twilio-and-gemini-346c",
      },
      {
        title: "Lecture lab AI: Transform Lectures into Summaries, Questions, and Blog Ideas",
        url: "https://dev.to/techsplot/transform-lectures-into-summaries-questions-and-blog-ideas-with-lecture-lab-ai-2e80",
      },
      {
        title: "How to Connect Your Name.com Domain to Netlify: A Beginner's Guide",
        url: "https://dev.to/techsplot/how-to-connect-your-namecom-domain-to-netlify-a-beginners-guide-5fm0",
      },
      {
        title: "What I learned building a GraphQL API with Prisma, SQLite & Node.js (Part 1)",
        url: "https://dev.to/techsplot/what-i-learned-building-a-graphql-api-with-prisma-sqlite-nodejs-2m95",
      },
      {
        title: "How I Optimized Database I/O from 100 Seconds to 3ms Using Multi-Level Indexing",
        url: "https://dev.to/techsplot/how-i-optimized-database-io-from-100-seconds-to-3ms-using-multi-level-indexing-h29",
      },
      {
        title: "Solving the NPM \"Can't Find Path `npm`\" Error on Windows",
        url: "https://dev.to/techsplot/solving-the-npm-cant-find-path-npm-error-on-windows-2658",
      },
      {
        title: "Enhance Your Web Development Skills with These Rare HTML Attributes",
        url: "https://dev.to/techsplot/enhance-your-web-development-skills-with-these-rare-html-attributes-63",
      },
    ],
  },
  {
    site: "Medium",
    items: [
      {
        title: "Error Handling in Elixir: How Processes and Supervisors Keep Systems Running",
        url: "https://medium.com/@techsplot/error-handling-in-elixir-how-processes-and-supervisors-keep-systems-running-a3bb658ce6f5",
      },
      {
        title: "How Meta's Automated Systems Are Punishing Scam Victims in Nigeria",
        url: "https://medium.com/@techsplot/how-metas-automated-systems-are-punishing-scam-victims-in-nigeria-cc8b1c24b2d4",
      },
      {
        title: "A Beginner's Guide to Docker for Web Developers: Run and Understand Your First Container",
        url: "https://javascript.plainenglish.io/a-beginners-guide-to-docker-for-web-developers-run-and-understand-your-first-container-cd646844abbb",
      },
      {
        title: "Client-to-Cluster Optimization: Improving Next.js App Performance on Civo Kubernetes",
        url: "https://javascript.plainenglish.io/client-to-cluster-optimization-improving-next-js-app-performance-on-civo-kubernetes-3bde9346db0f",
      },
      {
        title: "Using GetResponse with Ease: A Comprehensive Guide to Email Marketing",
        url: "https://medium.com/@techsplot/using-getresponse-with-ease-a-comprehensive-guide-to-email-marketing-ab99bab7d910",
      },
    ],
  },
]

// The 3 articles on the home page. "name" is a short version, and "title" is the published one.
export const featuredArticles = [
  {
    name: "Run your own Langfuse",
    site: "Vultr Docs",
    title: "How to Deploy Langfuse: Open-Source LLM Observability Platform",
    url: "https://docs.vultr.com/how-to-deploy-langfuse-open-source-llm-observability-platform",
  },
  {
    name: "Stop a Node.js app safely",
    site: "Galaxy Cloud",
    title: "A Practical Guide to Graceful Shutdown in Node.js Applications",
    url: "https://blog.galaxycloud.app/a-practical-guide-to-graceful-shutdown-in-node-js-applications/",
  },
  {
    name: "Give your AI a memory",
    site: "DEV Community",
    title: "Your AI has no memory. Here's How to Add One with Node.js and Mem0",
    url: "https://dev.to/techsplot/your-ai-has-no-memory-heres-how-to-add-one-with-nodejs-and-mem0-2fbh",
  },
]
