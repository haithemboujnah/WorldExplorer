import { useMap } from 'react-leaflet';
import { motion } from 'framer-motion';
import {
  ZoomIn,
  ZoomOut,
  Crosshair,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface Props {
  center: [number, number];
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}

export default function MapControls({
  center,
  isFullscreen,
  onToggleFullscreen,
}: Props) {
  const map = useMap();

  const recenter = () => {
    map.flyTo(center, 3, { animate: true, duration: 1 });
  };

  return (
    <div
      className="absolute top-[70px] right-3 z-[1000] flex flex-col gap-2"
      onClick={(e) => e.stopPropagation()}
      onDoubleClick={(e) => e.stopPropagation()}
    >
      <ControlButton
        onClick={() => map.zoomIn()}
        icon={<ZoomIn size={21} />}
        title="Zoom avant"
      />
      <ControlButton
        onClick={() => map.zoomOut()}
        icon={<ZoomOut size={21} />}
        title="Zoom arrière"
      />
      <ControlButton
        onClick={recenter}
        icon={<Crosshair size={21} />}
        title="Recentrer"
        variant="amber"
      />
      <ControlButton
        onClick={onToggleFullscreen}
        icon={
          isFullscreen ? <Minimize2 size={21} /> : <Maximize2 size={21} />
        }
        title={isFullscreen ? 'Quitter le plein écran (Esc)' : 'Plein écran'}
        variant="cyan"
      />
    </div>
  );
}

function ControlButton({
  onClick,
  icon,
  title,
  variant = 'default',
}: {
  onClick: () => void;
  icon: React.ReactNode;
  title: string;
  variant?: 'default' | 'amber' | 'cyan';
}) {
  const variants = {
    default:
      'bg-slate-900/95 border-slate-700 text-white hover:bg-cyan-500 hover:border-cyan-400',
    amber:
      'bg-slate-900/95 border-amber-500/60 text-amber-400 hover:bg-amber-500 hover:text-white',
    cyan:
      'bg-slate-900/95 border-cyan-500/60 text-cyan-400 hover:bg-cyan-500 hover:text-white',
  };

  return (
    <motion.button
      type="button"
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`w-11 h-11 flex items-center justify-center rounded-xl backdrop-blur-md border transition-all shadow-lg ${variants[variant]}`}
      title={title}
      aria-label={title}
    >
      {icon}
    </motion.button>
  );
}