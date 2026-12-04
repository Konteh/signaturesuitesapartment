import { apartments } from "@/data/siteData"
import Icon from "@/components/ui/Icon"

export default function ApartmentCard({
  apartment,
  open,
  book,
}: {
  apartment: typeof apartments[number]
  open: () => void
  book: () => void
}) {
  return (
    <article className="apartment-card">
      <button
        className="card-image"
        onClick={open}
        aria-label={`View ${apartment.name}`}
      >
        <img src={apartment.image} alt={`${apartment.name} interior`} />
        <span>
          View suite <Icon name="arrow" size={17} />
        </span>
      </button>
      <div className="card-content">
        <div>
          <span className="card-kicker">{apartment.type}</span>
          <h3>{apartment.name}</h3>
        </div>
        <p>{apartment.note}</p>
        <div className="card-meta">
          <span>
            <Icon name="bed" size={18} />{" "}
            {apartment.beds
              ? `${apartment.beds} bedrooms`
              : "Studio accommodation"}
          </span>
          <span>
            <Icon name="calendar" size={18} /> 7-night minimum
          </span>
        </div>
        <div className="card-footer">
          <span className="card-rate">
            From <strong>${apartment.rate}</strong> / night
          </span>
          <button onClick={book}>
            Enquire now <Icon name="arrow" size={17} />
          </button>
        </div>
      </div>
    </article>
  )
}
