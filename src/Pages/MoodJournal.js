import React, { useEffect, useState } from 'react';
import axios from 'axios';
import Navbar from '../Component/Navbar';
import './moodJournal.css';

function MoodJournal() {
  const [entries, setEntries] = useState([]);
  const [text, setText] = useState('');

  const getAuthHeader = () => ({
    headers: {
      Authorization: `Bearer ${localStorage.getItem('token')}`
    }
  });

  useEffect(() => {
    axios.get('http://localhost:5000/api/journal', getAuthHeader())
      .then(res => setEntries(res.data))
      .catch(err => {
        console.error("Error fetching journal entries:", err);
        alert("Unauthorized access. Please log in again.");
      });
  }, []);

  const addEntry = async () => {
    if (!text.trim()) return;
    try {
      const res = await axios.post('http://localhost:5000/api/journal', { text }, getAuthHeader());
      setEntries([...entries, res.data]);
      setText('');
    } catch (err) {
      console.error("Error adding journal entry:", err);
      alert("Failed to add entry.");
    }
  };

  const deleteEntry = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/api/journal/${id}`, getAuthHeader());
      setEntries(entries.filter(entry => entry._id !== id));
    } catch (err) {
      console.error("Error deleting entry:", err);
      alert("Failed to delete entry.");
    }
  };

  return (

    <div>
      <Navbar/>
      <div className="journal-container">
      <h2 className="journal-title">📝 Mood Journal</h2>

      <div className="entry-input">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="How are you feeling today?"
        />
        <button onClick={addEntry}>Add Entry</button>
      </div>

      <ul className="entry-list">
        {entries.map(entry => (
          <li key={entry._id} className="entry-item">
            <div className="entry-text">{entry.text}</div>
            <button onClick={() => deleteEntry(entry._id)} className="delete-btn">✖</button>
          </li>
        ))}
      </ul>
    </div>
    </div>
  );
}

export default MoodJournal;
