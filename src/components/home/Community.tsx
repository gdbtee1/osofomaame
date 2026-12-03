import { ArrowUpRight } from 'lucide-react'

export default function Community() {
  return (
    <section className="foundation-community">
      <div className="site-container">

        <div className="section-marker">
          <span className="section-eyebrow">
            The people behind our purpose
          </span>
          <span className="section-marker-line" />
        </div>

        <div className="community-layout">

          <figure className="community-figure" data-reveal="soft">
            <img
              src={import.meta.env.BASE_URL + "images/community-story.jpg"}
              alt="Community gathering organized by Osofomaame"
              loading="lazy"
              onError={event => {
                const image = event.currentTarget

                if (!image.dataset.fallback) {
                  image.dataset.fallback = 'true'
                  image.src = import.meta.env.BASE_URL + 'images/community-hero.jpg'
                }
              }}
            />

            <figcaption>
              Community, connection and belonging.
            </figcaption>
          </figure>

          <div className="community-content" data-reveal="soft">

            <span className="section-eyebrow">
              More than an organization
            </span>

            <h2 className="editorial-heading">
              It takes
              <br />
              <em>a village.</em>
            </h2>

            <p>
              A village is more than a place. It is the people
              who show up, the relationships we build and
              the collective commitment to making sure
              every child feels seen and supported.
            </p>

            <p>
              Together, we can create a community where
              children and families have opportunities
              to grow, connect and thrive.
            </p>

            <a href="#get-involved" className="primary-button">
              Become part of the village
              <ArrowUpRight size={19} />
            </a>

          </div>

        </div>
      </div>
    </section>
  )
}
