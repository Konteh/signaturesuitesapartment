import type { GalleryCollection, GalleryKey } from "@/types"

export const images = {
  hero: "/images/signature/hero1.webp",
  hero1: "/images/signature/bedrooms/twobedroom/2bedroom2.webp",
  hero2: "/images/signature/bedrooms/outside/outside1.webp",
  living:
    "/images/signature/bedrooms/threebedroom/living.webp",
  suite:
    "/images/signature/bedrooms/twobedroom/suite.webp",
  lounge:
    "/images/signature/bedrooms/twobedroom/lounge.webp",
  dining:
    "/images/signature/dining.webp",
  bedroom:
    "/images/signature/bedrooms/threebedroom/bedroom.webp",
  detail:
    "/images/signature/details.webp",
  building2:
    "/images/signature/bedrooms/outside/building2.webp",
  coast:
    "/images/signature/building.webp",
  exterior:
    "/images/signature/outsite.webp",
  lifestyle:
    "https://images.unsplash.com/photo-1786090741714-4592b4995cb1?auto=format&fit=crop&w=1800&q=86",
  twobedroom:
    "/images/signature/bedrooms/twobedroom/2bedroom.webp",
  threebedroom:
    "/images/signature/bedrooms/threebedroom/3bedroom.webp",
  studio:
    "/images/signature/bedrooms/studio/studio.webp",
}

export const galleryCollections: Record<GalleryKey, GalleryCollection> = {
  living: {
    title: "Living spaces",
    intro: "Calm, generous rooms designed for slow mornings and easy evenings.",
    images: [
      { src: "/images/signature/bedrooms/twobedroom/2bedroom1.webp", alt: "Bright neutral apartment living room" },
      {
        src: "/images/signature/hero2.webp",
        alt: "Modern living room with a sectional sofa and large window",
      },
      {
        src: "/images/signature/bedrooms/threebedroom/3bedroom1.webp",
        alt: "Warm living room with a beige sofa and artwork",
      },
      {
        src: "/images/signature/bedrooms/twobedroom/2bedroom5.webp",
        alt: "Minimal living room with abstract art",
      },
      {
        src: "/images/signature/bedrooms/twobedroom/2bedroom11.webp",
        alt: "Contemporary lounge with a coffee table",
      },
    ],
  },
  bedrooms: {
    title: "Bedrooms",
    intro: "Restful private rooms, layered in soft textures and natural tones.",
    images: [
      { src: images.bedroom, alt: "Serene bedroom at Signature Suites" },
      {
        src: "/images/signature/bedrooms/twobedroom/2bedroom3.webp",
        alt: "Spacious bedroom with modern furniture",
      },
      {
        src: "/images/signature/bedrooms/twobedroom/2bedroom14.webp",
        alt: "Minimal bedroom in soft neutral colours",
      },
      {
        src: "/images/signature/bedrooms/threebedroom/3bedroom9.webp",
        alt: "Bedroom with an arched headboard",
      },
      {
        src: "/images/signature/bedrooms/threebedroom/3bedroom10.webp",
        alt: "Modern bedroom with a dressing table",
      },
    ],
  },
  building: {
    title: "The building",
    intro:
      "A private Bijilo base with a contemporary profile and tropical setting.",
    images: [
      { src: images.exterior, alt: "Modern apartment building exterior" },
      {
        src: "/images/signature/building1.webp",
        alt: "Apartment balconies framed by palm trees",
      },
      {
        src: "/images/signature/bedrooms/outside/pool.webp",
        alt: "Tropical modern apartment facade",
      },
      {
        src: "/images/signature/board.webp",
        alt: "Building and palm trees at sunset",
      },
      {
        src: "/images/signature/building.webp",
        alt: "White apartment building behind a tall palm",
      },
    ],
  },
  details: {
    title: "Apartment details",
    intro:
      "Considered finishes and practical touches that make longer stays feel easy.",
    images: [
      { src: images.detail, alt: "Sculptural chair and apartment details" },
      {
        src: "/images/signature/bedrooms/twobedroom/2bedroom15.webp",
        alt: "Contemporary bathroom vanity and mirror",
      },
      {
        src: "/images/signature/details3.webp",
        alt: "Practical apartment wash area",
      },
      {
        src: "/images/signature/details7.webp",
        alt: "Modern kitchen with counter seating",
      },
      {
        src: "/images/signature/details4.webp",
        alt: "Bright fitted apartment kitchen",
      },
    ],
  },
  dining: {
    title: "Dining spaces",
    intro:
      "Welcoming places to gather, share a meal or settle in with your laptop.",
    images: [
      { src: images.dining, alt: "Warm open-plan apartment dining space" },
      {
        src: "/images/signature/dining1.webp",
        alt: "Wooden dining table and chairs",
      },
      {
        src: "/images/signature/bedrooms/twobedroom/dining1.webp",
        alt: "Dining table beside a large window",
      },
      {
        src: "/images/signature/bedrooms/twobedroom/dining2.webp",
        alt: "Contemporary dining room in neutral tones",
      },
      {
        src: "/images/signature/dining2.webp",
        alt: "Elegant black and white dining setting",
      },
    ],
  },
}

