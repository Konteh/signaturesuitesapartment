import type { BookingData, Page } from "@/types"
import { apartments, images } from "@/data/siteData"
import PageHero from "@/components/layout/PageHero"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"

export default function Apartments({
  navigate,
  booking,
  setBooking,
}: {
  navigate: (p: Page) => void
  booking: BookingData
  setBooking: (b: BookingData) => void
}) {
  return (
    <main>
      <PageHero
        eyebrow="Three apartment types · One Bijilo property"
        title="Choose your space."
        text="Explore three furnished accommodation types, all located together within the Signature Suites Apartment building."
        image={images.dining}
      />
      <section className="section category-listing">
        <div className="property-fact">
          <strong>3</strong>
          <span>apartment types</span>
          <i />
          <strong>1</strong>
          <span>property in Bijilo</span>
          <i />
          <strong>7</strong>
          <span>night minimum stay</span>
        </div>
        {apartments.map((apartment, index) => (
          <article
            className={`category-row ${
              index % 2 ? "category-row--reverse" : ""
            }`}
            key={apartment.name}
          >
            <button
              className="category-image"
              onClick={() => {
                setBooking({ ...booking, apartment: apartment.name })
                navigate("detail")
              }}
            >
              <img
                src={apartment.image}
                alt={`${apartment.name} placeholder`}
              />
              {/* <span>Property photography placeholder</span> */}
            </button>
            <div className="category-copy">
              <span className="eyebrow">{apartment.type}</span>
              <h2>{apartment.name}</h2>
              <p>{apartment.note}</p>
              <div className="category-facts">
                <span>
                  <Icon name="bed" />{" "}
                  {apartment.beds
                    ? `${apartment.beds} bedrooms`
                    : "Studio layout"}
                </span>
                <span>
                  <Icon name="calendar" /> Minimum 7 nights
                </span>
                <span>
                  <Icon name="pin" /> Bijilo
                </span>
              </div>
              <div className="category-actions">
                <Button
                  onClick={() => {
                    setBooking({ ...booking, apartment: apartment.name })
                    navigate("detail")
                  }}
                >
                  View details <Icon name="arrow" size={17} />
                </Button>
                <button
                  className="text-link"
                  onClick={() => {
                    setBooking({ ...booking, apartment: apartment.name })
                    navigate("booking")
                  }}
                >
                  Book now <Icon name="arrow" size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </section>
    </main>
  )
}
