import { ArrowDownRight } from 'lucide-react'

const comparisons = [
  {
    value: 16,
    label: "Black children as a share of Michigan's child population",
  },
  {
    value: 29,
    label: "Black children as a share of Michigan's foster care population",
  },
]

export default function Impact() {
  return (
    <section id="impact" className="foundation-impact">
      <div className="site-container">

        <div className="section-marker impact-marker">
          <span className="section-eyebrow">Understanding the need</span>
          <span className="section-marker-line" />
        </div>

        <div className="impact-intro" data-reveal="soft">
          <h2 className="editorial-heading">
            The numbers
            <br />
            tell a story.
          </h2>

          <p>
            Understanding the disproportionate
            representation of Black children in foster
            care is an important step toward meaningful
            and lasting change.
          </p>
        </div>

        <div className="impact-data" data-reveal="soft">

          <div className="impact-feature">
            <span className="impact-number">10,000+</span>
            <p>Children in Michigan's foster care system.</p>
          </div>

          <div className="impact-comparisons">
            {comparisons.map(item => (
              <div className="impact-comparison" key={item.label}>

                <div className="impact-comparison-header">
                  <p>{item.label}</p>
                  <strong>{item.value}%</strong>
                </div>

                <div
                  className="impact-track"
                  role="img"
                  aria-label={`${item.value}%: ${item.label}`}
                >
                  <div
                    className="impact-fill"
                    style={{ width: `${item.value}%` }}
                  />
                </div>

              </div>
            ))}

            <div className="impact-axis" aria-hidden="true">
              <span>0%</span>
              <span>25%</span>
              <span>50%</span>
              <span>75%</span>
              <span>100%</span>
            </div>
          </div>

        </div>

        <div className="impact-footer">
          <small>
            Preliminary figures — source and reporting
            year pending confirmation.
          </small>

          <a href="#programs">
            See how we're responding
            <ArrowDownRight size={18} />
          </a>
        </div>

      </div>
    </section>
  )
}
