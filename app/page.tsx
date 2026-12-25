import { Contact } from "@/components/contact"
import { FeatureCard } from "@/components/feature-card"
import { Skills } from "@/components/skills"
import { featuredArticles } from "@/data/articles"
import { featuredProjects } from "@/data/projects"
import { site } from "@/data/site"

export default function HomePage() {
  return (
    <>
      <section className="wrap hero">
        <div className="hero-top">
          <p>Hi, I&apos;m {site.name}, a software engineer and technical writer.</p>
          <span className="badge">Open to full-time and freelance work</span>
        </div>
        <h1>I build software and write the guides that explain it.</h1>
        <p className="hero-text">
          Right now I&apos;m working on Tilly, a farm notebook you talk to. I also write for Vultr Docs and the Galaxy
          Cloud blog, mostly about getting things running on a server.
        </p>
        <div className="hero-actions">
          <a className="button button-light" href="#work">
            See my work
          </a>
          <a className="button button-glass" href="#contact">
            Say hello
          </a>
        </div>
      </section>

      <section id="work" className="work" aria-label="Work">
        <div className="disc disc-blue" aria-hidden="true" />
        <div className="disc disc-orange" aria-hidden="true" />
        <div className="wrap cards">
          <FeatureCard
            id="built"
            title="What I've built"
            href="/work"
            linkLabel="See all projects"
            items={featuredProjects.map((p) => ({
              name: p.name,
              text: p.what,
              url: p.url,
              label: `${p.name}: see the code`,
            }))}
          />
          <FeatureCard
            id="written"
            title="What I've written"
            href="/writing"
            linkLabel="See all articles"
            items={featuredArticles.map((a) => ({
              name: a.name,
              text: `${a.title}. ${a.site}`,
              url: a.url,
              label: `${a.name}: ${a.title}, on ${a.site}`,
              source: a.site,
            }))}
          />
        </div>
      </section>

      <Skills />
      <Contact />
    </>
  )
}
