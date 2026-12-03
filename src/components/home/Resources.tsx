import { ArrowUpRight } from 'lucide-react'

const resources = [
  {
    title: 'Foster care information',
    description:
      'Find information about foster care and available support.',
    href: 'https://www.michigan.gov/mdhhs',
    external: true,
  },
  {
    title: 'Community support',
    description:
      'Discover ways to connect with the village.',
    href: '#get-involved',
    external: false,
  },
  {
    title: 'Connect with us',
    description:
      'Reach out to learn more about our organization.',
    href: '#contact',
    external: false,
  },
]

export default function Resources() {
  return (
    <section id="resources" className="foundation-resources">
      <div className="site-container">

        <div className="resources-layout">

          <div className="resources-intro" data-reveal="soft">
            <p className="section-eyebrow">
              Information & support
            </p>

            <h2 className="editorial-heading">
              Resources for
              <br />
              our village.
            </h2>

            <p>
              Meaningful support starts with access
              to the right information.
            </p>
          </div>

          <div className="resources-list">
            {resources.map(resource => (
              <a
                key={resource.title}
                href={resource.href}
                target={resource.external ? '_blank' : undefined}
                rel={resource.external ? 'noopener noreferrer' : undefined}
                className="resource-row"
              >
                <div>
                  <h3>{resource.title}</h3>
                  <p>{resource.description}</p>
                </div>

                <ArrowUpRight size={24} />
              </a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}
