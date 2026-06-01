"use client";

import { useEffect, useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import styles from "./VideoHero.module.css";

export default function VideoHero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const update = () => {
      if (video.duration)
        setProgress((video.currentTime / video.duration) * 100);
    };
    video.addEventListener("timeupdate", update);
    return () => video.removeEventListener("timeupdate", update);
  }, []);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (playing) {
      video.pause();
    } else {
      video.play();
    }
    setPlaying(!playing);
  };

  return (
    <section className={styles.root}>
      <video
        ref={videoRef}
        className={styles.video}
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/top_moments_short.mp4" type="video/mp4" />
      </video>
      <div className={styles.overlay}>
        <div className={styles.description}>
          <p className={styles.text}>
            Сообщество игроков League of Legends Таганрога и области.
            <br />3 года турниров, совместных просмотров чемпионатов и просто
            душевных встреч.
          </p>
          <p className={styles.text}>Присоединяйся!</p>
        </div>
      </div>
      <progress className={styles.progress} max={100} value={progress} />
      <button
        className={styles.playButton}
        onClick={togglePlay}
        aria-label={playing ? "Пауза" : "Играть"}
      >
        {playing ? <FaPause size={18} /> : <FaPlay size={18} />}
      </button>
    </section>
  );
}
