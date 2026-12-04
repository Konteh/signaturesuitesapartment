import { useState } from "react"

import type { BookingData, Page } from "@/types"
import { amenityItems, apartments, images } from "@/data/siteData"
import BookingSearch from "@/components/booking/BookingSearch"
import PropertyGallery from "@/components/apartments/PropertyGallery"
import Icon from "@/components/ui/Icon"

export default function Detail({
  navigate,
  booking,
  setBooking,
}: {
  navigate: (p: Page) => void
  booking: BookingData
  setBooking: (b: BookingData) => void
}) {
  const [galleryOpen, setGalleryOpen] = useState(false)
  const apt =
    apartments.find((item) => booking.apartment.includes(item.name)) ||
    apartments[0]
  return (
    <main>
      <div className="detail-title section">
        <div>
          <button className="back-link" onClick={() => navigate("apartments")}>
            ← All apartments
          </button>
          <span className="eyebrow">{apt.type}</span>
          <h1>{apt.name}</h1>
        </div>
        <p>{apt.note}</p>
      </div>
      <section className="gallery">
        {apt.gallery.images.slice(0, 4).map((image, index) => (
          <img
            key={image.src}
            className={index === 0 ? "gallery-main" : ""}
            src={image.src}
            alt={image.alt}
          />
        ))}
        <button
          onClick={() => setGalleryOpen(true)}
          aria-haspopup="dialog"
        >
          View all photos <span>{apt.gallery.images.length}</span>
        </button>
      </section>
      <section className="section detail-layout">
        <div className="detail-copy">
          <div className="quick-facts">
            <span>
              <Icon name="bed" />{" "}
              {apt.beds ? `${apt.beds} bedrooms` : "Studio layout"}
            </span>
            <span>
              <Icon name="calendar" /> 7-night minimum
            </span>
            <span>
              <Icon name="pin" /> Signature Suites, Bijilo
            </span>
          </div>
          <h2>
            Room to arrive,
            <br />
            space to unwind.
          </h2>
          <p>
            {apt.description}
          </p>
          <hr />
          <h3>Accommodation overview</h3>
          <div className="sleep-grid">
            <div>
              <Icon name="bed" size={26} />
              <strong>
                {apt.beds ? `${apt.beds}-bedroom layout` : "Studio layout"}
              </strong>
              <span>
                Exact bed arrangements to be confirmed by the property.
              </span>
            </div>
            <div>
              <Icon name="calendar" size={26} />
              <strong>Flexible rental period</strong>
              <span>From one week to several months or up to one year.</span>
            </div>
          </div>
          <hr />
          <h3>What this place offers</h3>
          <div className="offers-grid">
            {amenityItems.map((item) => (
              <span key={item.title}>
                <Icon name={item.icon} /> {item.title}
              </span>
            ))}
          </div>
        </div>
        <aside className="booking-panel">
          <span>Direct booking enquiry</span>
          <div className="rate-enquiry">
            From <strong>${apt.rate}</strong> per night
          </div>
          <BookingSearch
            booking={booking}
            setBooking={setBooking}
            search={() => {
              setBooking({ ...booking, apartment: apt.name })
              navigate("booking")
            }}
          />
          <small>No payment is taken in this prototype.</small>
        </aside>
      </section>
      <section className="detail-banner">
        <img src={images.coast} alt="Gambian coast" />
        <div>
          <span className="eyebrow eyebrow--light">Good to know</span>
          <h2>
            Easy arrivals.
            <br />
            Unhurried stays.
          </h2>
          <p>
            Minimum stay: seven nights
            <br />
            Monthly and yearly rental enquiries are welcomed.
          </p>
        </div>
      </section>
      {galleryOpen && (
        <PropertyGallery
          collection={apt.gallery}
          close={() => setGalleryOpen(false)}
        />
      )}
    </main>
  )
}
