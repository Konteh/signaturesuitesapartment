import type { Page } from "@/types"
import { images } from "@/data/siteData"
import PageHero from "@/components/layout/PageHero"
import SectionHeading from "@/components/ui/SectionHeading"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"

export default function StayOptions({
  navigate,
}: {
  navigate: (page: Page) => void
}) {
  return (
    <main>
      <PageHero
        eyebrow="Flexible rental arrangements"
        title="Stay for a week. Or make it home."
        text="Signature Suites welcomes short-term visitors and long-term residents at one furnished property in Bijilo."
        image={images.bedroom}
      />
      <section className="section stay-options-intro">
        <SectionHeading
          eyebrow="Choose your stay"
          title="The flexibility to stay your way."
          text="Every booking begins with a minimum of seven nights. From there, enquire about the arrangement that fits your plans."
        />
        <div className="stay-option-grid">
          <article>
            <span>01</span>
            <div>
              <small>From seven nights</small>
              <h2>Short-term stays</h2>
              <p>
                For holidays, business trips, family visits and temporary
                accommodation in The Gambia.
              </p>
              <ul>
                <li>
                  <Icon name="check" /> Minimum stay of one week
                </li>
                <li>
                  <Icon name="check" /> Furnished accommodation
                </li>
                <li>
                  <Icon name="check" /> Dates subject to apartment availability
                </li>
              </ul>
              <Button onClick={() => navigate("booking")}>
                Check your dates <Icon name="arrow" size={17} />
              </Button>
            </div>
          </article>
          <article>
            <span>02</span>
            <div>
              <small>Several months to one year</small>
              <h2>Long-term stays</h2>
              <p>
                For professionals, expatriates and anyone looking for a
                furnished longer-term home in Bijilo.
              </p>
              <ul>
                <li>
                  <Icon name="check" /> Monthly rental arrangements
                </li>
                <li>
                  <Icon name="check" /> Extended stays up to one year
                </li>
                <li>
                  <Icon name="check" /> Rates provided by direct enquiry
                </li>
              </ul>
              <Button kind="outline" onClick={() => navigate("contact")}>
                Enquire about long stays <Icon name="arrow" size={17} />
              </Button>
            </div>
          </article>
        </div>
      </section>
      <section className="stay-options-banner">
        <img src={images.living} alt="Furnished living space placeholder" />
        <div>
          <span className="eyebrow eyebrow--light">
            One property, more flexibility
          </span>
          <h2>Find the space that fits this chapter.</h2>
          <p>
            Compare studio, two-bedroom and three-bedroom accommodation before
            sending your enquiry.
          </p>
          <Button kind="light" onClick={() => navigate("apartments")}>
            Explore apartments <Icon name="arrow" size={17} />
          </Button>
        </div>
      </section>
    </main>
  )
}