export const apartments = [
  {
    name: "Two-Bedroom Apartment",
    type: "Two-bedroom living",
    beds: 2,
    rate: 125,
    image: images.twobedroom,
    note: "Spacious furnished accommodation for families, couples, professionals and extended stays.",
    description:
      "With two private bedrooms and welcoming shared spaces, this apartment gives families, couples and colleagues room to settle in.",
    gallery: {
      title: "Two-Bedroom Apartment",
      intro: "A closer look at the two-bedroom apartment and its furnished living spaces.",
      images: [
        { src: "/images/signature/bedrooms/twobedroom/2bedroom1.webp" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom3.webp", alt: "Dining and lounge area" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom4.webp", alt: "Dining table and seating" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom7.webp", alt: "Open-plan living area" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom5.webp", alt: "Furnished apartment the loauge area" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom8.webp", alt: "Furnished apartment the loauge area" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom9.webp", alt: "Furnished apartment the loauge area" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom12.webp", alt: "Furnished apartment the loauge area" },
        { src: "/images/signature/bedrooms/twobedroom/2bedroom13.webp", alt: "Furnished apartment the loauge area" },
      ],
    },
  },
  {
    name: "Three-Bedroom Apartment",
    type: "Three-bedroom living",
    beds: 3,
    rate: 165,
    image: images.threebedroom,
    note: "Additional space for larger families, groups, corporate guests and longer stays.",
    description:
      "Three bedrooms offer extra flexibility for larger families, groups and professionals sharing a comfortable furnished home.",
    gallery: {
      title: "Three-Bedroom Apartment",
      intro: "Explore the three-bedroom apartment and its comfortable shared spaces.",
      images: [
        { src: "/images/signature/bedrooms/threebedroom/3bedroom1.webp", alt: "Furnished apartment lounge" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom2.webp", alt: "Furnished apartment lounge" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom4.webp", alt: "Living area with dining space" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom5.webp", alt: "Apartment lounge and dining area" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom3.webp", alt: "Seating area in the apartment" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom6.webp", alt: "Seating area in the apartment" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom7.webp", alt: "Seating area in the apartment" },
        { src: "/images/signature/bedrooms/threebedroom/3bedroom8.webp", alt: "Seating area in the apartment" },
      ],
    },
  },
  {
    name: "Studio Apartment",
    type: "Studio living",
    beds: 0,
    rate: 85,
    image: images.studio,
    note: "A practical furnished private space for individuals and compact stays.",
    description:
      "The studio is a practical private space with a furnished sleeping area, suited to solo guests and compact stays.",
    gallery: {
      title: "Studio Apartment",
      intro: "See the studio apartment alongside its furnished living and dining areas.",
      images: [
        { src: "/images/signature/bedrooms/studio/studio.webp", alt: "Bedroom in the studio apartment" },
        { src: "/images/signature/bedrooms/studio/studio1.webp", alt: "Apartment seating area" },
        { src: "/images/signature/bedrooms/studio/studio2.webp", alt: "Dining table and apartment interior" },
        { src: "/images/signature/bedrooms/studio/studio3.webp", alt: "Open-plan lounge and dining area" },
        { src: "/images/signature/bedrooms/studio/studio4.webp", alt: "Furnished apartment lounge" },
      ],
    },
  },
]

export const amenityItems = [
  {
    icon: "chef",
    title: "Fully furnished",
    text: "Each accommodation type is offered as a furnished place to stay.",
  },
  {
    icon: "bed",
    title: "Private apartment living",
    text: "Your own accommodation within one dedicated residential property.",
  },
  {
    icon: "calendar",
    title: "Flexible stay lengths",
    text: "Stay from a minimum of one week to several months or up to one year.",
  },
  {
    icon: "pin",
    title: "One Bijilo location",
    text: "Every apartment type is offered at the same Signature Suites building.",
  },
  {
    icon: "user",
    title: "Made for every guest",
    text: "Suitable for individuals, couples, families, groups and professionals.",
  },
  {
    icon: "shield",
    title: "Direct booking support",
    text: "Enquire directly with the property team about availability and arrangements.",
  },
]
