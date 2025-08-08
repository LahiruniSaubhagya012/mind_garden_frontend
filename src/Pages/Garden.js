import React, { useEffect, useState } from 'react';
import PlantCard from '../Component/Plantcard';
import './garden.css';

function Garden() {
  const [plants, setPlants] = useState([]);
  const [mood, setMood] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    const savedPlants = JSON.parse(localStorage.getItem('plants')) || [];
    setPlants(savedPlants);
  }, []);

  const handlePlant = () => {
    if (!mood || !note) return;

    const newPlant = {
      id: Date.now(),
      emotion: { mood, note },
      createdAt: new Date().toISOString(),
    };

    const updatedPlants = [newPlant, ...plants];
    setPlants(updatedPlants);

    localStorage.setItem('plants', JSON.stringify(updatedPlants));

    setMood('');
    setNote('');
  };

  return (
    <div>
      <h2>Emotional Garden</h2>
      <p>Plant your feelings and watch your emotional garden grow 🌸</p>

      <div className="plant-form">
        <select value={mood} onChange={(e) => setMood(e.target.value)}>
          <option value="">Select mood</option>
          <option value="happy">Happy 😊</option>
          <option value="sad">Sad 😢</option>
          <option value="angry">Angry 😠</option>
          <option value="calm">Calm 😌</option>
          <option value="anxious">Anxious 🌸</option>
        </select>

        <input
          type="text"
          placeholder="Write your emotion note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        <button onClick={handlePlant}>Plant Emotion 🌱</button>
      </div>

      <div className="plant-cards">
        {plants.map((plant) => (
          <PlantCard
            key={plant.id}
            mood={plant.emotion.mood}
            note={plant.emotion.note}
            createdAt={plant.createdAt}
          />
        ))}
      </div>
    </div>
  );
}

export default Garden;
