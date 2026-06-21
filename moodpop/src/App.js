// AI 활용 : ChatGPT(OpenAI)를 이용하여 기본 코드 작성
// 출처 : https://chatgpt.com/

import { useState } from "react";
import "./App.css";

function App() {
  const songs = {
    sad: [
      { title: "everything i wanted", artist: "Billie Eilish" },
      { title: "Someone You Loved", artist: "Lewis Capaldi" },
      { title: "Heather", artist: "Conan Gray" }
    ],

    love: [
      { title: "I Like Me Better", artist: "Lauv" },
      { title: "Perfect", artist: "Ed Sheeran" },
      { title: "Until I Found You", artist: "Stephen Sanchez" }
    ],

    night: [
      { title: "Still With You", artist: "Jungkook" },
      { title: "Night Changes", artist: "One Direction" },
      { title: "Talking To The Moon", artist: "Bruno Mars" }
    ],

    happy: [
      { title: "Levitating", artist: "Dua Lipa" },
      { title: "Blinding Lights", artist: "The Weeknd" },
      { title: "Uptown Funk", artist: "Bruno Mars" }
    ]
  };

  const [selectedSong, setSelectedSong] = useState(null);

  const recommendSong = (mood) => {
    const randomIndex = Math.floor(Math.random() * songs[mood].length);
    setSelectedSong(songs[mood][randomIndex]);
  };

  return (
    <div className="container">
      <h1>MoodPop 🎵</h1>
      <p>오늘 기분에 맞는 팝송 추천 서비스</p>

      <div className="button-group">
        <button onClick={() => recommendSong("sad")}>
          🌧 우울할 때
        </button>

        <button onClick={() => recommendSong("love")}>
          💕 설렐 때
        </button>

        <button onClick={() => recommendSong("night")}>
          🌙 새벽 감성
        </button>

        <button onClick={() => recommendSong("happy")}>
          🔥 신날 때
        </button>
      </div>

      {selectedSong && (
        <div className="card">
          <p className="now-playing">NOW PLAYING</p>

          <h2>{selectedSong.title}</h2>

          <h3>{selectedSong.artist}</h3>
        </div>
      )}
    </div>
  );
}

export default App;