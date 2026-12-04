import { useEffect, useState } from "react"

import type { BookingData, GalleryKey, Page, StayFilter } from "@/types"
import {
  amenityItems,
  apartments,
  galleryCollections,
  images,
} from "@/data/siteData"
import ApartmentCard from "@/components/apartments/ApartmentCard"
import PropertyGallery from "@/components/apartments/PropertyGallery"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"
import SectionHeading from "@/components/ui/SectionHeading"

export default function Home({
  navigate,
  booking,
  setBooking,
}: {
  navigate: (page: Page) => void
  booking: BookingData
  setBooking: (data: BookingData) => void
}) {
  const heroSlides = [
    {
      image: images.hero,
      label: "Thoughtful living spaces",
      position: "center 52%",
    },
    {
      image: images.hero1,
      label: "Furnished for everyday comfort",
      position: "center 48%",
    },
    {
      image: images.hero2,
      label: "Room for short and extended stays",
      position: "center 55%",
    },
  ]
  const [heroSlide, setHeroSlide] = useState(0)
  const [stayFilter, setStayFilter] = useState<StayFilter>("all")
  const [openGallery, setOpenGallery] = useState<GalleryKey | null>(null)
  const filteredApartments = apartments.filter((apartment) => {
    if (stayFilter === "all") return true
    if (stayFilter === "studio") return apartment.beds === 0
    if (stayFilter === "2-bedrooms") return apartment.beds === 2
    return apartment.beds === 3
  })
  const destinationCategories: {
    key: GalleryKey
    name: string
    note: string
    image: string
  }[] = [
    {
      key: "living",
      name: "Living spaces",
      note: "Spaces to settle into",
      image: images.living,
    },
    {
      key: "bedrooms",
      name: "Bedrooms",
      note: "Quiet rooms for deep rest",
      image: images.bedroom,
    },
    {
      key: "building",
      name: "The building",
      note: "Your private Bijilo base",
      image: images.exterior,
    },
    {
      key: "details",
      name: "Apartment details",
      note: "Considered finishes throughout",
      image: images.detail,
    },
    {
      key: "dining",
      name: "Dining spaces",
      note: "Room to gather",
      image: images.dining,
    },
  ]

  useEffect(() => {
    const timer = window.setInterval(
      () => setHeroSlide((current) => (current + 1) % heroSlides.length),
      6000,
    )
    return () => window.clearInterval(timer)
  }, [heroSlides.length])

  return (
    <>
      <main>
        <section className="hero">
          <div className="hero-slider" aria-live="polite">
            {heroSlides.map((slide, index) => (
              <img
                key={slide.image}
                className={index === heroSlide ? "active" : ""}
                src={slide.image}
                alt={
                  index === heroSlide
                    ? `${slide.label} at Signature Suites`
                    : ""
                }
                style={{ objectPosition: slide.position }}
              />
            ))}
            <div className="hero-slider-shade" />
          </div>
          <div className="hero-content">
            <span className="eyebrow">
              Premium serviced accommodation · Bijilo
            </span>
            <h1>
              Your space.
              <br /> Your comfort.
              <br />
              <em>Your stay.</em>
            </h1>
            <p>
              A welcoming collection of fully furnished apartments in Bijilo,
              The Gambia—created for visitors, families and professionals
              seeking a beautiful place to stay for a week, several months or
              longer.
            </p>
            <div className="hero-actions">
              <Button kind="dark" onClick={() => navigate("apartments")}>
                Explore apartments <Icon name="arrow" size={17} />
              </Button>
              <button className="text-link" onClick={() => navigate("contact")}>
                Enquire about a stay <Icon name="arrow" size={17} />
              </button>
            </div>
          </div>
          <div className="hero-slider-controls">
            <button
              onClick={() =>
                setHeroSlide(
                  (heroSlide - 1 + heroSlides.length) % heroSlides.length,
                )
              }
              aria-label="Previous hero image"
            >
              ←
            </button>
            <div>
              {heroSlides.map((slide, index) => (
                <button
                  key={slide.label}
                  className={index === heroSlide ? "active" : ""}
                  onClick={() => setHeroSlide(index)}
                  aria-label={`Show ${slide.label}`}
                />
              ))}
            </div>
            <span>
              0{heroSlide + 1} / 0{heroSlides.length}
            </span>
            <button
              onClick={() => setHeroSlide((heroSlide + 1) % heroSlides.length)}
              aria-label="Next hero image"
            >
              →
            </button>
          </div>
        </section>

        <section className="section apartments-preview">
          <div className="reference-heading">
            <div>
              <span className="eyebrow">Our apartments</span>
              <h2>
                One address.
                <br />
                <em>Three ways to stay.</em>
              </h2>
            </div>
            <button
              className="text-link"
              onClick={() => navigate("apartments")}
            >
              View all stays <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="stay-filters">
            {[
              ["all", "All stays"],
              ["2-bedrooms", "2 bedrooms"],
              ["3-bedrooms", "3 bedrooms"],
              ["studio", "Studio"],
            ].map(([filter, label]) => (
              <button
                key={filter}
                className={stayFilter === filter ? "active" : ""}
                aria-pressed={stayFilter === filter}
                onClick={() => setStayFilter(filter as StayFilter)}
              >
                {label}
              </button>
            ))}
          </div>
          <div
            className={`featured-grid ${
              filteredApartments.length === 1 ? "featured-grid--single" : ""
            }`}
            aria-live="polite"
          >
            {filteredApartments.map((a) => (
              <div key={a.name}>
                <ApartmentCard
                  apartment={a}
                  open={() => {
                    setBooking({ ...booking, apartment: a.name })
                    navigate("detail")
                  }}
                  book={() => {
                    setBooking({ ...booking, apartment: a.name })
                    navigate("contact")
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        <section className="experience section">
          <div className="experience-image">
            <img
              src={images.coast}
              alt="Palm-framed beach on the Gambian coast"
            />
          </div>
          <div className="experience-copy">
            <span className="eyebrow">The neighbourhood</span>
            <h2>
              One property.
              <br /> One convenient
              <br />
              <em>Bijilo location.</em>
            </h2>
            <h3>What makes our location special?</h3>
            <p>
              Every accommodation type is offered at one Signature Suites
              building in Bijilo. Enjoy private apartment living from a single,
              convenient base in The Gambia.
            </p>
            <button className="text-link" onClick={() => navigate("contact")}>
              View location details <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>

        <section className="section destination-section">
          <div className="reference-heading">
            <div>
              <span className="eyebrow">A look inside</span>
              <h2>
                Explore the property.
                <br />
                <em>Picture your stay.</em>
              </h2>
            </div>
            <button
              className="text-link"
              onClick={() => navigate("apartments")}
            >
              Explore apartments <Icon name="arrow" size={16} />
            </button>
          </div>
          <div className="destination-grid">
            {destinationCategories.map((item, index) => (
              <button
                key={item.key}
                className={index === 0 ? "destination-main" : ""}
                onClick={() => setOpenGallery(item.key)}
                aria-haspopup="dialog"
              >
                <img src={item.image} alt="" />
                <span>
                  <small>{item.note}</small>
                  <strong>{item.name}</strong>
                  <em>
                    Explore <Icon name="arrow" size={13} />
                  </em>
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="section amenities-preview">
          <SectionHeading
            eyebrow="Why Signature Suites"
            title="One property. More ways to feel at home."
            text="A furnished, private and flexible place to stay in Bijilo, whether your plans last a week or a year."
            center
          />
          <div className="amenities-row">
            {amenityItems.slice(0, 4).map((item) => (
              <div className="amenity-mini" key={item.title}>
                <span>
                  <Icon name={item.icon} size={25} />
                </span>
                <h4>{item.title}</h4>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="center-action">
            <button className="text-link" onClick={() => navigate("amenities")}>
              Discover all amenities <Icon name="arrow" size={17} />
            </button>
          </div>
        </section>

        <section className="testimonial">
          <div className="quote-mark">“</div>
          <blockquote>
            A comfortable space. A flexible stay. A signature experience.
          </blockquote>
          <p>
            Signature Suites Apartment <span>·</span> Bijilo, The Gambia
          </p>
        </section>

        <section className="section cta">
          <div>
            <span className="eyebrow eyebrow--light">Your stay awaits</span>
            <h2>
              Find your space at
              <br /> Signature Suites.
            </h2>
          </div>
          <div>
            <p>Explore our apartments and request your next stay in Bijilo.</p>
            <Button kind="light" onClick={() => navigate("contact")}>
              Enquire about your stay <Icon name="arrow" size={18} />
            </Button>
          </div>
        </section>
      </main>
      {openGallery && (
        <PropertyGallery
          key={openGallery}
          collection={galleryCollections[openGallery]}
          close={() => setOpenGallery(null)}
        />
      )}
    </>
  )
}
