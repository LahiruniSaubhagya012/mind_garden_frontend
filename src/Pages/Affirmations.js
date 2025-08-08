import React, { useState } from 'react';
import Navbar from '../Component/Navbar';
import './affirmation.css';

const affirmationVideos = {
  "Self-Love & Confidence": [
    {
      title: "Self Love",
      url: "https://www.youtube.com/embed/VklC7YlrE9E?si=nNQ0ynYwTvEkRj_9"
    },
    {
      title: "Boost Your Confidence",
      url: "https://www.youtube.com/embed/VklC7YlrE9E?si=t3vzJVJAiGBvAAHW"
    },
    {
      title: "Self Love",
      url: "https://www.youtube.com/embed/L9hT0Lr4048?si=a2IH8kbubufNmHDA"
    },
    {
      title: "Boost Your Confidence",
      url: "https://www.youtube.com/embed/sjTFjwjK56c?si=C0tbiO464EUdZ_P8"
    }
  ],
  "Motivation & Strength": [
    {
      title: "Morning Motivation",
      url: "https://www.youtube.com/embed/WYyUAW9-mx4?si=OnK_rpvRpH0JxWjv"
    },
     {
      title: "Morning Motivation",
      url: "https://www.youtube.com/embed/ZssjZnsN4Gg?si=ujCFRvYGBcKwvdav"
    },
    {
      title: "Affirmations for Strength",
      url: "https://www.youtube.com/embed/SVakIcrbKoU?si=NxkGYme57Ygzw1iU"
    },
    {
      title: "Affirmations for Strength",
      url: "https://www.youtube.com/embed/efZFARmGyMs?si=xJWn-PNn8ggz-x04"
    }
  ],
  "Joy & Positivity": [
    {
      title: "Joyful Affirmations",
      url: "https://www.youtube.com/embed/rcoXu3T96TE?si=wqnogxT0ChdJW9fB"
    },
     {
      title: "Joyful Affirmations",
      url: "https://www.youtube.com/embed/RhuhLc69hF0?si=VmelYZG7Lyr9V_qd"
    }
  ],
  "Healing & Peace": [
    {
      title: "Deep Healing Meditation",
      url: "https://www.youtube.com/embed/_JG9xVTBN7U?si=ADN1NWCuIM47-zXJ"
    },
    {
      title: "Deep Healing Meditation",
      url: "https://www.youtube.com/embed/oS6KlpzDNS0?si=nKnW_7Rla4cLfsbh"
    }
  ],
  "Love & Relationships": [
    {
      title: "Attract Loving Relationships",
      url: "https://www.youtube.com/embed/Sb3P4Lt9mR8?si=QV7M9Vp3c-1OS2JV"
    },
    {
      title: "Attract Loving Relationships",
      url: "https://www.youtube.com/embed/hBB5rUm2jmw?si=N4ByTeBGw77VpAZl"
    }
  ],
  "Abundance & Prosperity": [
    {
      title: "Abundance Affirmation",
      url: "https://www.youtube.com/embed/UKLPr0whc9Q?si=qhw6tjuUrkhwAMdV"
    },
    {
      title: "Abundance Affirmation",
      url: "https://www.youtube.com/embed/RH7WXZDptXY?si=JMltjMPwNxhMwR3t"
    }
  ]
};


