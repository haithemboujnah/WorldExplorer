import { Polyline, CircleMarker } from 'react-leaflet';
import type { ExplorationEdge, UnlockedCountry } from '../../types/dashboard';
import { getContinentColor } from '../../utils/continentColors';
import AnimatedEdge from './AnimatedEdge';

interface Props {
  edges: ExplorationEdge[];
  countries: UnlockedCountry[];
}

export default function ExplorationEdges({ edges, countries }: Props) {
  // Dictionnaire pour retrouver le pays à partir de l'ID
  const countriesById = new Map(countries.map((c) => [c.id, c]));

  return (
    <>
      {edges.map((edge, idx) => {
        const from = countriesById.get(edge.fromCountryId);
        const to = countriesById.get(edge.toCountryId);
        if (!from || !to) return null;

        const fromLat = parseFloat(edge.fromLatitude);
        const fromLng = parseFloat(edge.fromLongitude);
        const toLat = parseFloat(edge.toLatitude);
        const toLng = parseFloat(edge.toLongitude);

        if (isNaN(fromLat) || isNaN(toLat)) return null;

        // Couleur selon type
        const toColors = getContinentColor(to.continentName);

        const isOriginEdge = edge.isOriginEdge;
        const color = isOriginEdge ? '#FBBF24' : toColors.base;
        const glowColor = isOriginEdge ? 'rgba(251, 191, 36, 0.6)' : toColors.glow;

        // Points intermédiaires pour créer une courbe
        const midLat = (fromLat + toLat) / 2;
        const midLng = (fromLng + toLng) / 2;
        // Petit offset perpendiculaire pour une courbe
        const dx = toLng - fromLng;
        const dy = toLat - fromLat;
        const len = Math.sqrt(dx * dx + dy * dy);
        const offset = 0.06;
        const curveLat = midLat + (-dx / len) * offset;
        const curveLng = midLng + (dy / len) * offset;

        const positions: [number, number][] = [
          [fromLat, fromLng],
          [curveLat, curveLng],
          [toLat, toLng],
        ];

        return (
          <div key={`edge-${idx}`}>
            {/* Halo extérieur (glow) */}
            <Polyline
              positions={positions}
              pathOptions={{
                color: glowColor,
                weight: 8,
                opacity: 0.15,
                lineCap: 'round',
              }}
            />
            <AnimatedEdge positions={positions} color={color} speed={3500} />

            {/* Ligne pointillée principale */}
            <Polyline
              positions={positions}
              pathOptions={{
                color: color,
                weight: 2.5,
                opacity: 0.9,
                dashArray: '6, 10',
                lineCap: 'round',
                className: 'exploration-edge',
              }}
            />

            {/* Petits points aux extrémités (sur les pays) */}
            <CircleMarker
              center={[toLat, toLng]}
              radius={4}
              pathOptions={{
                color: color,
                fillColor: color,
                fillOpacity: 1,
                weight: 2,
                opacity: 1,
              }}
            />
          </div>
        );
      })}
    </>
  );
}