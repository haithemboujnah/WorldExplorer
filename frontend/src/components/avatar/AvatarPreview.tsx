import { useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, OrbitControls, RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Real 3D avatar built with react-three-fiber.
 *
 * Install:  npm i three @react-three/fiber @react-three/drei
 *           npm i -D @types/three
 * (fiber v8 → React 18, fiber v9 → React 19)
 */

interface Props {
  skinColor: string;
  clothesColor: string;
  outfitStyle: string;
  accessory: string;
  size?: 'sm' | 'md' | 'lg';
  /** Drag to rotate + head follows the pointer. Defaults to true for `lg` only. */
  interactive?: boolean;
}

const SKIN_COLORS: Record<string, string> = {
  '⚪': '#FFE0BD',
  '🟡': '#F5C18A',
  '🟤': '#A96C43',
  '⚫': '#613C2C',
  '🟠': '#D99455',
  '🟢': '#B8D49B',
};

const HAIR_COLORS: Record<string, string> = {
  explorer: '#49301F',
  adventurer: '#70452B',
  scientist: '#392A24',
  king: '#E5B544',
  ninja: '#20202B',
  pirate: '#4B2920',
};

const SIZES = {
  sm: 'w-20 h-24',
  md: 'w-28 h-36',
  lg: 'w-44 h-52',
};

const GOLD = '#FBBF24';

/* ------------------------------------------------------------------ */
/* Geometry helpers                                                    */
/* ------------------------------------------------------------------ */

// Head is an ellipsoid; this gives the front surface z for a given x/y
const HEAD = { cy: 2.05, rx: 0.6, ry: 0.63, rz: 0.57 };
const surfaceZ = (x: number, y: number) => {
  const nx = x / HEAD.rx;
  const ny = (y - HEAD.cy) / HEAD.ry;
  return HEAD.rz * Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
};

/* ------------------------------------------------------------------ */
/* Face parts                                                          */
/* ------------------------------------------------------------------ */

function Eyes() {
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);

  // Blink every ~4s
  useFrame(({ clock }) => {
    const target = clock.elapsedTime % 4 > 3.88 ? 0.1 : 1;
    [left, right].forEach((r) => {
      if (r.current) r.current.scale.y = THREE.MathUtils.lerp(r.current.scale.y, target, 0.55);
    });
  });

  return (
    <>
      {([-1, 1] as const).map((s) => (
        <group
          key={s}
          ref={s === -1 ? left : right}
          position={[s * 0.2, 2.08, surfaceZ(0.2, 2.08) - 0.02]}
          rotation={[0, s * 0.25, 0]}
        >
          <mesh scale={[0.1, 0.125, 0.05]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.25} />
          </mesh>
          <mesh position={[0, -0.005, 0.03]} scale={[0.07, 0.085, 0.03]}>
            <sphereGeometry args={[1, 32, 32]} />
            <meshStandardMaterial color="#2F7FC1" roughness={0.2} />
          </mesh>
          <mesh position={[0, -0.005, 0.05]} scale={[0.04, 0.05, 0.02]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#172D45" roughness={0.2} />
          </mesh>
          <mesh position={[0.025, 0.035, 0.065]}>
            <sphereGeometry args={[0.018, 16, 16]} />
            <meshBasicMaterial color="#FFFFFF" />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Brows({ color }: { color: string }) {
  return (
    <>
      {([-1, 1] as const).map((s) => (
        <group
          key={s}
          position={[s * 0.2, 2.3, surfaceZ(0.2, 2.3) + 0.005]}
          rotation={[0, s * 0.3, 0]}
        >
          <mesh rotation={[0, 0, Math.PI / 2 + s * 0.12]}>
            <capsuleGeometry args={[0.025, 0.12, 6, 12]} />
            <meshStandardMaterial color={color} roughness={0.8} />
          </mesh>
        </group>
      ))}
    </>
  );
}

function Mouth() {
  return (
    <mesh position={[0, 1.88, 0.53]} rotation={[0, 0, Math.PI]} scale={[1, 0.9, 1]}>
      <torusGeometry args={[0.11, 0.016, 10, 32, Math.PI]} />
      <meshStandardMaterial color="#8C443D" roughness={0.6} />
    </mesh>
  );
}

function Cheeks() {
  return (
    <>
      {([-1, 1] as const).map((s) => (
        <mesh key={s} position={[s * 0.34, 1.9, 0.46]} rotation={[0, s * 0.6, 0]} scale={[0.09, 0.055, 0.02]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshBasicMaterial color="#F47272" transparent opacity={0.35} depthWrite={false} />
        </mesh>
      ))}
    </>
  );
}

/* ------------------------------------------------------------------ */
/* Hair + headwear                                                     */
/* ------------------------------------------------------------------ */

function Hair({ color }: { color: string }) {
  const bangs: Array<[number, number]> = [
    [-0.32, -0.03],
    [-0.16, 0.02],
    [0, 0.04],
    [0.16, 0.0],
    [0.32, -0.04],
  ];
  return (
    <group>
      <mesh position={[0, HEAD.cy + 0.01, 0]} rotation={[-0.6, 0, 0]} scale={[0.645, 0.675, 0.615]}>
        <sphereGeometry args={[1, 48, 32, 0, Math.PI * 2, 0, 1.5]} />
        <meshStandardMaterial color={color} roughness={0.7} side={THREE.DoubleSide} />
      </mesh>
      {bangs.map(([x, dy], i) => (
        <mesh
          key={i}
          position={[x, 2.46 + dy, surfaceZ(x, 2.46) + 0.03]}
          rotation={[0, 0, -x * 0.8]}
          scale={[0.13, 0.11, 0.1]}
        >
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

function Hat() {
  return (
    <group>
      <mesh position={[0, 2.5, 0]}>
        <cylinderGeometry args={[0.9, 0.9, 0.05, 48]} />
        <meshStandardMaterial color="#92400E" roughness={0.85} />
      </mesh>
      <mesh position={[0, 2.72, 0]}>
        <cylinderGeometry args={[0.45, 0.56, 0.46, 40]} />
        <meshStandardMaterial color="#B77935" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.95, 0]} scale={[0.45, 0.12, 0.45]}>
        <sphereGeometry args={[1, 32, 16]} />
        <meshStandardMaterial color="#B77935" roughness={0.8} />
      </mesh>
      <mesh position={[0, 2.54, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.565, 0.04, 12, 48]} />
        <meshStandardMaterial color={GOLD} metalness={0.6} roughness={0.35} />
      </mesh>
    </group>
  );
}

function Crown() {
  const spikes = [0, 1, 2, 3, 4];
  return (
    <group>
      <mesh position={[0, 2.58, 0]}>
        <cylinderGeometry args={[0.54, 0.5, 0.16, 40, 1, true]} />
        <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.25} side={THREE.DoubleSide} />
      </mesh>
      {spikes.map((i) => {
        const a = (i / 5) * Math.PI * 2;
        return (
          <group key={i} position={[Math.sin(a) * 0.52, 2.79, Math.cos(a) * 0.52]}>
            <mesh>
              <coneGeometry args={[0.075, 0.26, 12]} />
              <meshStandardMaterial color={GOLD} metalness={0.85} roughness={0.25} />
            </mesh>
            <mesh position={[0, 0.15, 0]}>
              <sphereGeometry args={[0.032, 12, 12]} />
              <meshStandardMaterial color="#EF4444" metalness={0.3} roughness={0.2} />
            </mesh>
          </group>
        );
      })}
      <mesh position={[0, 2.58, 0.53]}>
        <sphereGeometry args={[0.05, 16, 16]} />
        <meshStandardMaterial color="#EF4444" metalness={0.3} roughness={0.15} />
      </mesh>
    </group>
  );
}

function NinjaBand() {
  return (
    <group>
      <mesh position={[0, 2.38, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.95, 1]}>
        <torusGeometry args={[0.57, 0.045, 12, 48]} />
        <meshStandardMaterial color="#EF4444" roughness={0.6} />
      </mesh>
      <mesh position={[0, 2.38, 0.55]}>
        <boxGeometry args={[0.2, 0.11, 0.03]} />
        <meshStandardMaterial color="#CBD5E1" metalness={0.8} roughness={0.3} />
      </mesh>
      <mesh position={[0.1, 2.36, -0.6]} rotation={[0.2, 0, -0.5]}>
        <boxGeometry args={[0.07, 0.4, 0.02]} />
        <meshStandardMaterial color="#EF4444" roughness={0.6} />
      </mesh>
      <mesh position={[-0.05, 2.3, -0.6]} rotation={[0.2, 0, 0.35]}>
        <boxGeometry args={[0.07, 0.34, 0.02]} />
        <meshStandardMaterial color="#DC2626" roughness={0.6} />
      </mesh>
    </group>
  );
}

function PirateBandana() {
  return (
    <group>
      <mesh position={[0, HEAD.cy + 0.02, 0]} rotation={[-0.45, 0, 0]} scale={[0.665, 0.695, 0.635]}>
        <sphereGeometry args={[1, 48, 32, 0, Math.PI * 2, 0, 1.25]} />
        <meshStandardMaterial color="#25202B" roughness={0.8} side={THREE.DoubleSide} />
      </mesh>
      <group position={[0, 2.6, 0.4]} rotation={[-0.6, 0, 0]}>
        <mesh scale={[0.1, 0.09, 0.03]}>
          <sphereGeometry args={[1, 24, 24]} />
          <meshStandardMaterial color="#F8FAFC" roughness={0.5} />
        </mesh>
        {([-1, 1] as const).map((s) => (
          <mesh key={s} position={[s * 0.035, 0.01, 0.03]} scale={[0.02, 0.025, 0.01]}>
            <sphereGeometry args={[1, 12, 12]} />
            <meshBasicMaterial color="#25202B" />
          </mesh>
        ))}
      </group>
      {/* knot + tail */}
      <mesh position={[0.45, 2.3, -0.4]} scale={[0.1, 0.1, 0.1]}>
        <sphereGeometry args={[1, 16, 16]} />
        <meshStandardMaterial color="#25202B" roughness={0.8} />
      </mesh>
      <mesh position={[0.52, 2.15, -0.42]} rotation={[0.2, 0, -0.5]}>
        <boxGeometry args={[0.08, 0.3, 0.02]} />
        <meshStandardMaterial color="#25202B" roughness={0.8} />
      </mesh>
    </group>
  );
}

function Eyepatch() {
  return (
    <group position={[-0.2, 2.08, surfaceZ(0.2, 2.08) + 0.04]} rotation={[0, -0.25, 0]}>
      <mesh scale={[0.14, 0.16, 0.035]}>
        <sphereGeometry args={[1, 24, 24]} />
        <meshStandardMaterial color="#111827" roughness={0.5} />
      </mesh>
    </group>
  );
}

function Glasses() {
  return (
    <group>
      {([-1, 1] as const).map((s) => (
        <group key={s}>
          <group position={[s * 0.2, 2.08, surfaceZ(0.2, 2.08) - 0.02]} rotation={[0, s * 0.25, 0]}>
            <mesh position={[0, 0, 0.09]} scale={[1, 1.1, 1]}>
              <torusGeometry args={[0.115, 0.016, 12, 36]} />
              <meshStandardMaterial color="#26384D" roughness={0.35} metalness={0.5} />
            </mesh>
            <mesh position={[0, 0, 0.09]} scale={[1, 1.1, 1]}>
              <circleGeometry args={[0.112, 32]} />
              <meshStandardMaterial
                color="#7DD3FC"
                transparent
                opacity={0.18}
                roughness={0.05}
                depthWrite={false}
              />
            </mesh>
          </group>
          {/* temple arm */}
          <mesh position={[s * 0.45, 2.08, 0.25]} rotation={[0, -s * 0.54, 0]}>
            <boxGeometry args={[0.016, 0.016, 0.58]} />
            <meshStandardMaterial color="#26384D" roughness={0.4} metalness={0.5} />
          </mesh>
        </group>
      ))}
      <mesh position={[0, 2.1, 0.63]}>
        <boxGeometry args={[0.09, 0.016, 0.016]} />
        <meshStandardMaterial color="#26384D" roughness={0.4} metalness={0.5} />
      </mesh>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Body extras                                                         */
/* ------------------------------------------------------------------ */

function Scarf() {
  return (
    <group>
      <mesh position={[0, 1.46, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.8, 1]}>
        <torusGeometry args={[0.2, 0.075, 16, 40]} />
        <meshStandardMaterial color="#EF4444" roughness={0.9} />
      </mesh>
      <mesh position={[0.16, 1.2, 0.27]} rotation={[0.1, 0, 0.12]}>
        <boxGeometry args={[0.13, 0.42, 0.05]} />
        <meshStandardMaterial color="#DC2626" roughness={0.9} />
      </mesh>
      <mesh position={[0.05, 1.28, 0.3]} rotation={[0.1, 0, -0.08]}>
        <boxGeometry args={[0.12, 0.3, 0.05]} />
        <meshStandardMaterial color="#EF4444" roughness={0.9} />
      </mesh>
    </group>
  );
}

function Backpack({ z }: { z: number }) {
  return (
    <group>
      <RoundedBox args={[0.75, 0.85, 0.3]} radius={0.12} smoothness={4} position={[0, 1.0, z]}>
        <meshStandardMaterial color="#B77935" roughness={0.8} />
      </RoundedBox>
      <RoundedBox args={[0.52, 0.38, 0.12]} radius={0.06} smoothness={4} position={[0, 0.82, z - 0.15]}>
        <meshStandardMaterial color="#8B572A" roughness={0.85} />
      </RoundedBox>
      {([-1, 1] as const).map((s) => (
        <mesh key={s} position={[s * 0.24, 1.1, 0.25]} rotation={[0, s * 0.5, 0]}>
          <boxGeometry args={[0.08, 0.72, 0.03]} />
          <meshStandardMaterial color="#E7AE62" roughness={0.8} />
        </mesh>
      ))}
    </group>
  );
}

function OutfitDetails({ style }: { style: string }) {
  const belt = (color: string, buckle: boolean) => (
    <group>
      <mesh position={[0, 0.68, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.72, 1]}>
        <torusGeometry args={[0.45, 0.035, 10, 48]} />
        <meshStandardMaterial color={color} roughness={0.7} />
      </mesh>
      {buckle ? (
        <mesh position={[0, 0.68, 0.345]}>
          <boxGeometry args={[0.11, 0.09, 0.03]} />
          <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.3} />
        </mesh>
      ) : (
        <mesh position={[0.12, 0.66, 0.33]}>
          <sphereGeometry args={[0.05, 12, 12]} />
          <meshStandardMaterial color={color} roughness={0.7} />
        </mesh>
      )}
    </group>
  );

  switch (style) {
    case 'explorer':
      return (
        <group>
          <mesh position={[0, 1.1, 0.31]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.03, 32]} />
            <meshStandardMaterial color={GOLD} metalness={0.8} roughness={0.3} />
          </mesh>
          <mesh position={[0, 1.1, 0.318]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.045, 0.045, 0.03, 5]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.4} />
          </mesh>
        </group>
      );
    case 'adventurer':
      return belt('#6F401F', true);
    case 'pirate':
      return belt('#4B2920', true);
    case 'ninja':
      return belt('#EF4444', false);
    case 'scientist':
      return (
        <group>
          <mesh position={[0, 0.97, 0]} scale={[1, 1, 0.72]}>
            <cylinderGeometry args={[0.4, 0.48, 0.9, 40, 1, true, 0.45, Math.PI * 2 - 0.9]} />
            <meshStandardMaterial color="#FFFFFF" roughness={0.75} side={THREE.DoubleSide} />
          </mesh>
          <mesh position={[0.27, 0.85, 0.285]} rotation={[0, 0.55, 0]}>
            <boxGeometry args={[0.14, 0.16, 0.03]} />
            <meshStandardMaterial color="#22C55E" roughness={0.6} />
          </mesh>
        </group>
      );
    case 'king':
      return (
        <mesh position={[0, 1.0, -0.36]} rotation={[0.05, 0, 0]}>
          <boxGeometry args={[1.0, 1.05, 0.05]} />
          <meshStandardMaterial color="#B91C1C" roughness={0.7} />
        </mesh>
      );
    default:
      return null;
  }
}

/* ------------------------------------------------------------------ */
/* Character                                                           */
/* ------------------------------------------------------------------ */

function Character({
  skinColor,
  clothesColor,
  outfitStyle,
  accessory,
  interactive,
  dragging,
}: Omit<Props, 'size'> & { interactive: boolean; dragging: React.MutableRefObject<boolean> }) {
  const skin = SKIN_COLORS[skinColor] ?? '#F5C18A';
  const hair = HAIR_COLORS[outfitStyle] ?? '#49301F';

  const clothes = useMemo(() => new THREE.Color(clothesColor), [clothesColor]);
  const pants = useMemo(() => clothes.clone().multiplyScalar(0.45), [clothes]);

  const root = useRef<THREE.Group>(null);
  const head = useRef<THREE.Group>(null);
  const armL = useRef<THREE.Group>(null);
  const armR = useRef<THREE.Group>(null);

  useFrame(({ clock, pointer }) => {
    const t = clock.elapsedTime;
    const lerp = THREE.MathUtils.lerp;

    if (root.current) {
      root.current.position.y = Math.sin(t * 1.8) * 0.035;
      const sway = dragging.current ? 0 : Math.sin(t * 0.5) * 0.3;
      root.current.rotation.y = lerp(root.current.rotation.y, sway, 0.05);
    }
    if (head.current) {
      const ty = interactive ? pointer.x * 0.35 : 0;
      const tx = interactive ? -pointer.y * 0.15 : 0;
      head.current.rotation.y = lerp(head.current.rotation.y, ty, 0.08);
      head.current.rotation.x = lerp(head.current.rotation.x, tx, 0.08);
    }
    if (armL.current) armL.current.rotation.x = Math.sin(t * 1.8) * 0.08;
    if (armR.current) armR.current.rotation.x = -Math.sin(t * 1.8) * 0.08;
  });

  const showHat = accessory === 'hat' && outfitStyle !== 'adventurer';
  const showCrown = accessory === 'crown' && outfitStyle !== 'king';
  const isKing = outfitStyle === 'king';

  return (
    <group ref={root}>
      {/* Legs + shoes */}
      {([-1, 1] as const).map((s) => (
        <group key={s}>
          <mesh position={[s * 0.2, 0.32, 0]}>
            <cylinderGeometry args={[0.13, 0.12, 0.55, 20]} />
            <meshStandardMaterial color={pants} roughness={0.8} />
          </mesh>
          <mesh position={[s * 0.2, 0.07, 0.06]} scale={[0.15, 0.09, 0.22]}>
            <sphereGeometry args={[1, 24, 24]} />
            <meshStandardMaterial color="#1F2937" roughness={0.5} />
          </mesh>
        </group>
      ))}

      {/* Torso */}
      <mesh position={[0, 1.0, 0]} scale={[1, 1, 0.72]}>
        <cylinderGeometry args={[0.38, 0.46, 0.85, 40]} />
        <meshStandardMaterial color={clothes} roughness={0.65} />
      </mesh>

      {/* Neck + collar */}
      <mesh position={[0, 1.5, 0]}>
        <cylinderGeometry args={[0.14, 0.16, 0.25, 24]} />
        <meshStandardMaterial color={skin} roughness={0.6} />
      </mesh>
      {outfitStyle !== 'ninja' && (
        <mesh position={[0, 1.43, 0]} rotation={[Math.PI / 2, 0, 0]} scale={[1, 0.85, 1]}>
          <torusGeometry args={[0.19, 0.045, 12, 36]} />
          <meshStandardMaterial
            color={isKing ? GOLD : '#FFFFFF'}
            metalness={isKing ? 0.8 : 0}
            roughness={isKing ? 0.3 : 0.7}
          />
        </mesh>
      )}

      {/* Arms (pivot at shoulder) */}
      {([-1, 1] as const).map((s) => (
        <group key={s} position={[s * 0.5, 1.3, 0]}>
          <group ref={s === -1 ? armL : armR}>
            <group rotation={[0, 0, s * 0.2]}>
              <mesh position={[0, 0, 0]}>
                <sphereGeometry args={[0.16, 24, 24]} />
                <meshStandardMaterial color={clothes} roughness={0.65} />
              </mesh>
              <mesh position={[0, -0.2, 0]}>
                <capsuleGeometry args={[0.14, 0.2, 8, 16]} />
                <meshStandardMaterial color={clothes} roughness={0.65} />
              </mesh>
              <mesh position={[0, -0.55, 0]}>
                <capsuleGeometry args={[0.105, 0.26, 8, 16]} />
                <meshStandardMaterial color={skin} roughness={0.6} />
              </mesh>
              <mesh position={[0, -0.82, 0]}>
                <sphereGeometry args={[0.125, 24, 24]} />
                <meshStandardMaterial color={skin} roughness={0.6} />
              </mesh>
            </group>
          </group>
        </group>
      ))}

      <OutfitDetails style={outfitStyle} />
      {accessory === 'backpack' && <Backpack z={isKing ? -0.5 : -0.42} />}
      {accessory === 'scarf' && <Scarf />}

      {/* Head group — pivots around the neck so it can look at the pointer */}
      <group ref={head} position={[0, 1.55, 0]}>
        <group position={[0, -1.55, 0]}>
          {/* Skull */}
          <mesh position={[0, HEAD.cy, 0]} scale={[HEAD.rx, HEAD.ry, HEAD.rz]}>
            <sphereGeometry args={[1, 64, 48]} />
            <meshStandardMaterial color={skin} roughness={0.55} />
          </mesh>
          {/* Ears */}
          {([-1, 1] as const).map((s) => (
            <mesh key={s} position={[s * 0.59, 2.03, 0]} scale={[0.05, 0.1, 0.08]}>
              <sphereGeometry args={[1, 20, 20]} />
              <meshStandardMaterial color={skin} roughness={0.6} />
            </mesh>
          ))}

          <Eyes />
          <Brows color={hair} />
          <mesh position={[0, 1.96, 0.575]} scale={[0.055, 0.047, 0.05]}>
            <sphereGeometry args={[1, 20, 20]} />
            <meshStandardMaterial color={skin} roughness={0.5} />
          </mesh>
          <Mouth />
          <Cheeks />

          {/* Hair / headwear per outfit */}
          {outfitStyle === 'pirate' ? <PirateBandana /> : <Hair color={hair} />}
          {outfitStyle === 'ninja' && <NinjaBand />}
          {outfitStyle === 'pirate' && <Eyepatch />}
          {outfitStyle === 'adventurer' && <Hat />}
          {isKing && <Crown />}

          {/* Accessories */}
          {showHat && <Hat />}
          {showCrown && <Crown />}
          {accessory === 'glasses' && <Glasses />}
        </group>
      </group>
    </group>
  );
}

/* ------------------------------------------------------------------ */
/* Scene                                                               */
/* ------------------------------------------------------------------ */

function Scene(props: Omit<Props, 'size'> & { interactive: boolean }) {
  const dragging = useRef(false);

  return (
    <>
      <hemisphereLight args={['#ffffff', '#6b7280', 0.9]} />
      <directionalLight position={[3, 5, 4]} intensity={1.7} />
      <directionalLight position={[-4, 3, -3]} intensity={1.1} color={props.clothesColor} />
      <pointLight position={[0, 2, 3]} intensity={0.5} />

      <Character {...props} dragging={dragging} />

      {/* Ground ring + soft shadow */}
      <mesh position={[0, 0.005, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.05, 0.02, 12, 64]} />
        <meshBasicMaterial color={props.clothesColor} transparent opacity={0.8} />
      </mesh>
      <ContactShadows position={[0, 0.002, 0]} opacity={0.45} scale={4} blur={2.5} far={2} resolution={512} />

      <OrbitControls
        enabled={props.interactive}
        enablePan={false}
        enableZoom={false}
        target={[0, 1.4, 0]}
        minPolarAngle={Math.PI / 2.6}
        maxPolarAngle={Math.PI / 1.8}
        onStart={() => (dragging.current = true)}
        onEnd={() => (dragging.current = false)}
      />
    </>
  );
}

export default function AvatarPreview({
  skinColor,
  clothesColor,
  outfitStyle,
  accessory,
  size = 'lg',
  interactive = size === 'lg',
}: Props) {
  return (
    <motion.div
      className={`relative ${SIZES[size]} mx-auto`}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
    >
      {/* Background glow */}
      <div
        className="absolute inset-2 rounded-full blur-3xl opacity-30"
        style={{ background: clothesColor }}
      />

      <Canvas
        className="!absolute inset-0"
        dpr={[1, 2]}
        gl={{ alpha: true, antialias: true }}
        camera={{ position: [0, 1.7, 7.2], fov: 30 }}
        onCreated={({ camera }) => camera.lookAt(0, 1.4, 0)}
        style={{ cursor: interactive ? 'grab' : 'default' }}
      >
        <Scene
          skinColor={skinColor}
          clothesColor={clothesColor}
          outfitStyle={outfitStyle}
          accessory={accessory}
          interactive={interactive}
        />
      </Canvas>
    </motion.div>
  );
}