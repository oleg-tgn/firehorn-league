"use client";

import { useEffect, useRef, useState } from "react";
import { FaPlay, FaPause } from "react-icons/fa";
import { useTranslations } from "next-intl";

export default function VideoHero() {
  const t = useTranslations("home");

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
    <section className="relative h-screen w-full overflow-hidden">
      <video
        ref={videoRef}
        className="absolute inset-0 h-full w-full object-cover"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/top_moments_short.webm" type="video/webm" />
      </video>
      <div className="absolute inset-0 flex items-center justify-center bg-neutral-800/75 p-5 text-neutral-100">
        <div className="max-w-225 text-center">
          <p className="mb-7.5 text-lg leading-snug font-semibold lg:text-2xl">
            {t("heroTitle")}
            <br />
            {t("heroDescription")}
          </p>
        </div>
      </div>
      <progress
        className="absolute bottom-0 left-0 h-1 w-full appearance-none border-none [&::-moz-progress-bar]:bg-white [&::-webkit-progress-bar]:bg-white/20 [&::-webkit-progress-value]:bg-white"
        max={100}
        value={progress}
      />
      <button
        className="absolute bottom-5 left-5 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border-none bg-white/15 text-white transition-colors duration-200 ease-in-out hover:bg-white/30"
        onClick={togglePlay}
        aria-label={playing ? "Pause" : "Play"}
      >
        {playing ? <FaPause size={18} /> : <FaPlay size={18} />}
      </button>
    </section>
  );
}
