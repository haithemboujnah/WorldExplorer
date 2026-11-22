import type { FeatureCollection } from 'geojson';

// Charge les frontières mondiales depuis un CDN public
export async function loadWorldGeoJson(): Promise<FeatureCollection> {
  const res = await fetch(
    'https://raw.githubusercontent.com/holtzy/D3-graph-gallery/master/DATA/world.geojson'
  );
  return res.json();
}