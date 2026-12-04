export default function PageHero({
  eyebrow,
  title,
  text,
  image,
}: {
  eyebrow: string
  title: string
  text: string
  image: string
}) {
  return (
    <section className="page-hero">
      <img src={image} alt="" />
      <div className="page-hero-shade" />
      <div>
        <span className="eyebrow eyebrow--light">{eyebrow}</span>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </section>
  )
}
