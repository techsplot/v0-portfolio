export type Skill = { name: string; use: string }

export type SkillGroup = { group: string; items: Skill[] }

export const skillGroups: SkillGroup[] = [
  {
    group: "Frontend",
    items: [
      { name: "TypeScript", use: "I use it for almost everything: Tilly, the invoice agent, DevAssistant and the Memory API." },
      { name: "JavaScript", use: "I built a payment demo with it, using Meteor and Stripe." },
      { name: "React", use: "It runs the screens in Tilly and the invoice dashboard." },
      { name: "Next.js", use: "Tilly and the invoice dashboard are both built on it." },
      { name: "Tailwind CSS", use: "I styled the invoice dashboard with it." },
    ],
  },
  {
    group: "Backend and data",
    items: [
      { name: "Node.js", use: "It runs most of what I build. I also wrote 2 guides about it for Galaxy Cloud." },
      { name: "Express", use: "I used it for the Memory API and the invoice agent." },
      { name: "Python", use: "I use it to test the running services in my LiteLLM, MLflow and Langfuse guides." },
      { name: "PostgreSQL", use: "It keeps the farm records in Tilly, and I set it up in 5 of my Vultr guides." },
      { name: "Redis", use: "I set it up for caching in my Langfuse and Authentik guides." },
    ],
  },
  {
    group: "AI models and memory",
    items: [
      { name: "Nemotron", use: "It turns farm notes into records in Tilly." },
      { name: "Llama", use: "It writes the daily plan in DevAssistant and the replies in the Memory API." },
      { name: "Mem0", use: "It is how the Memory API remembers people." },
      { name: "Qwen", use: "The invoice agent is built to use it." },
    ],
  },
  {
    group: "AI infrastructure",
    items: [
      { name: "Langfuse", use: "I wrote the Vultr guide on running it yourself, so you can see what your AI app is doing." },
      { name: "LiteLLM", use: "I wrote the Vultr guide on using it to put many AI models behind one address." },
      { name: "Qdrant", use: "I wrote the Vultr guide on running it for search by meaning." },
      { name: "MLflow", use: "I wrote the Vultr guide on using it to track machine learning experiments." },
      { name: "Flowise", use: "I wrote the Vultr guide on running it to build AI workflows on a canvas." },
      { name: "LocalAI", use: "I wrote the Vultr guide on using it to run AI models on your own server." },
    ],
  },
  {
    group: "Servers and deployment",
    items: [
      { name: "Docker", use: "It packages Tilly, and 7 of my 8 Vultr guides use it." },
      { name: "Linux", use: "All 8 of my Vultr guides run on it." },
      { name: "Traefik", use: "It sends visitors to the right service in 6 of my Vultr guides." },
      { name: "GitHub Actions", use: "I used it to deploy a Meteor app in my Galaxy Cloud guide." },
      { name: "Proxmox VE", use: "I wrote a guide on making reusable virtual machines with it." },
      { name: "Cloud-Init", use: "It sets up each new virtual machine in my Proxmox guide." },
    ],
  },
  {
    group: "Security, monitoring and testing",
    items: [
      { name: "HTTPS certificates", use: "I set them up with Let's Encrypt in 6 of my Vultr guides." },
      { name: "OAuth 2.0", use: "I set up sign-in with it in my Authentik guide." },
      { name: "Prometheus", use: "I use it to collect usage numbers in my LiteLLM guide." },
      { name: "Vitest", use: "It runs the 595 tests in Tilly." },
    ],
  },
]
