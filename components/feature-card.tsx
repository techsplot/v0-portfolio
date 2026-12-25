import Link from "next/link"
import { ArrowOut } from "./arrow-out"

type Item = { name: string; text: string; url: string; label: string; source?: string }

type Props = { id: string; title: string; href: string; linkLabel: string; items: Item[] }

/** With a mouse, the texts appear on hover. On touch screens they are always visible. */
export function FeatureCard({ id, title, href, linkLabel, items }: Props) {
  return (
    <article className="glass card" aria-labelledby={`${id}-title`}>
      <h2 id={`${id}-title`}>{title}</h2>
      <ul role="list" className="rows">
        {items.map((item) => (
          <li key={item.url} className="row">
            <div className="row-body">
              <h3>
                <a className="row-link" href={item.url} aria-label={item.label}>
                  {item.name}
                </a>
              </h3>
              <p className="row-text">{item.text}</p>
            </div>
            {item.source && (
              <span className="row-source" aria-hidden="true">
                {item.source}
              </span>
            )}
            <ArrowOut />
          </li>
        ))}
      </ul>
      <Link className="see-all" href={href} aria-label={linkLabel}>
        <span>See all</span>
        <span className="see-all-fill" aria-hidden="true" />
        <span className="see-all-icon" aria-hidden="true">
          <ArrowNext />
          <ArrowNext />
        </span>
      </Link>
    </article>
  )
}

function ArrowNext() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      <path d="M3.5 10H16M11 5L16 10L11 15" />
    </svg>
  )
}
