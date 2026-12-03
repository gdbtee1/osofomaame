import { ArrowDownRight } from 'lucide-react'

export default function Mission() {
  return (
    <section id="about" className="foundation-mission">
      <div className="site-container">

        <div className="section-marker">
          <span className="section-eyebrow">Our purpose</span>
          <span className="section-marker-line" />
        </div>

        <div className="mission-layout" data-reveal="soft">

          <h2 className="editorial-heading mission-heading">
            A stronger village.
            <br />
            <em>A brighter future.</em>
          </h2>

          <div className="mission-copy">
            <p className="mission-lead">
              Every child deserves to grow up surrounded
              by belonging, opportunity and a community
              that believes in their potential.
            </p>

            <p>
              Osofomaame exists to support Black children,
              youth and families impacted by foster care
              through community-centered advocacy,
              meaningful relationships and culturally
              responsive resources.
            </p>

            <a href="#impact" className="editorial-link">
              Understand the need
              <ArrowDownRight size={18} />
            </a>
          </div>

        </div>

        <div className="mission-signature">
          Community is at the heart of everything we do.
        </div>

      </div>
    </section>
  )
}
