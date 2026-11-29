import { useEffect, useMemo, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Circle,
  GeoJSON,
  useMap,
} from 'react-leaflet';
import L from 'leaflet';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Crosshair,
  ZoomIn,
  ZoomOut,
  Lock,
  Unlock,
  Palette,
  Landmark,
  Globe2,
  Star,
  MapPin,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import type { UnlockedCountry, ExplorationEdge } from '../../types/dashboard';
import { getContinentColor } from '../../utils/continentColors';
import { loadWorldGeoJson } from '../../utils/loadGeoJson';
import ExplorationEdges from './ExplorationEdges';

// Fix icônes Leaflet avec Vite
import markerIcon2x from 'leaflet/dist/images/marker-icon-2x.png';
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';
import AvatarPreview from '../avatar/AvatarPreview';
import { useFullscreen } from '../../hooks/useFullscreen';

delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});

// ==================================================
// CONSTANTES AVATAR
// ==================================================

const OUTFIT_EMOJI: Record<string, string> = {
  explorer: '🧑‍🚀',
  adventurer: '🤠',
  scientist: '🧑‍🔬',
  king: '🤴',
  ninja: '🥷',
  pirate: '🏴‍☠️',
};

const ACCESSORY_EMOJI: Record<string, string> = {
  none: '',
  hat: '🎩',
  glasses: '🕶️',
  backpack: '🎒',
  scarf: '🧣',
  crown: '👑',
};

// ==================================================
// TYPES
// ==================================================

interface AvatarPosition {
  countryId?: number;
  latitude?: number;
  longitude?: number;
  countryName?: string;
  countryFlag?: string;
  skinColor?: string;
  clothesColor?: string;
  outfitStyle?: string;
  accessory?: string;
}

interface Props {
  countries: UnlockedCountry[];
  onCountryClick: (country: UnlockedCountry) => void;
  explorationEdges?: ExplorationEdge[];
  avatarPosition?: AvatarPosition;
}

// ==================================================
// AVATAR MAP MARKER (composant)
// ==================================================

function AvatarMapMarker({
  position,
  avatar,
  onClick,
}: {
  position: [number, number];
  avatar: AvatarPosition;
  onClick: () => void;
}) {
  const markerElement = useMemo(() => document.createElement('div'), []);

  const icon = useMemo(
    () =>
      L.divIcon({
        className: 'avatar-3d-marker',
        html: markerElement,
        iconSize: [80, 96],
        iconAnchor: [40, 88],
      }),
    [markerElement]
  );

  return (
    <>
      <Marker
        position={position}
        icon={icon}
        zIndexOffset={2000}
        eventHandlers={{ click: onClick }}
      >
        <Popup className="custom-popup">
          <div className="text-center p-1">
            <p className="font-bold text-slate-900">C'est toi !</p>
            <p className="text-xs text-slate-600 mt-1">
              {avatar.countryFlag} {avatar.countryName}
            </p>
          </div>
        </Popup>
      </Marker>

      {createPortal(
        <div style={{ width: 80, height: 96, pointerEvents: 'auto' }}>
          <AvatarPreview
            skinColor={avatar.skinColor ?? '🟡'}
            clothesColor={avatar.clothesColor ?? '#4F46E5'}
            outfitStyle={avatar.outfitStyle ?? 'explorer'}
            accessory={avatar.accessory ?? 'none'}
            size="sm"
          />
        </div>,
        markerElement
      )}
    </>
  );
}

// ==================================================
// MAP RESIZER (Leaflet adapte sa taille)
// ==================================================

function MapResizer({ isFullscreen }: { isFullscreen: boolean }) {
  const map = useMap();

  useEffect(() => {
    const updateMap = () => {
      map.invalidateSize({
        animate: false,
        pan: false,
      });
    };

    // Wait until fullscreen layout is applied
    requestAnimationFrame(() => {
      updateMap();

      setTimeout(updateMap, 300);
      setTimeout(updateMap, 600);
    });

    window.addEventListener('resize', updateMap);

    return () => {
      window.removeEventListener('resize', updateMap);
    };
  }, [map, isFullscreen]);

  return null;
}

