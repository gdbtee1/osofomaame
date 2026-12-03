import { useState } from 'react'
import { Pause, Play } from 'lucide-react'

const partners = [
  {
    name: 'Steelcase Foundation',
    logo: import.meta.env.BASE_URL + 'logos/partners/steelcase-foundation.png',
  },
  {
    name: 'Aqume Foundation',
    logo: import.meta.env.BASE_URL + 'logos/partners/aqume-foundation.png',
  },
  {
    name: 'Grand Rapids Community Foundation',
    logo: import.meta.env.BASE_URL + 'logos/partners/grand-rapids-community-foundation.png',
  },
]

function PartnerLogo({ partner }: {
  partner: typeof partners[number]
}) {
  const [failed, setFailed] = useState(false)

  return (
    <div className="partner-logo-item">
      {failed ? (
        <span className="partner-logo-fallback">
          {partner.name}
        </span>
      ) : (
        <img
          src={partner.logo}
          alt={partner.name}
          onError={() => setFailed(true)}
          decoding="async"
        />
      )}
    </div>
  )
}

export default function Partners() {
  const [paused, setPaused] = useState(false)

  return (
    <section
      className="partners-marquee-section"
      aria-labelledby="partners-heading"
    >
      <div className="site-container">

        <div className="partners-section-heading">
          <span className="partners-heading-line" />

          <h2 id="partners-heading">
            Together with our foundation partners
          </h2>

          <span className="partners-heading-line" />
        </div>

        <div
          className={`partners-marquee ${
            paused ? 'is-paused' : ''
          }`}
        >
          <div className="partners-track">

            {[0, 1].map(group => (
              <div
                className="partners-group"
                key={group}
                aria-hidden={group === 1 ? true : undefined}
              >
                {[...partners, ...partners].map((partner, index) => (
                  <div
                    key={`${partner.name}-${index}`}
                    aria-hidden={index >= partners.length
                      ? true
                      : undefined}
                  >
                    <PartnerLogo partner={partner} />
                  </div>
                ))}
              </div>
            ))}

          </div>
        </div>

        <div className="partners-controls">
          <button
            type="button"
            onClick={() => setPaused(!paused)}
            aria-label={paused
              ? 'Resume logo animation'
              : 'Pause logo animation'}
            className="partners-pause"
          >
            {paused ? <Play size={13} /> : <Pause size={13} />}
          </button>
        </div>

      </div>
    </section>
  )
}
