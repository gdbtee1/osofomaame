import { ArrowUpRight, ArrowDownRight } from 'lucide-react'

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="foundation-hero"
    >
      <div className="site-container">

        <div className="hero-overline">
          <span>Rooted in community</span>
          <span className="hero-overline-line" />
          <span>Grand Rapids, Michigan</span>
        </div>

        <div className="hero-layout">

          <div className="hero-content">

            <h1 id="hero-heading" className="hero-heading">
              Every child
              <br className="hidden lg:block" />
              {' '}deserves
              <br className="hidden lg:block" />
              {' '}<em>a village.</em>
            </h1>

            <p className="hero-description">
              Supporting Black children, youth and families
              impacted by foster care. Building a future
              grounded in community, culture and belonging.
            </p>

            <div className="hero-actions">

              <a href="#programs" className="primary-button">
                Explore our work
                <ArrowUpRight size={19} />
              </a>

              <a href="#about" className="editorial-link">
                Discover our mission
                <ArrowDownRight size={18} />
              </a>

            </div>

          </div>

          <figure className="hero-figure">

            <div className="hero-image-wrapper">
              <img
                src={import.meta.env.BASE_URL + "images/community-hero.jpg"}
                alt="Children and community members participating in an Osofomaame community event"
                className="hero-image"
                fetchPriority="high"
                width={323}
                height={431}
              />

              <div className="hero-image-label">
                Community in action.
              </div>
            </div>

            <figcaption className="hero-caption">
              <span>The Osofomaame village</span>
              <span>Michigan, USA</span>
            </figcaption>

          </figure>

        </div>

        <div className="hero-bottom">
          <span>Advocacy. Community. Belonging.</span>
          <span className="hero-bottom-brand">
            We are the village.
          </span>
        </div>

      </div>
    </section>
  )
}