// ==================================================
// COMPOSANT PRINCIPAL
// ==================================================

export default function WorldMap({
  countries,
  onCountryClick,
  explorationEdges = [],
  avatarPosition,
}: Props) {
  const [geoData, setGeoData] = useState<FeatureCollection | null>(null);
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  // ================= PLEIN ÉCRAN =================
  const containerRef = useRef<HTMLDivElement>(null);
  const { isFullscreen, toggle, exit } = useFullscreen();

  // ESC pour quitter + blocage du scroll du body
  useEffect(() => {
    if (!isFullscreen) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') exit();
    };

    document.body.classList.add('map-fullscreen');
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.classList.remove('map-fullscreen');
      window.removeEventListener('keydown', onKey);
    };
  }, [isFullscreen, exit]);

  // ================= FILTRAGE =================

  const unlockedCountries = useMemo(
    () => countries.filter((c) => c.isUnlocked),
    [countries]
  );

  const accessibleCountries = useMemo(
    () => countries.filter((c) => !c.isUnlocked && c.isAccessible),
    [countries]
  );

  const inaccessibleCountries = useMemo(
    () => countries.filter((c) => !c.isUnlocked && !c.isAccessible),
    [countries]
  );

  const unlockedCount = unlockedCountries.length;
  const accessibleCount = accessibleCountries.length;

  const allByCode = useMemo(() => {
    const map = new Map<string, UnlockedCountry>();
    countries.forEach((c) => map.set(c.code.toUpperCase(), c));
    return map;
  }, [countries]);

  const center: [number, number] = useMemo(() => {
    const origin = countries.find((c) => c.isOrigin);
    if (origin?.latitude != null && origin?.longitude != null) {
      return [origin.latitude, origin.longitude];
    }
    return [20, 0];
  }, [countries]);

  // ================= GEOJSON =================

  useEffect(() => {
    let active = true;
    loadWorldGeoJson()
      .then((data) => {
        if (active) setGeoData(data);
      })
      .catch((err) => console.error('GeoJSON load error:', err));
    return () => {
      active = false;
    };
  }, []);

  const handleCountryClick = (country: UnlockedCountry) => {
    onCountryClick(country);
  };

  // ================= STYLE DES PAYS =================

  const countryStyle = (
    feature?: Feature<Geometry, any>
  ): L.PathOptions => {
    const code = feature?.properties?.ISO_A3?.toUpperCase();
    const country = code ? allByCode.get(code) : null;

    const isUnlocked = country?.isUnlocked ?? false;
    const isOrigin = country?.isOrigin ?? false;
    const isAccessible = country?.isAccessible ?? false;
    const isHovered = code === hoveredCode;

    if (!country) {
      return {
        fillColor: '#475569',
        fillOpacity: 0.05,
        color: '#334155',
        weight: 0.5,
        opacity: 0.5,
      };
    }

    if (!isUnlocked && !isAccessible) {
      return {
        fillColor: '#94a3b8',
        fillOpacity: isHovered ? 0.15 : 0.08,
        color: '#64748b',
        weight: isHovered ? 1 : 0.7,
        opacity: 0.5,
      };
    }

    if (!isUnlocked && isAccessible) {
      return {
        fillColor: '#06b6d4',
        fillOpacity: isHovered ? 0.5 : 0.25,
        color: '#22d3ee',
        weight: isHovered ? 2.5 : 1.5,
        opacity: 1,
        dashArray: '4, 3',
      };
    }

    const colors = getContinentColor(country.continentName);

    if (isOrigin) {
      return {
        fillColor: '#F59E0B',
        fillOpacity: isHovered ? 0.85 : 0.65,
        color: '#FCD34D',
        weight: isHovered ? 3 : 2,
        opacity: 1,
      };
    }

    return {
      fillColor: colors.base,
      fillOpacity: isHovered ? 0.8 : 0.6,
      color: colors.hover,
      weight: isHovered ? 3 : 1.5,
      opacity: 1,
    };
  };

  const geoJsonKey = useMemo(
    () =>
      countries
        .map((c) => `${c.code}-${c.isUnlocked}-${c.isAccessible}`)
        .sort()
        .join('|'),
    [countries]
  );

  const avatarKey = useMemo(
    () =>
      avatarPosition
        ? `${avatarPosition.countryId}-${avatarPosition.skinColor}-${avatarPosition.clothesColor}-${avatarPosition.outfitStyle}-${avatarPosition.accessory}`
        : 'no-avatar',
    [avatarPosition]
  );

  // ================= RENDER =================

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6 }}
      onDoubleClick={(e) => {
        if ((e.target as HTMLElement).closest('button')) return;
        if (!isFullscreen) toggle(containerRef.current ?? undefined);
      }}
      className={`relative overflow-hidden bg-slate-900 transition-all ${
        isFullscreen
          ? 'fixed inset-0 z-[999] rounded-none border-0'
          : 'rounded-3xl border border-slate-800 shadow-2xl shadow-indigo-500/10'
      }`}
      style={{ height: isFullscreen ? '100vh' : '600px' }}
    >
      <MapContainer
        center={center}
        zoom={3}
        minZoom={2}
        maxZoom={8}
        scrollWheelZoom={true}
        zoomControl={false}
        attributionControl={true}
        style={{ height: '100%', width: '100%', background: '#0f172a' }}
      >
        {/* Resizer (indispensable pour le plein écran) */}
        <MapResizer isFullscreen={isFullscreen} />

        <TileLayer
          url={`https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${import.meta.env.VITE_CARTO_KEY}`}
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />

        {/* ================= GEOJSON POLYGONES ================= */}
        {geoData && (
          <GeoJSON
            key={geoJsonKey}
            data={geoData}
            style={countryStyle}
            onEachFeature={(feature, layer) => {
              const code = feature.properties?.ISO_A3?.toUpperCase();
              if (!code) return;

              const country = allByCode.get(code);
              const name = feature.properties?.NAME ?? 'Inconnu';

              layer.bindTooltip(
                country?.isUnlocked
                  ? `
                    <div style="text-align:center;padding:4px 8px;">
                      <span style="font-size:20px;">${country.flagUrl}</span>
                      <div style="font-weight:700;margin-top:2px;">${country.name}</div>
                      ${
                        country.isOrigin
                          ? '<div style="color:#F59E0B;font-size:11px;">★ Pays d’origine</div>'
                          : ''
                      }
                    </div>
                  `
                  : country?.isAccessible
                  ? `
                    <div style="text-align:center;padding:4px 8px;">
                      <div style="font-weight:600;">${country.name}</div>
                      <div style="font-size:10px;color:#22d3ee;">
                        Accessible — Clique pour quiz
                      </div>
                    </div>
                  `
                  : `
                    <div style="text-align:center;padding:4px 8px;">
                      <div style="font-weight:600;">${name}</div>
                      <div style="font-size:10px;color:#94a3b8;">
                        Non accessible
                      </div>
                    </div>
                  `,
                {
                  permanent: false,
                  direction: 'top',
                  className: 'custom-tooltip',
                  offset: [0, -5],
                }
              );

              layer.on({
                mouseover: (e) => {
                  setHoveredCode(code);
                  e.target.setStyle({
                    weight: 3,
                    fillOpacity: country?.isUnlocked
                      ? 0.75
                      : country?.isAccessible
                      ? 0.5
                      : 0.2,
                  });
                  e.target.bringToFront();
                },
                mouseout: (e) => {
                  setHoveredCode(null);
                  e.target.setStyle(countryStyle(feature));
                },
                click: (e) => {
                  L.DomEvent.stopPropagation(e);

                  if (country) {
                    handleCountryClick(country);
                  }
                },
              });
            }}
          />
        )}

        {/* ================= LIGNES D'EXPLORATION ================= */}
        {explorationEdges.length > 0 && (
          <ExplorationEdges edges={explorationEdges} countries={countries} />
        )}

        {/* ================= PAYS DÉBLOQUÉS ================= */}
        {unlockedCountries.map((c) => {
          if (c.latitude == null || c.longitude == null) return null;

          const colors = getContinentColor(c.continentName);
          const isOrigin = c.isOrigin;

          return (
            <div key={`unlocked-${c.id}`}>
              <Circle
                center={[c.latitude, c.longitude]}
                radius={isOrigin ? 350000 : 200000}
                pathOptions={{
                  color: isOrigin ? '#F59E0B' : colors.base,
                  fillColor: isOrigin ? '#F59E0B' : colors.base,
                  fillOpacity: 0.08,
                  weight: 0,
                  className: 'pulse-circle',
                }}
              />

              <Circle
                center={[c.latitude, c.longitude]}
                radius={isOrigin ? 180000 : 100000}
                pathOptions={{
                  color: isOrigin ? '#FBBF24' : colors.hover,
                  fillColor: isOrigin ? '#FBBF24' : colors.hover,
                  fillOpacity: 0.15,
                  weight: 1,
                  opacity: 0.4,
                }}
              />

              <Marker
                position={[c.latitude, c.longitude]}
                icon={L.divIcon({
                  className: 'custom-marker',
                  html: `
                    <div
                      class="marker-wrapper ${isOrigin ? 'origin' : ''}"
                      style="
                        --marker-color: ${colors.base};
                        --marker-glow: ${colors.glow};
                      "
                    >
                      <span class="marker-emoji">${c.flagUrl || ''}</span>
                    </div>
                  `,
                  iconSize: [44, 44],
                  iconAnchor: [22, 44],
                })}
                eventHandlers={{
                  click: () => handleCountryClick(c),
                  mouseover: (e) => e.target.setZIndexOffset(1000),
                  mouseout: (e) => e.target.setZIndexOffset(0),
                }}
              >
                <Popup className="custom-popup">
                  <div className="text-center p-1">
                    <p className="text-3xl mb-1">{c.flagUrl}</p>
                    <p className="font-bold text-slate-900 text-base">{c.name}</p>
                    {c.capital && (
                      <p className="text-xs text-slate-600 flex items-center justify-center gap-1">
                        <Landmark size={13} />
                        {c.capital}
                      </p>
                    )}
                    <p className="text-xs text-slate-500 mt-1 flex items-center justify-center gap-1">
                      <Globe2 size={13} />
                      {c.continentName}
                    </p>
                    {isOrigin && (
                      <p className="text-xs text-amber-600 font-bold mt-1 flex items-center justify-center gap-1">
                        <Star size={13} />
                        Ton pays d'origine
                      </p>
                    )}
                    <p className="text-xs text-cyan-600 font-semibold mt-2">
                      Clique pour ouvrir
                    </p>
                  </div>
                </Popup>
              </Marker>
            </div>
          );
        })}

        {/* ================= PAYS ACCESSIBLES ================= */}
        {accessibleCountries.map((c) => {
          if (c.latitude == null || c.longitude == null) return null;

          return (
            <Marker
              key={`accessible-${c.id}`}
              position={[c.latitude, c.longitude]}
              icon={L.divIcon({
                className: 'custom-marker',
                html: `
                  <div class="marker-wrapper accessible">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/>
                      <path d="M7 11V7a5 5 0 0 1 9.9-1"/>
                    </svg>
                  </div>
                `,
                iconSize: [38, 38],
                iconAnchor: [19, 38],
              })}
              eventHandlers={{
                click: () => handleCountryClick(c),
                mouseover: (e) => e.target.setZIndexOffset(1000),
                mouseout: (e) => e.target.setZIndexOffset(0),
              }}
            >
              <Popup className="custom-popup">
                <div className="text-center p-1">
                  <Unlock size={24} className="mx-auto mb-2 text-cyan-500" />
                  <p className="font-bold text-slate-900 text-base">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.continentName}</p>
                  <p className="text-xs text-cyan-600 font-semibold mt-2 flex items-center justify-center gap-1">
                    <Unlock size={13} />
                    Accessible ! Clique pour le quiz
                  </p>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* ================= PAYS INACCESSIBLES ================= */}
        {inaccessibleCountries.map((c) => {
          if (c.latitude == null || c.longitude == null) return null;

          return (
            <Marker
              key={`inaccessible-${c.id}`}
              position={[c.latitude, c.longitude]}
              icon={L.divIcon({
                className: 'custom-marker',
                html: `
                  <div class="marker-wrapper locked">
                    <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                      <rect x="3" y="11" width="18" height="11" rx="2"/>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"/>
                    </svg>
                  </div>
                `,
                iconSize: [34, 34],
                iconAnchor: [17, 34],
              })}
              eventHandlers={{
                click: () => handleCountryClick(c),
                mouseover: (e) => e.target.setZIndexOffset(1000),
                mouseout: (e) => e.target.setZIndexOffset(0),
              }}
            >
              <Popup className="custom-popup">
                <div className="text-center p-1">
                  <Lock size={24} className="mx-auto mb-2 text-slate-500" />
                  <p className="font-bold text-slate-900 text-base">{c.name}</p>
                  <p className="text-xs text-slate-500">{c.continentName}</p>
                  <p className="text-xs text-slate-500 mt-2">
                    Explore d'abord ses voisins
                  </p>
                </div>
              </Popup>
            </Marker>
          );
        })}

        {/* ================= AVATAR ================= */}
        {avatarPosition?.latitude != null &&
          avatarPosition?.longitude != null && (
            <AvatarMapMarker
              key={avatarKey}
              position={[avatarPosition.latitude, avatarPosition.longitude]}
              avatar={avatarPosition}
              onClick={() => {
                const country = countries.find(
                  (c) => c.id === avatarPosition.countryId
                );
                if (country) handleCountryClick(country);
              }}
            />
          )}

        {/* Contrôles */}
        <MapControls
          center={center}
          isFullscreen={isFullscreen}
          onToggleFullscreen={() => toggle(containerRef.current ?? undefined)}
        />
      </MapContainer>

      {/* ================= BADGE PLEIN ÉCRAN ================= */}
      <AnimatePresence>
        {isFullscreen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-[500] bg-slate-900/95 backdrop-blur-md border border-cyan-500/40 rounded-full px-4 py-2 shadow-xl shadow-cyan-500/20 flex items-center gap-2"
          >
            <Maximize2 size={14} className="text-cyan-400" />
            <span className="text-xs text-white font-bold">Mode plein écran</span>
            <span className="text-[10px] text-slate-400">· Esc pour quitter</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ================= LÉGENDE ================= */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.5 }}
        className="absolute bottom-4 left-4 z-[400] bg-slate-900/95 backdrop-blur-md border border-slate-700/70 rounded-2xl p-3 text-xs shadow-xl max-w-[200px]"
      >
        <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-2 flex items-center gap-2">
          <Palette size={13} />
          Légende
        </p>

        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-400 shadow-lg shadow-amber-500/50" />
            <span className="text-slate-300">Pays d'origine</span>
          </div>

          {[
            ...new Set(
              unlockedCountries
                .filter((c) => !c.isOrigin)
                .map((c) => c.continentName)
            ),
          ].map((cont) => {
            const colors = getContinentColor(cont);
            return (
              <div key={cont} className="flex items-center gap-2">
                <span
                  className="w-3 h-3 rounded-full"
                  style={{
                    background: colors.base,
                    boxShadow: `0 0 8px ${colors.glow}`,
                  }}
                />
                <span className="text-slate-300 truncate">{cont}</span>
              </div>
            );
          })}

          {accessibleCount > 0 && (
            <div className="flex items-center gap-2">
              <span className="w-3 h-3 rounded-full bg-cyan-500 border-2 border-dashed border-cyan-300" />
              <span className="text-cyan-300">Accessible (quiz)</span>
            </div>
          )}

          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-slate-700 border border-dashed border-slate-500" />
            <span className="text-slate-400">Non accessible</span>
          </div>

          {avatarPosition?.latitude != null && (
            <div className="flex items-center gap-2">
              <span className="text-sm emoji">
                {OUTFIT_EMOJI[avatarPosition.outfitStyle ?? 'explorer'] ?? '🧑'}
              </span>
              <span className="text-indigo-300">Toi (position)</span>
            </div>
          )}

          {explorationEdges.length > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-3 h-0.5 border-t-2 border-dashed border-amber-400" />
              <span className="text-slate-400">Exploration</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* ================= COMPTEUR ================= */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.6 }}
        className="absolute top-4 left-4 z-[400] bg-slate-900/95 backdrop-blur-md border border-cyan-500/40 rounded-2xl px-4 py-3 text-center shadow-xl shadow-cyan-500/20"
      >
        <motion.p
          key={unlockedCount}
          initial={{ scale: 1.5, color: '#22d3ee' }}
          animate={{ scale: 1, color: '#06b6d4' }}
          className="text-3xl font-extrabold"
        >
          {unlockedCount}
        </motion.p>
        <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold">
          pays explorés
        </p>
        <p className="text-[9px] text-slate-500 mt-0.5">
          / {countries.length} total
        </p>
        {accessibleCount > 0 && (
          <p className="text-[9px] text-cyan-400 mt-1 font-bold flex items-center justify-center gap-1">
            <Unlock size={11} />
            {accessibleCount} accessible{accessibleCount > 1 ? 's' : ''}
          </p>
        )}
      </motion.div>

      {/* ================= BANNIÈRE HOVER ================= */}
      <AnimatePresence>
        {hoveredCode && allByCode.get(hoveredCode) && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className={`absolute bottom-4 left-1/2 -translate-x-1/2 z-[400] backdrop-blur-md rounded-2xl px-5 py-3 shadow-2xl flex items-center gap-3 ${
              allByCode.get(hoveredCode)!.isUnlocked
                ? 'bg-slate-900/95 border border-cyan-500/40 shadow-cyan-500/30'
                : allByCode.get(hoveredCode)!.isAccessible
                ? 'bg-slate-900/95 border border-cyan-400/40 shadow-cyan-400/20'
                : 'bg-slate-900/95 border border-slate-600/40'
            }`}
          >
            <span className="text-3xl">
              {allByCode.get(hoveredCode)!.isUnlocked ? (
                allByCode.get(hoveredCode)!.flagUrl
              ) : allByCode.get(hoveredCode)!.isAccessible ? (
                <Unlock size={27} className="text-cyan-400" />
              ) : (
                <Lock size={27} className="text-slate-400" />
              )}
            </span>

            <div>
              <p className="text-white font-bold">
                {allByCode.get(hoveredCode)!.name}
              </p>
              <p className="text-xs text-slate-400">
                {allByCode.get(hoveredCode)!.isUnlocked ? (
                  <>
                    {allByCode.get(hoveredCode)!.capital && (
                      <>
                        <Landmark size={12} className="inline mr-1" />
                        {allByCode.get(hoveredCode)!.capital} ·{' '}
                      </>
                    )}
                  </>
                ) : allByCode.get(hoveredCode)!.isAccessible ? (
                  <>
                    <Unlock size={11} className="inline mr-1 text-cyan-400" />
                    Accessible ·{' '}
                  </>
                ) : (
                  <>
                    <Lock size={11} className="inline mr-1" />
                    Non accessible ·{' '}
                  </>
                )}
                {allByCode.get(hoveredCode)!.continentName}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

// ==================================================
// MAP CONTROLS
// ==================================================

function MapControls({
  center,
  isFullscreen,
  onToggleFullscreen,
}: {
  center: [number, number];
  isFullscreen: boolean;
  onToggleFullscreen: () => void;
}) {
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
        title={isFullscreen ? 'Quitter le plein écran' : 'Plein écran'}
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