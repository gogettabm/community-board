
function Card({ name, description, category, link }) {
  return (
    <div className="card">
      <h3>{name}</h3>
      <span className="category">{category}</span>
      <p>{description}</p>
      {link && <a href={link} target="_blank">Learn More</a>}
    </div>
  );
}

export default Card;