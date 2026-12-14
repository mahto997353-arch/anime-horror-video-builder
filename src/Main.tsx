
import React from "react";
import { AbsoluteFill, useCurrentFrame, interpolate } from "remotion";

export const Main: React.FC = () => {
  const frame = useCurrentFrame();
  const zoom = interpolate(frame, [0, 300], [1, 1.15]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#07111f",
        justifyContent: "center",
        alignItems: "center",
        transform: `scale(${zoom})`,
        color: "white",
        fontSize: 60,
        fontFamily: "sans-serif",
      }}
    >
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 90 }}>🌫️</div>
        THE LAST BUS STOP
        <div style={{ fontSize: 25, color: "#e5b95c" }}>
          A CINEMATIC ANIME HORROR
        </div>
      </div>
    </AbsoluteFill>
  );
};

