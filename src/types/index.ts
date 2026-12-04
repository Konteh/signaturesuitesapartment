export type Page = "home" | "apartments" | "detail" | "stay-options" | "amenities" | "about" | "contact" | "booking"

export type BookingData = {
  checkIn: string
  checkOut: string
  guests: string
  apartment: string
  firstName: string
  lastName: string
  email: string
  phone: string
  notes: string
}

export type StayFilter = "all" | "2-bedrooms" | "3-bedrooms" | "studio"
export type GalleryKey = "living" | "bedrooms" | "building" | "details" | "dining"

export type GalleryCollection = {
  title: string
  intro: string
  images: { src: string; alt: string }[]
}
