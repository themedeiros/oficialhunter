"use client";

import dynamic from "next/dynamic";

const Silk = dynamic(() => import("./Silk"), { ssr: false });

interface SilkBackgroundProps {
  mobile?: boolean;
}

export default function SilkBackground({ mobile = false }: SilkBackgroundProps) {
  return (
    <div className="fixed inset-0 w-screen h-screen -z-10">
      <Silk
        speed={mobile ? 3 : 6}
        scale={mobile ? 0.7 : 0.9}
        color="#a80600ff"
        noiseIntensity={mobile ? 0.8 : 1.2}
        rotation={0.3}
      />
    </div>
  );
}
