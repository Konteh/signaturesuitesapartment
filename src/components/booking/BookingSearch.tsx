import type { BookingData } from "@/types"
import { apartments } from "@/data/siteData"
import Button from "@/components/ui/Button"
import Icon from "@/components/ui/Icon"

export default function BookingSearch({
  booking,
  setBooking,
  search,
}: {
  booking: BookingData
  setBooking: (data: BookingData) => void
  search: () => void
}) {
  return (
    <div className="search-bar">
      <label>
        <span>Check in</span>
        <div>
          <Icon name="calendar" />
          <input
            aria-label="Check-in date"
            type="date"
            value={booking.checkIn}
            onChange={(e) =>
              setBooking({ ...booking, checkIn: e.target.value })
            }
          />
        </div>
      </label>
      <label>
        <span>Check out</span>
        <div>
          <Icon name="calendar" />
          <input
            aria-label="Check-out date"
            type="date"
            value={booking.checkOut}
            onChange={(e) =>
              setBooking({ ...booking, checkOut: e.target.value })
            }
          />
        </div>
      </label>
      <label>
        <span>Guests</span>
        <div>
          <Icon name="user" />
          <select
            aria-label="Number of guests"
            value={booking.guests}
            onChange={(e) => setBooking({ ...booking, guests: e.target.value })}
          >
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <option key={n} value={n}>
                {n} {n === 1 ? "guest" : "guests"}
              </option>
            ))}
          </select>
        </div>
      </label>
      <label>
        <span>Accommodation</span>
        <div>
          <Icon name="bed" />
          <select
            aria-label="Accommodation type"
            value={
              apartments.find((item) => booking.apartment.includes(item.name))
                ?.name || ""
            }
            onChange={(e) =>
              setBooking({ ...booking, apartment: e.target.value })
            }
          >
            <option value="">Any type</option>
            {apartments.map((item) => (
              <option key={item.name} value={item.name}>
                {item.name}
              </option>
            ))}
          </select>
        </div>
      </label>
      <Button onClick={search} kind="gold">
        Check availability <Icon name="arrow" size={18} />
      </Button>
    </div>
  )
}
