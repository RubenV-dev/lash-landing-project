const Card = ({ title, description, color }) => {
  return (
    <div class={`card bg-${color}`}>
      <h2>{title}</h2>
      <p>{description}</p>
    </div>
  );
};

export default Card;
