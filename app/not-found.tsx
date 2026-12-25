import Link from "next/link"

export default function NotFound() {
  return (
    <section className="wrap list-page">
      <h1>This page does not exist</h1>
      <p className="list-intro">The address may be old. My projects and articles are all on one page.</p>
      <p className="hero-actions">
        <Link className="button button-light" href="/work">
          See my work
        </Link>
      </p>
    </section>
  )
}
