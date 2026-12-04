import { useState } from "react"

import type { BookingData, Page } from "@/types"
import { apartments } from "@/data/siteData"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"

export default function Booking({
  booking,
  setBooking,
  navigate,
}: {
  booking: BookingData
  setBooking: (b: BookingData) => void
  navigate: (p: Page) => void
}) {
  const [step, setStep] = useState(1)
  const [confirmed, setConfirmed] = useState(false)
  const update = (key: keyof BookingData, value: string) =>
    setBooking({ ...booking, [key]: value })
  const selected =
    apartments.find((a) => booking.apartment === a.name) || apartments[0]
  const nights =
    booking.checkIn && booking.checkOut
      ? Math.round(
          (new Date(`${booking.checkOut}T00:00:00`).getTime() -
            new Date(`${booking.checkIn}T00:00:00`).getTime()) /
            86400000,
        )
      : 0
  const canDates = Boolean(booking.checkIn && booking.checkOut && nights >= 7)
  if (confirmed)
    return (
      <main className="confirmation">
        <div className="confirmation-mark">
          <Icon name="check" size={42} />
        </div>
        <span className="eyebrow">Request received</span>
        <h1>Your stay begins here.</h1>
        <p>
          Thank you, {booking.firstName}. Your reservation request for{" "}
          <strong>{booking.apartment || "your apartment stay"}</strong> has been
          prepared. In a live integration, an acknowledgement email would now be
          sent to {booking.email} while the property team checks availability.
        </p>
        <div className="confirmation-card">
          <span>Reservation request</span>
          <strong>SS-{Math.floor(10000 + Math.random() * 89999)}</strong>
          <div>
            <p>
              Check in
              <br />
              <b>{booking.checkIn}</b>
            </p>
            <p>
              Check out
              <br />
              <b>{booking.checkOut}</b>
            </p>
            <p>
              Guests
              <br />
              <b>{booking.guests}</b>
            </p>
          </div>
        </div>
        <Button onClick={() => navigate("home")}>
          Return home <Icon name="arrow" size={18} />
        </Button>
      </main>
    )
  return (
    <main className="booking-page">
      <section className="booking-top">
        <button className="back-link" onClick={() => navigate("home")}>
          ← Return to site
        </button>
        <span className="eyebrow">Book your stay</span>
        <h1>Let’s plan your time with us.</h1>
        <div className="steps">
          {["Your stay", "Your details", "Review"].map((s, i) => (
            <div className={step >= i + 1 ? "current" : ""} key={s}>
              <span>{i + 1}</span>
              <p>{s}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="booking-workspace">
        <div className="booking-form">
          {step === 1 && (
            <div>
              <span className="eyebrow">Step 01</span>
              <h2>When are you coming?</h2>
              <p>
                Choose your dates and the number of people staying. All bookings
                require a minimum of seven nights.
              </p>
              <div className="date-fields">
                <label>
                  Check in
                  <input
                    type="date"
                    value={booking.checkIn}
                    onChange={(e) => update("checkIn", e.target.value)}
                  />
                </label>
                <label>
                  Check out
                  <input
                    type="date"
                    value={booking.checkOut}
                    onChange={(e) => update("checkOut", e.target.value)}
                  />
                </label>
              </div>
              <label>
                Number of guests
                <select
                  value={booking.guests}
                  onChange={(e) => update("guests", e.target.value)}
                >
                  {[1, 2, 3, 4, 5, 6].map((n) => (
                    <option key={n} value={n}>
                      {n} {n === 1 ? "guest" : "guests"}
                    </option>
                  ))}
                </select>
              </label>
              {booking.checkIn && booking.checkOut && !canDates && (
                <p className="error-copy">
                  Please choose a stay of at least seven nights.
                </p>
              )}
              <Button
                onClick={() => canDates && setStep(2)}
                className={!canDates ? "disabled" : ""}
              >
                Continue <Icon name="arrow" size={18} />
              </Button>
            </div>
          )}
          {step === 2 && (
            <div>
              <span className="eyebrow">Step 02</span>
              <h2>Tell us about you.</h2>
              <p>
                We’ll use these details to prepare your reservation request.
              </p>
              <div className="form-row">
                <label>
                  First name
                  <input
                    value={booking.firstName}
                    onChange={(e) => update("firstName", e.target.value)}
                    placeholder="First name"
                  />
                </label>
                <label>
                  Last name
                  <input
                    value={booking.lastName}
                    onChange={(e) => update("lastName", e.target.value)}
                    placeholder="Last name"
                  />
                </label>
              </div>
              <label>
                Email address
                <input
                  type="email"
                  value={booking.email}
                  onChange={(e) => update("email", e.target.value)}
                  placeholder="you@example.com"
                />
              </label>
              <label>
                Phone / WhatsApp
                <input
                  value={booking.phone}
                  onChange={(e) => update("phone", e.target.value)}
                  placeholder="+220"
                />
              </label>
              <label>
                Anything we should know? <small>(optional)</small>
                <textarea
                  rows={3}
                  value={booking.notes}
                  onChange={(e) => update("notes", e.target.value)}
                  placeholder="Arrival time, accessibility needs..."
                />
              </label>
              <div className="step-actions">
                <Button kind="outline" onClick={() => setStep(1)}>
                  Back
                </Button>
                <Button
                  onClick={() =>
                    booking.firstName &&
                    booking.lastName &&
                    booking.email &&
                    setStep(3)
                  }
                  className={
                    !(booking.firstName && booking.lastName && booking.email)
                      ? "disabled"
                      : ""
                  }
                >
                  Review stay <Icon name="arrow" size={18} />
                </Button>
              </div>
            </div>
          )}
          {step === 3 && (
            <div>
              <span className="eyebrow">Step 03</span>
              <h2>Review your request.</h2>
              <p>Please make sure everything looks right before submitting.</p>
              <div className="review-block">
                <div>
                  <span>Apartment</span>
                  <strong>{booking.apartment || "Any apartment type"}</strong>
                </div>
                <div>
                  <span>Dates</span>
                  <strong>
                    {booking.checkIn} → {booking.checkOut}
                  </strong>
                  <button onClick={() => setStep(1)}>Edit</button>
                </div>
                <div>
                  <span>Guests</span>
                  <strong>
                    {booking.guests} guest{booking.guests !== "1" ? "s" : ""}
                  </strong>
                </div>
                <div>
                  <span>Guest</span>
                  <strong>
                    {booking.firstName} {booking.lastName}
                    <small>{booking.email}</small>
                  </strong>
                  <button onClick={() => setStep(2)}>Edit</button>
                </div>
              </div>
              <div className="prototype-notice">
                <Icon name="shield" />
                <p>
                  <strong>Reservation request only</strong>This front-end
                  prototype does not check live availability or take payment. A
                  booking integration is required before launch.
                </p>
              </div>
              <div className="step-actions">
                <Button kind="outline" onClick={() => setStep(2)}>
                  Back
                </Button>
                <Button onClick={() => setConfirmed(true)}>
                  Submit reservation <Icon name="arrow" size={18} />
                </Button>
              </div>
            </div>
          )}
        </div>
        <aside className="stay-summary">
          <img src={selected.image} alt="" />
          <span className="eyebrow">Your stay</span>
          <h3>{booking.apartment || "Apartment stay"}</h3>
          <div>
            <p>
              Check in <strong>{booking.checkIn || "—"}</strong>
            </p>
            <p>
              Check out <strong>{booking.checkOut || "—"}</strong>
            </p>
            <p>
              Guests <strong>{booking.guests}</strong>
            </p>
          </div>
          {booking.apartment && (
            <p className="total">
              <span>Minimum stay</span>
              <strong>7 nights</strong>
            </p>
          )}
        </aside>
      </section>
    </main>
  )
}
