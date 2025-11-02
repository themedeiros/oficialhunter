"use client";

import { useEffect, useState } from "react";

export default function MobileVideoBackground() {
  const [showVideo, setShowVideo] = useState(false);

  useEffect(() => {
    // Garantir client-side
    const handleResize = () => setShowVideo(window.innerWidth <= 1024);
    handleResize(); // checa na montagem
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!showVideo) return null;

  return (
    <div className="fixed inset-0 w-full h-full -z-10">
      <video
        src="/background2.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="w-full h-full object-cover"
      />
    </div>
  );
}
