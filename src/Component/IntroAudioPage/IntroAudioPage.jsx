import React, { useRef, useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./IntroAudioPage.css";

const IntroAudioPage = () => {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
    }
  };

  const formatTime = (time) => {
    const min = Math.floor(time / 60);
    const sec = Math.floor(time % 60);
    return `${min}:${sec < 10 ? "0" : ""}${sec}`;
  };

  // ✅ After audio ends, go to EnglishQuestionPage
  const handleEnded = () => {
    setIsPlaying(false);
    navigate("/english-questions");
  };

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const setAudioData = () => setDuration(audio.duration);

    audio.addEventListener("timeupdate", updateTime);
    audio.addEventListener("loadedmetadata", setAudioData);
    audio.addEventListener("ended", handleEnded);

    return () => {
      audio.removeEventListener("timeupdate", updateTime);
      audio.removeEventListener("loadedmetadata", setAudioData);
      audio.removeEventListener("ended", handleEnded);
    };
  }, [navigate]);

  return (
    <div className="intro-audio-container">
      <p className="intro-text">
        "Başla" düyməsinə basın və dinləyin. Audio bitəndə suallar başlayacaq.
      </p>

      <div className="audio-player">
        <audio
          ref={audioRef}
          src="/Assets/Audio/ENG1.mp3"
          preload="auto"
          onPlay={() => setIsPlaying(true)}
          onPause={() => setIsPlaying(false)}
        />

        <button className="play-toggle" onClick={togglePlay}>
          {isPlaying ? "⏸ Pause" : "▶ Play"}
        </button>

        <div className="audio-info">
          <span>{formatTime(currentTime)}</span>
          <input
            type="range"
            min="0"
            max={duration}
            value={currentTime}
            onChange={(e) => {
              const audio = audioRef.current;
              const newTime = e.target.value;
              audio.currentTime = newTime;
              setCurrentTime(newTime);
            }}
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
};

export default IntroAudioPage;
