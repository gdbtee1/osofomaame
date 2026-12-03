import { useState } from 'react'
import { ArrowUpRight, Plus, Minus } from 'lucide-react'

const programs = [
  {
    name: 'Children & families',
    title: 'Building a sense of belonging.',
    description:
      'Connecting children and families impacted by foster care with meaningful relationships, community support and culturally responsive resources.',
  },
  {
    name: 'Advocacy & awareness',
    title: 'Making every voice count.',
    description:
      'Encouraging awareness, education and meaningful conversations around the experiences of Black children and families in foster care.',
  },
  {
    name: 'Community engagement',
    title: 'Stronger when we come together.',
    description:
      'Creating opportunities for community members to connect, participate and contribute to a more supportive village.',
  },
]

export default function Programs() {
  const [active, setActive] = useState<number | null>(0)
  const selected = programs[active ?? 0]

  return (
    <section id="programs" className="foundation-programs">
      <div className="site-container">

        <div className="section-marker">
          <span className="section-eyebrow">Our work</span>
          <span className="section-marker-line" />
        </div>

        <div className="programs-intro" data-reveal="soft">
          <h2 className="editorial-heading">
            Creating change
            <br />
            <em>where it matters.</em>
          </h2>

          <p>
            Our work begins with the belief that meaningful
            change happens when communities come together.
          </p>
        </div>

        <div className="programs-desktop">

          <div className="program-navigation">
            {programs.map((program, index) => (
              <button
                key={program.name}
                type="button"
                aria-pressed={active === index}
                onClick={() => setActive(index)}
                className={`program-nav-button ${
                  (active ?? 0) === index ? 'is-active' : ''
                }`}
              >
                <span>{program.name}</span>
                <ArrowUpRight size={22} />
              </button>
            ))}
          </div>

          <div className="program-display" aria-live="polite">
            <p className="section-eyebrow">
              {selected.name}
            </p>

            <h3 className="editorial-heading">
              {selected.title}
            </h3>

            <p className="program-description">
              {selected.description}
            </p>

            <a href="#resources" className="editorial-link">
              Explore resources
              <ArrowUpRight size={18} />
            </a>
          </div>

        </div>

        <div className="programs-mobile">
          {programs.map((program, index) => (
            <div className="program-accordion" key={program.name}>

              <h3>
                <button
                  type="button"
                  aria-expanded={active === index}
                  aria-controls={`program-panel-${index}`}
                  onClick={() =>
                    setActive(active === index ? null : index)
                  }
                >
                  <span>{program.name}</span>
                  {active === index
                    ? <Minus size={22} />
                    : <Plus size={22} />}
                </button>
              </h3>

              <div
                id={`program-panel-${index}`}
                hidden={active !== index}
                className="program-accordion-content"
              >
                <h4 className="editorial-heading">
                  {program.title}
                </h4>

                <p>{program.description}</p>

                <a href="#resources" className="editorial-link">
                  Explore resources
                  <ArrowUpRight size={17} />
                </a>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
