import { images } from "@/data/siteData"
import PageHero from "@/components/layout/PageHero"
import SectionHeading from "@/components/ui/SectionHeading"

export default function About() {
  return (
    <main>
      <PageHero
        eyebrow="The Signature story"
        title="A better space to stay."
        text="Furnished serviced accommodation for short and extended stays in Bijilo, The Gambia."
        image={images.exterior}
      />
      <section className="section about-intro">
        <span className="eyebrow">Our philosophy</span>
        <div>
          <h2>A great stay begins with the right space.</h2>
          <p>
            Located in Bijilo, Signature Suites Apartment provides comfortable,
            fully furnished accommodation for guests seeking quality, privacy
            and flexibility. Our single property features four two-bedroom
            apartments, four three-bedroom apartments and one studio.
          </p>
          <p>
            Whether you're visiting for a week, staying for a few months or
            looking for a longer-term home, your accommodation is designed
            around your comfort.
          </p>
        </div>
      </section>
      <section className="about-images">
        <img src={images.building2} alt="Refined lounge interior" />
        <img src={images.suite} alt="Quiet corner of the apartment" />
      </section>
      <section className="section values">
        <SectionHeading
          eyebrow="What guides us"
          title="Simple things, done beautifully."
          center
        />
        <div>
          <article>
            <span>01</span>
            <h3>Comfort first</h3>
            <p>
              Every choice begins with how it will make you feel—at ease, cared
              for and completely at home.
            </p>
          </article>
          <article>
            <span>02</span>
            <h3>Genuine welcome</h3>
            <p>
              Our hospitality is warm, personal and rooted in the generous
              spirit of The Gambia.
            </p>
          </article>
          <article>
            <span>03</span>
            <h3>Thoughtful detail</h3>
            <p>
              From the layout of a room to the way we greet you, nothing is too
              small to consider.
            </p>
          </article>
        </div>
      </section>
    </main>
  )
}
