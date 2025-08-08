import React from 'react'
import { Link } from 'react-router-dom';
import './home.css';
import background from '../assets/bg.jpg';
import fairy2 from '../assets/fairy2.png';
import Navbar from '../Component/Navbar';

function Home() {
  return (
   <div className="home-container" 
        style={{
          backgroundImage: `url(${background})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat',
          minHeight: '100vh',
          width: '100vw',
          position: 'relative'
    }}>
      <Navbar/>
      <div className='overlay-blur'>
        <div className='fairy-overlay'>
            <img src={fairy2} alt="Fairy 2" className="fairy fairy-right" />
        </div>
          <div className="home-content">
              <h1>Welcome to MindGarden</h1>
              <p>Grow your emotions like a garden</p>

              <div className="guide-paragraph">
                  <p>
                    MindGarden is your peaceful space to nurture emotional well-being. 🌱 
                    Begin your journey by journaling your thoughts in the <strong>Mood Journal</strong>, plant emotional seeds in the <strong>Garden</strong>, and stay organized with the <strong>To-Do List</strong>. 
                    Find calm through <strong>Guided Meditations</strong> and empower yourself daily with uplifting <strong>Affirmations</strong>. 
                    For best results, return each day with love and intention, and watch your inner garden bloom. 🌸
                  </p>
              </div>

            <div className='home-buttons'>
                <Link to="/login" className='login-btn'>Login</Link> 
                <Link to="/register" className='register-btn'>Register</Link>
            </div>
          </div>
      </div>
  </div>
  )
}

export default Home;
