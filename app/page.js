'use client';

import { useState } from 'react';
import HappySongs from './components/happySongs';
import SadSongs from './components/sadSongs';
import AngrySongs from './components/angrySongs';
import LoveSongs from './components/loveSongs';

const songData = {
  happy: [
    { title: 'Happy', artist: 'Pharrell Williams', youtube: 'https://www.youtube.com/watch?v=ZbZSe6N_BXs' },
    { title: 'Walking on Sunshine', artist: 'Katrina and the Waves', youtube: 'https://www.youtube.com/watch?v=iPUmE-tne5U' },
    { title: 'Good as Hell', artist: 'Lizzo', youtube: 'https://www.youtube.com/watch?v=vuq-VAiW9kw' },
  ],
  sad: [
    { title: 'Someone Like You', artist: 'Adele', youtube: 'https://www.youtube.com/watch?v=hLQl3WQQoQ0' },
    { title: 'Fix You', artist: 'Coldplay', youtube: 'https://www.youtube.com/watch?v=k4V3Mo61fJM' },
    { title: 'Hallelujah', artist: 'Leonard Cohen', youtube: 'https://www.youtube.com/watch?v=ttEMYvpoR-k' },
  ],
  angry: [
    { title: 'Killing in the Name', artist: 'Rage Against The Machine', youtube: 'https://www.youtube.com/watch?v=bWXazVhlyxQ' },
    { title: 'Break Stuff', artist: 'Limp Bizkit', youtube: 'https://www.youtube.com/watch?v=ZpUYjpKg9KY' },
    { title: 'Bulls on Parade', artist: 'Rage Against The Machine', youtube: 'https://www.youtube.com/watch?v=3L4YrGaR8E4' },
  ],
  love: [
    { title: 'Perfect', artist: 'Ed Sheeran', youtube: 'https://www.youtube.com/watch?v=2Vv-BfVoq4g' },
    { title: 'I Will Always Love You', artist: 'Whitney Houston', youtube: 'https://www.youtube.com/watch?v=3JWTaaS7LdU' },
    { title: 'Thinking Out Loud', artist: 'Ed Sheeran', youtube: 'https://www.youtube.com/watch?v=lp-EO5I60KA' },
  ],
};

export default function HomePage() {
  const [selectedEmotion, setSelectedEmotion] = useState('');
  const [showPlaylist, setShowPlaylist] = useState(false);

  const handleEmotionSelect = (emotion) => {
    setSelectedEmotion(emotion);
    setShowPlaylist(false);
  };

  const handleShowPlaylist = () => {
    setShowPlaylist(true);
  };

  return (
    <div className="container text-center mt-5">
      <h1 className="mb-4">How are you feeling today? 🎵</h1>
      <p>Select an emoji and then confirm to get a music recommendation.</p>

      {/* Emoji Buttons */}
      <div className="d-flex justify-content-center gap-3 mb-4">
        <button className={`btn ${selectedEmotion === 'happy' ? 'btn-success' : 'btn-light'} p-3`} onClick={() => handleEmotionSelect('happy')}>
          <span style={{ fontSize: '2rem' }}>😊</span>
        </button>
        <button className={`btn ${selectedEmotion === 'sad' ? 'btn-info' : 'btn-light'} p-3`} onClick={() => handleEmotionSelect('sad')}>
          <span style={{ fontSize: '2rem' }}>😢</span>
        </button>
        <button className={`btn ${selectedEmotion === 'angry' ? 'btn-danger' : 'btn-light'} p-3`} onClick={() => handleEmotionSelect('angry')}>
          <span style={{ fontSize: '2rem' }}>😡</span>
        </button>
        <button className={`btn ${selectedEmotion === 'love' ? 'btn-warning' : 'btn-light'} p-3`} onClick={() => handleEmotionSelect('love')}>
          <span style={{ fontSize: '2rem' }}>😍</span>
        </button>
      </div>

      {/* Confirm Button */}
      {selectedEmotion && (
        <button className="btn btn-primary mb-4" onClick={handleShowPlaylist}>
          Show Playlist
        </button>
      )}

      {/* Playlist Rendering */}
      {showPlaylist && selectedEmotion === 'happy' && <HappySongs songs={songData.happy} />}
      {showPlaylist && selectedEmotion === 'sad' && <SadSongs songs={songData.sad} />}
      {showPlaylist && selectedEmotion === 'angry' && <AngrySongs songs={songData.angry} />}
      {showPlaylist && selectedEmotion === 'love' && <LoveSongs songs={songData.love} />}
    </div>
  );
}
