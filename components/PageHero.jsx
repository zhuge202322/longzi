export default function PageHero({ eyebrow, title, description, image }) {
  return (
    <section className="page-hero">
      <img src={image} alt="" aria-hidden="true" />
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}
