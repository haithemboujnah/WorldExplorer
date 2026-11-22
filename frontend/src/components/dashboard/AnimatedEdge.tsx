import { useEffect, useState } from 'react';
import { Polyline, CircleMarker } from 'react-leaflet';

interface Props {
  positions: [number, number][];
  color: string;
  speed?: number;
}

export default function AnimatedEdge({ positions, color, speed = 3000 }: Props) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let start = Date.now();
    let raf: number;

    const animate = () => {
      const elapsed = Date.now() - start;
      const p = (elapsed % speed) / speed;
      setProgress(p);
      raf = requestAnimationFrame(animate);
    };
    raf = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(raf);
  }, [speed]);

  // Interpoler la position entre les points
  const totalSegments = positions.length - 1;
  const segIndex = Math.min(Math.floor(progress * totalSegments), totalSegments - 1);
  const segProgress = (progress * totalSegments) - segIndex;

  const from = positions[segIndex];
  const to = positions[segIndex + 1];
  const lat = from[0] + (to[0] - from[0]) * segProgress;
  const lng = from[1] + (to[1] - from[1]) * segProgress;

  return (
    <>
      <CircleMarker
        center={[lat, lng]}
        radius={5}
        pathOptions={{
          color,
          fillColor: '#fff',
          fillOpacity: 1,
          weight: 2,
          opacity: 1,
        }}
      />
    </>
  );
}