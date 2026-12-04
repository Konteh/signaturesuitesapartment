import { useEffect, useState } from "react"

import type { GalleryCollection } from "@/types"
import Icon from "@/components/ui/Icon"

export default function PropertyGallery({
  collection,
  close,
}: {
  collection: GalleryCollection
  close: () => void
}) {
  const [activeImage, setActiveImage] = useState(0)

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close()
      if (event.key === "ArrowRight") {
        setActiveImage((current) => (current + 1) % collection.images.length)
      }
      if (event.key === "ArrowLeft") {
        setActiveImage(
          (current) =>
            (current - 1 + collection.images.length) % collection.images.length,
        )
      }
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.addEventListener("keydown", handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKey)
    }
  }, [close, collection.images.length])

  const showPrevious = () =>
    setActiveImage(
      (current) =>
        (current - 1 + collection.images.length) % collection.images.length,
    )
  const showNext = () =>
    setActiveImage((current) => (current + 1) % collection.images.length)

  return (
    <div
      className="property-gallery"
      role="dialog"
      aria-modal="true"
      aria-label={`${collection.title} gallery`}
    >
      <div className="property-gallery__top">
        <div>
          <span className="eyebrow">Signature Suites · A look inside</span>
          <h2>{collection.title}</h2>
          <p>{collection.intro}</p>
        </div>
        <button
          className="property-gallery__close"
          onClick={close}
          aria-label="Close gallery"
        >
          <Icon name="close" size={24} />
        </button>
      </div>
      <div className="property-gallery__stage">
        <figure>
          <img
            src={collection.images[activeImage].src}
            alt={collection.images[activeImage].alt}
          />
          <figcaption>
            <span>{collection.images[activeImage].alt}</span>
            <span>
              {String(activeImage + 1).padStart(2, "0")} /{" "}
              {String(collection.images.length).padStart(2, "0")}
            </span>
          </figcaption>
        </figure>
        <div className="property-gallery__rail">
          {collection.images.map((image, index) => (
            <button
              key={image.src}
              className={index === activeImage ? "active" : ""}
              onClick={() => setActiveImage(index)}
              aria-label={`View image ${index + 1}: ${image.alt}`}
            >
              <img src={image.src} alt="" />
              <span>{String(index + 1).padStart(2, "0")}</span>
            </button>
          ))}
        </div>
        <div className="property-gallery__controls">
          <button onClick={showPrevious} aria-label="Previous image">
            ←
          </button>
          <button onClick={showNext} aria-label="Next image">
            →
          </button>
        </div>
      </div>
    </div>
  )
}
