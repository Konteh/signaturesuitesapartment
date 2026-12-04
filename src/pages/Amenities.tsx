import { amenityItems, images } from "@/data/siteData"
import PageHero from "@/components/layout/PageHero"
import Icon from "@/components/ui/Icon"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Amenities() {
  return (
    <main>
      <PageHero
        eyebrow="Your stay, simplified"
        title="What comes with your stay."
        text="A clear view of the accommodation experience currently confirmed by Signature Suites."
        image={images.lounge}
      />
      <section className="section amenities-page">
        <SectionHeading
          eyebrow="Apartment essentials"
          title="Comfort, privacy and flexibility."
          text="Only confirmed accommodation features are shown. Detailed property facilities will be added when verified by the business."
        />
        <div className="amenities-grid">
          {amenityItems.map((item) => (
            <article key={item.title}>
              <span>
                <Icon name={item.icon} size={28} />
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
      </section>
      <section className="split-feature">
        <img
          src={images.dining}
          alt="A well-equipped apartment kitchen and dining space"
        />
        <div>
          <span className="eyebrow">Made for longer stays</span>
          <h2>Settle in, your way.</h2>
          <p>
            Choose a furnished apartment with the space and rental period that
            best fits your time in The Gambia.
          </p>
          <ul>
            <li>
              <Icon name="check" /> Furnished accommodation
            </li>
            <li>
              <Icon name="check" /> Private apartment living
            </li>
            <li>
              <Icon name="check" /> Weekly, monthly and extended arrangements
            </li>
          </ul>
        </div>
      </section>
    </main>
  )
}