const affirmationData = {
  "Self-Love & Confidence": [
    "I fully accept myself as I am and honor every part of my journey with compassion and love.",
    "I speak to myself with kindness, and I treat myself with the same respect I offer others.",
    "I walk with confidence, knowing that my presence alone brings light to the world.",
    "I embrace my imperfections because they make me beautifully human and wonderfully unique.",
    "I am not afraid to take up space, to shine, and to speak my truth unapologetically.",
    "I release all doubts and celebrate the incredible person I am becoming.",
    "I trust in my voice, my vision, and my value in this world.",
    "Every day, I grow more comfortable in my own skin and radiate inner peace.",
    "I am worthy of all the love, success, and joy life has to offer simply because I exist.",
    "My confidence inspires others, and my self-love heals generations."
  ],

  "Motivation & Strength": [
    "I carry within me a fire that fuels determination, no matter how many times I fall.",
    "I am the author of my story, and each page I turn shows my strength and courage.",
    "Even on the hardest days, I rise, because my dreams are stronger than my doubts.",
    "I push forward with relentless spirit, knowing that success is shaped by effort and faith.",
    "I have the resilience to turn every setback into a stepping stone toward greatness.",
    "I am not afraid to work hard because I believe in the beauty of my vision.",
    "My inner power is unstoppable, and nothing can shake the foundation of my will.",
    "Challenges do not weaken me; they sharpen my skills and strengthen my soul.",
    "I am capable of achieving anything I set my heart and mind to.",
    "My potential is limitless, and every action I take brings me closer to my dreams."
  ],

  "Joy & Positivity": [
    "I choose joy as my default setting, and I create moments of happiness wherever I go.",
    "Even the smallest moments are opportunities to feel wonder, laughter, and delight.",
    "My heart is light, my mind is clear, and my spirit dances in the joy of being alive.",
    "Gratitude is my guide, and through it, I find beauty in even the simplest things.",
    "Positivity flows through me and lifts everyone I meet with its warmth and light.",
    "Each day is a precious gift, and I greet it with a smile and an open heart.",
    "Laughter nourishes my soul and connects me with the vibrant energy of life.",
    "I welcome unexpected blessings and joyful surprises into my experience.",
    "I release negativity and make space for calm, clarity, and compassion.",
    "I am a magnet for happiness, and my joy creates ripples that uplift the world."
  ],

  "Healing & Peace": [
    "I am gently healing from all wounds, finding peace in my breath, and light in my soul.",
    "I release all that weighs me down and invite tranquility to fill every corner of my being.",
    "My past does not define me. I am free to create a peaceful present and a beautiful future.",
    "With each breath, I return to a state of harmony, forgiveness, and wholeness.",
    "I honor my emotions and allow myself to feel, release, and rise in peace.",
    "The light within me grows stronger as I let go of pain and embrace calm.",
    "Healing is not linear, and I give myself permission to move gently and lovingly.",
    "I am patient with myself as I bloom in my own time and trust the rhythm of my life.",
    "My body is a temple, and I treat it with rest, nourishment, and sacred respect.",
    "I am grounded, centered, and protected in the peaceful energy of love."
  ],

  "Love & Relationships": [
    "I attract relationships that nourish my soul and reflect the love I give myself.",
    "My heart is a wellspring of love, and I give it freely, knowing it always returns.",
    "I create bonds rooted in honesty, kindness, and mutual respect.",
    "Love is my natural state, and I express it with warmth, empathy, and understanding.",
    "I deserve to be deeply loved, fully seen, and gently held by those I care for.",
    "I communicate with clarity and compassion, strengthening every connection I build.",
    "I am grateful for the love I receive and cherish the love I am able to give.",
    "Every relationship I have is an opportunity to grow, heal, and share joy.",
    "I allow love to flow into every corner of my life, transforming all that it touches.",
    "My energy attracts healthy, harmonious, and heart-centered relationships."
  ],

  "Abundance & Prosperity": [
    "I am aligned with the energy of abundance, and the universe constantly supports me.",
    "Prosperity flows into my life from expected and unexpected sources.",
    "I am worthy of financial freedom, and I receive money with ease and gratitude.",
    "Every day I take inspired steps toward my dreams, and wealth follows naturally.",
    "I believe in the infinite possibilities that surround me, and I embrace them boldly.",
    "My skills, ideas, and creativity are valuable, and they attract abundant rewards.",
    "I live in a state of gratitude, and abundance expands around me effortlessly.",
    "Money is a tool I use wisely to create a life of purpose, joy, and freedom.",
    "I am open to new opportunities that bring wealth and elevate my life experience.",
    "The universe delights in blessing me with prosperity in every area of my life."
  ]
};

function Affirmations() {
  const [selectedCategory, setSelectedCategory] = useState("Self-Love & Confidence");
  const [searchTerm, setSearchTerm] = useState("");

  const affirmations = affirmationData[selectedCategory];

  const filteredAffirmations = affirmations.filter((a) =>
    a.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="affirmation-page">
      <Navbar />
      <h2>Affirmations</h2>
      <p>Select a category or search for something uplifting ✨</p>

      <div className="category-buttons">
        {Object.keys(affirmationData).map((category) => (
          <button
            key={category}
            className={category === selectedCategory ? 'active' : ''}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <input
        type="text"
        placeholder="Search affirmations..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-box"
      />

      <div className="video-section">
            <h3>🌟 Related Videos</h3>
            <div className="video-grid">
              {affirmationVideos[selectedCategory]?.map((video, index) => (
                <div key={index} className="video-card">
                  <iframe
                    width="100%"
                    height="215"
                    src={video.url}
                    title={video.title}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                  <p className="video-title">{video.title}</p>
                </div>
              ))}
          </div>
        </div>

      <ul className="affirmation-list">
        {filteredAffirmations.length > 0 ? (
          filteredAffirmations.map((a, index) => (
            <li key={index} className="affirmation-item">{a}</li>
          ))
        ) : (
          <li className="no-results">No affirmations found.</li>
        )}
      </ul>

    </div>
  );
}

export default Affirmations;