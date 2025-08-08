import './plantCard.css';

const PlantCard = ({ mood, note, createdAt }) => {
  const moodColors = {
    happy: '#FFD93D',
    sad: '#A0C4FF',
    angry: '#FF6B6B',
    calm: '#C1FFD7',
    anxious: '#FFC6FF',
  };

  return (
    <div
      className="plant-card"
      style={{ backgroundColor: moodColors[mood] || '#ccc' }}
    >
      <h4>{mood.toUpperCase()}</h4>
      <p>{note}</p>
      <small>{new Date(createdAt).toLocaleDateString()}</small>
    </div>
  );
};

export default PlantCard;