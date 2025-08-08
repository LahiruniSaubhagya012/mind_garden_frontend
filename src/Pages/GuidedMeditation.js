import React, { useState } from "react";
import Navbar from "../Component/Navbar";
import "./guidedMeditation.css";

const guidedMeditations = [
  
  { id: 1, title: "Guided Sleep Meditation", category: "Sleep", src: "https://www.youtube.com/embed/uwEaQk5VeS4?si=ItWm8XWow5e7B4JK" },
  { id: 2, title: "Deep Sleep Meditation for Insomnia", category: "Sleep", src: "https://www.youtube.com/embed/HoKYdHLDuc8?si=8iLS484iCqb6jOqC" },
  { id: 3, title: "Sleep Hypnosis for Relaxation", category: "Sleep", src: "https://www.youtube.com/embed/vxYQMtSuFxw?si=UvvBLjr2GiO_1ZZV" },
  { id: 4, title: "10 Hour Sleep Music", category: "Sleep", src: "https://www.youtube.com/embed/7Cyd3VLhxlE?si=UmPDwNBDsNyvIaPE" },
  { id: 5, title: "Sleep Meditation with Nature Sounds", category: "Sleep", src: "https://www.youtube.com/embed/lFTSv-g3tCI?si=9bY1CYHQ7qi2hjw4" },
  { id: 6, title: "Sleep Guided Meditation & Relaxation", category: "Sleep", src: "https://www.youtube.com/embed/dOUp5xOtnUc?si=6mX1QUBOiXDjuRuX" },
  { id: 7, title: "Yoga Nidra for Sleep", category: "Sleep", src: "https://www.youtube.com/embed/xfu53oGe3I0?si=OyUy_lvlon03wUJW" },
  { id: 8, title: "Sleep Meditation with Binaural Beats", category: "Sleep", src: "https://www.youtube.com/embed/UwRKEjQ4yuo?si=LTUXZArV6q2Udn1o" },
  { id: 9, title: "Relaxing Music & Sleep Meditation", category: "Sleep", src: "https://www.youtube.com/embed/3FNvvCrYLYw?si=JE7sUkQcz0JD1hVy" },
  { id: 10, title: "Sleep Meditation with Affirmations", category: "Sleep", src: "https://www.youtube.com/embed/ZFt1HN53VBw?si=PY_JCa2svvh9wZPv" },

  { id: 11, title: "10-Minute Stress Relief Meditation", category: "Stress", src: "https://www.youtube.com/embed/Gao4-cwXUr0?si=-FYCsmHMeli2YIWa" },
  { id: 12, title: "Guided Meditation for Stress Relief", category: "Stress", src: "https://www.youtube.com/embed/W_xdSwbOQDk?si=u11NJw2RltTfPk8B" },
  { id: 13, title: "Stress Relief Yoga Nidra", category: "Stress", src: "https://www.youtube.com/embed/eXxitYpgNF0?si=cP1cNPlVaM6Rvfy5" },
  { id: 14, title: "Relaxation & Stress Relief", category: "Stress", src: "https://www.youtube.com/embed/6Kj-ye-aYBA?si=bbMptDODiXl2LPnC" },
  { id: 15, title: "Quick Stress Relief Meditation", category: "Stress", src: "https://www.youtube.com/embed/UT3yyEre7PE?si=oehExhUaUUXsGv1u" },
  { id: 16, title: "Stress Relief Visualization", category: "Stress", src: "https://www.youtube.com/embed/IGzC5eLw7og?si=pLqWiRWfbiGUtox1" },
  { id: 17, title: "Calm & Relax Guided Meditation", category: "Stress", src: "https://www.youtube.com/embed/H_uc-uQ3Nkc?si=4SLSDvA3ALD86vfl" },
  { id: 18, title: "Mindfulness Stress Relief", category: "Stress", src: "https://www.youtube.com/embed/tuPW7oOudVc?si=-c4Tk6CIEAUTuI6K" },
  { id: 19, title: "Anxiety and Stress Meditation", category: "Stress", src: "https://www.youtube.com/embed/sG7DBA-mgFY?si=EFgaciGphtiZPU-A" },
  { id: 20, title: "Progressive Muscle Relaxation", category: "Stress", src: "https://www.youtube.com/embed/9yj8mBfHlMk?si=v6aMrptUhckGS51Q" },

  { id: 21, title: "Self-Love Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/TxkyFCeWAxs?si=vqgEes9f0fGmxe4_" },
  { id: 22, title: "Confidence Boost Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/PQeR3RYNBhM?si=4ZfIFA8Z2tUFzTnK" },
  { id: 23, title: "Morning Self-Love Affirmations", category: "Self-Love", src: "https://www.youtube.com/embed/robRtmRLiRM?si=-eAmBE8k6A8IFaPo" },
  { id: 24, title: "Self-Compassion Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/Q7KKOKKdIpI?si=s62k5n92KeosnV1d" },
  { id: 25, title: "Self-Love Guided Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/9rLOzTXe4Ec?si=8FVa27ImIBdRyQuT" },
  { id: 26, title: "Loving Kindness Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/wssradunfAw?si=QWR4rc-qPapb9For" },
  { id: 27, title: "Positive Self-Talk Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/vkQGE1ZJV7o?si=07hraqYpx-BdQMtp" },
  { id: 28, title: "Inner Strength Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/tY3NnodM3Ww?si=CtU1KjOgamu_zHTZ" },
  { id: 29, title: "Self-Worth & Confidence Meditation", category: "Self-Love", src: "https://www.youtube.com/embed/VtUtlYbpwrQ?si=LYEQ9Ga8TC5ZN1xx" },
  { id: 30, title: "Daily Self-Love Practice", category: "Self-Love", src: "https://www.youtube.com/embed/YcZgJX9KsTE?si=VtawENbHxuzIp0Eq" },

  { id: 31, title: "Sinhala Guided Meditation - Relaxation", category: "Sinhala", src: "https://www.youtube.com/embed/clHgmzxllBw?si=BpEXAKgzD-x-NMQM" },
  { id: 32, title: "Sinhala Sleep Meditation", category: "Sinhala", src: "https://www.youtube.com/embed/nXUG1q4dsoI?si=ZD1NLd4Tb9RMss-4" },
  { id: 33, title: "Sinhala Mindfulness Meditation", category: "Sinhala", src: "https://www.youtube.com/embed/-XwKaGsG7fA?si=VBTy2NkF_5aEwB8n" },
  { id: 34, title: "Sinhala Meditation for Peace", category: "Sinhala", src: "https://www.youtube.com/embed/ScP86u-mjZY?si=eWwoQ6DVNqcR-KWD" },
  { id: 35, title: "Sinhala Meditation for Stress Relief", category: "Sinhala", src: "https://www.youtube.com/embed/zJSpWmDNTjQ?si=gXfFFpWXD9oNP-sA" },
  { id: 36, title: "Sinhala Meditation with Chanting", category: "Sinhala", src: "https://www.youtube.com/embed/4lAOXMFjU5I?si=S3udLuHUUgmqWEww" },
  { id: 37, title: "Sinhala Buddhist Meditation", category: "Sinhala", src: "https://www.youtube.com/embed/nJipUGg-Mr8?si=6lGUlWPwO2VFQYxO" },
  { id: 38, title: "Sinhala Meditation for Anxiety", category: "Sinhala", src: "https://www.youtube.com/embed/YAYDPWELm1c?si=aLFAIQAqZ6BSgx-I" },
  { id: 39, title: "Sinhala Breathing Meditation", category: "Sinhala", src: "https://www.youtube.com/embed/hgs1M8eKslM?si=EqoJAj_9ezAQqetU" },
  { id: 40, title: "Sinhala Guided Body Scan Meditation", category: "Sinhala", src: "https://www.youtube.com/embed/iKXizY0aPqg?si=5aEKdSoOOK9UlS0a" }
];

function GuidedMeditatin() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = ["All", ...new Set(guidedMeditations.map((v) => v.category))];

  const filteredVideos = guidedMeditations.filter((video) => {
    const matchCategory = selectedCategory === "All" || video.category === selectedCategory;
    const matchSearch = video.title.toLowerCase().includes(searchTerm.toLowerCase());
    return matchCategory && matchSearch;
  });

  return (
    <div>
      <Navbar />
      <div className="guided-container">
        <h2>Guided Meditation</h2>
        <p>Find and listen to guided meditations here.</p>

        <input
          type="text"
          placeholder="Search videos..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />

        <div className="category-filter">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="video-list">
          {filteredVideos.length > 0 ? (
            filteredVideos.map(({ id, title, src }) => (
              <div className="video-section" key={id}>
                <h4>{title}</h4>
                <div className="video-wrapper">
                  <iframe
                    src={src}
                    title={title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                </div>
              </div>
            ))
          ) : (
            <p>No videos found.</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default GuidedMeditatin;