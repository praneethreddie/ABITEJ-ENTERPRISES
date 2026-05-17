import { useEffect, useRef } from "react";

const VIDEO_URL =
  "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260328_083109_283f3553-e28f-428b-a723-d639c617eb2b.mp4";

const FADE = 0.5;

export default function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    const tick = () => {
      const v = videoRef.current;
      if (v && v.duration && !isNaN(v.duration)) {
        const t = v.currentTime;
        const d = v.duration;
        let opacity = 1;
        if (t < FADE) opacity = t / FADE;
        else if (d - t < FADE) opacity = Math.max(0, (d - t) / FADE);
        v.style.opacity = String(opacity);
      }
      rafRef.current = requestAnimationFrame(tick);
    };

    const onEnded = () => {
      const v = videoRef.current;
      if (!v) return;
      v.style.opacity = "0";
      setTimeout(() => {
        v.currentTime = 0;
        v.play().catch(() => {});
      }, 100);
    };

    video.addEventListener("ended", onEnded);
    rafRef.current = requestAnimationFrame(tick);
    video.play().catch(() => {});

    return () => {
      video.removeEventListener("ended", onEnded);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  return (
    <div
      className="absolute z-0"
      style={{ top: "300px", inset: "auto 0 0 0" }}
    >
      <div className="relative">
        <video
          ref={videoRef}
          src={VIDEO_URL}
          muted
          playsInline
          autoPlay
          className="w-full h-auto object-cover"
          style={{ opacity: 0, transition: "opacity 0.05s linear" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
      </div>
    </div>
  );
}
