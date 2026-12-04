import { useEffect, useState } from "react"

import type { BookingData, Page } from "@/types"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import About from "@/pages/About"
import Amenities from "@/pages/Amenities"
import Apartments from "@/pages/Apartments"
import Booking from "@/pages/Booking"
import Contact from "@/pages/Contact"
import Detail from "@/pages/Detail"
import Home from "@/pages/Home"
import StayOptions from "@/pages/StayOptions"

export default function App() {
  const [page, setPage] = useState<Page>("home")
  const [booking, setBooking] = useState<BookingData>({
    checkIn: "",
    checkOut: "",
    guests: "2",
    apartment: "",
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    notes: "",
  })

  const navigate = (next: Page) => {
    setPage(next)
    window.scrollTo({ top: 0, behavior: "smooth" })
  }

  useEffect(() => {
    document.title = "Signature Suites Apartment | Bijilo, The Gambia"
  }, [])

  return (
    <div className="app">
      {page !== "booking" && <Header page={page} navigate={navigate} />}
      {page === "home" && (
        <Home navigate={navigate} booking={booking} setBooking={setBooking} />
      )}
      {page === "apartments" && (
        <Apartments
          navigate={navigate}
          booking={booking}
          setBooking={setBooking}
        />
      )}
      {page === "stay-options" && <StayOptions navigate={navigate} />}
      {page === "detail" && (
        <Detail navigate={navigate} booking={booking} setBooking={setBooking} />
      )}
      {page === "amenities" && <Amenities />}
      {page === "about" && <About />}
      {page === "contact" && <Contact navigate={navigate} />}
      {page === "booking" && (
        <Booking
          booking={booking}
          setBooking={setBooking}
          navigate={navigate}
        />
      )}
      {page !== "booking" && <Footer navigate={navigate} />}
    </div>
  )
}
