"use client"

import { useState } from "react"
import { skillGroups } from "@/data/skills"

export function Skills() {
  const [skill, setSkill] = useState(skillGroups[0].items[0])

  return (
    <section id="skills" className="wrap skills">
      <h2 className="section-title">What I work with</h2>
      <p className="section-text">Pick one and I&apos;ll tell you where I&apos;ve used it.</p>
      <p className="section-text skill-use" aria-live="polite">
        <strong>{skill.name}:</strong> {skill.use}
      </p>
      <div className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.group} className="glass skill-group">
            <h3>{group.group}</h3>
            <div className="chips">
              {group.items.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  className="chip"
                  aria-pressed={item.name === skill.name}
                  onClick={() => setSkill(item)}
                  onMouseEnter={() => setSkill(item)}
                >
                  {item.name}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
