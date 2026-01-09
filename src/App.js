import React, { useState } from 'react';
import ProfileCard from './ProfileCard';
import './App.css';

function App() {
  // theme state
  const [dark, setDark] = useState(false);

  // follow states
  const [followAli, setFollowAli] = useState(false);
  const [followSara, setFollowSara] = useState(false);

  return (
    <div className={dark ? 'app dark' : 'app'}>
      <button onClick={() => setDark(!dark)}>Change Theme</button>

      <div className="card-container">
        <ProfileCard
          name="Ali Khan"
          bio="Learning React"
          avatar="https://i.pravatar.cc/150?img=1"
          isFollowed={followAli}
          onClick={() => setFollowAli(!followAli)}
        />

        <ProfileCard
          name="Sara Ahmed"
          bio="Frontend Student"
          avatar="https://i.pravatar.cc/150?img=2"
          isFollowed={followSara}
          onClick={() => setFollowSara(!followSara)}
        />
      </div>
    </div>
  );
}

export default App;
