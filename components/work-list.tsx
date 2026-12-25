"use client"

import Link from "next/link"
import { useState } from "react"
import { articleGroups } from "@/data/articles"
import { projectGroups } from "@/data/projects"
import { ArrowOut } from "./arrow-out"

type View = "projects" | "writing"
type Row = { name: string; url: string; what?: string; tag?: string }

const rows: Record<View, { group: string; items: Row[] }[]> = {
  projects: projectGroups.map((g) => ({
    group: g.group,
    items: g.items.map((p) => ({ name: p.name, url: p.url, what: p.what, tag: `${p.tech} · ${p.year}` })),
  })),
  writing: articleGroups.map((g) => ({
    group: g.site,
    items: g.items.map((a) => ({ name: a.title, url: a.url })),
  })),
}

const text = {
  projects: {
    title: "Everything I've built",
    intro: "From the apps I work on now to the small ones behind my guides. All the code is on GitHub.",
    search: "Search projects",
    noun: "project",
  },
  writing: {
    title: "Everything I've written",
    intro: "Guides and stories about servers, Node.js, AI and the problems I had to solve.",
    search: "Search articles",
    noun: "article",
  },
}

const count = (groups: { items: Row[] }[]) => groups.reduce((sum, g) => sum + g.items.length, 0)

export function WorkList({ view }: { view: View }) {
  const [query, setQuery] = useState("")
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)
  const groups = rows[view]
    .map((g) => ({
      group: g.group,
      items: g.items.filter((row) => {
        const all = [row.name, row.what, row.tag, g.group].join(" ").toLowerCase()
        return words.every((word) => all.includes(word))
      }),
    }))
    .filter((g) => g.items.length > 0)
  const found = count(groups)
  const t = text[view]
  const status =
    words.length === 0
      ? ""
      : found === 0
        ? 'Nothing found. Try a shorter word, such as "node".'
        : `${found} ${t.noun}${found === 1 ? "" : "s"} found`

  return (
    <div className={`wrap list-page list-${view}`}>
      <Link className="back" href="/">
        Back to home
      </Link>
      <h1>{t.title}</h1>
      <p className="list-intro">{t.intro}</p>
      <div className="list-tools">
        <nav aria-label="Choose what to see" className="tabs">
          <Link href="/work" scroll={false} aria-current={view === "projects" ? "page" : undefined}>
            Projects ({count(rows.projects)})
          </Link>
          <Link href="/writing" scroll={false} aria-current={view === "writing" ? "page" : undefined}>
            Writing ({count(rows.writing)})
          </Link>
        </nav>
        <input
          type="search"
          aria-label={t.search}
          placeholder={t.search}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>
      <p role="status" className="list-status">
        {status}
      </p>
      {groups.map((g) => (
        <section key={g.group} className="list-group">
          <h2>{g.group}</h2>
          <ul role="list">
            {g.items.map((row) => (
              <li key={row.url} className="row">
                <div className="row-body">
                  <h3>
                    <a className="row-link" href={row.url}>
                      {row.name}
                    </a>
                  </h3>
                  {row.what && <p>{row.what}</p>}
                  {row.tag && <p className="row-tag">{row.tag}</p>}
                </div>
                <ArrowOut />
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
