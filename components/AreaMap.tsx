import { areas } from "@/content/site";

// Equirectangular projection around 38°N. Positions are true relative locations.
const LON0 = -122.95;
const LON1 = -120.95;
const LAT0 = 38.95;
const LAT1 = 37.15;
const K = Math.cos((38 * Math.PI) / 180);
const W = 1000;
const H = Math.round(((LAT0 - LAT1) / ((LON1 - LON0) * K)) * W);
const px = (lon: number) => ((lon - LON0) / (LON1 - LON0)) * W;
const py = (lat: number) => ((LAT0 - lat) / (LAT0 - LAT1)) * H;

const fmt = (lat: number, lon: number) => `${lat.toFixed(2)}° N  ${Math.abs(lon).toFixed(2)}° W`;

/**
 * An abstract coordinate map: true positions of the three service areas on a
 * graticule. Deliberately no coastline or borders, so nothing is drawn wrong.
 */
export default function AreaMap({ className = "" }: { className?: string }) {
  const hq = areas[0];
  const lons = [];
  for (let l = -122.75; l <= -121; l += 0.25) lons.push(l);
  const lats = [];
  for (let l = 37.25; l <= 38.9; l += 0.25) lats.push(l);

  return (
    <figure className={className}>
      <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full text-ivory" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">Service area map</title>
        <desc id="map-desc">Sacramento, home base, with Napa to the southwest and the Peninsula further south, all served by USA Valet Parking.</desc>
        <g stroke="currentColor" strokeOpacity="0.08" strokeWidth="1">
          {lons.map((l) => (
            <line key={`lo${l}`} x1={px(l)} x2={px(l)} y1="0" y2={H} />
          ))}
          {lats.map((l) => (
            <line key={`la${l}`} y1={py(l)} y2={py(l)} x1="0" x2={W} />
          ))}
        </g>
        <g fill="currentColor" fillOpacity="0.35" fontFamily="var(--font-mono)" fontSize="15" letterSpacing="1">
          {lats.filter((_, i) => i % 2 === 1).map((l) => (
            <text key={`t${l}`} x="8" y={py(l) - 6}>
              {l.toFixed(1)}°
            </text>
          ))}
        </g>

        {/* routes from Sacramento */}
        <g fill="none" stroke="currentColor" strokeOpacity="0.45" strokeWidth="1.2" strokeDasharray="3 7">
          {areas.slice(1).map((a) => {
            const x1 = px(hq.lon), y1 = py(hq.lat), x2 = px(a.lon), y2 = py(a.lat);
            const cx = (x1 + x2) / 2 + (y2 - y1) * 0.25;
            const cy = (y1 + y2) / 2 - (x2 - x1) * 0.25;
            return <path key={a.id} d={`M${x1} ${y1} Q${cx} ${cy} ${x2} ${y2}`} />;
          })}
        </g>

        {areas.map((a, i) => {
          const x = px(a.lon), y = py(a.lat);
          const right = a.id !== "sacramento";
          return (
            <g key={a.id}>
              <circle cx={x} cy={y} r={i === 0 ? 120 : 80} fill="currentColor" fillOpacity="0.035" stroke="currentColor" strokeOpacity="0.14" />
              <circle cx={x} cy={y} r={i === 0 ? 7 : 5} fill={i === 0 ? "#a92a3e" : "currentColor"} />
              {i === 0 && <circle cx={x} cy={y} r="16" fill="none" stroke="#a92a3e" strokeOpacity="0.6" />}
              <text x={right ? x + 18 : x - 18} y={y - 10} textAnchor={right ? "start" : "end"} fill="currentColor" fontFamily="var(--font-display)" fontSize="46">
                {a.name}
              </text>
              <text x={right ? x + 18 : x - 18} y={y + 26} textAnchor={right ? "start" : "end"} fill="currentColor" fillOpacity="0.5" fontFamily="var(--font-mono)" fontSize="17" letterSpacing="1">
                {i === 0 ? "HOME BASE  ·  " : ""}
                {fmt(a.lat, a.lon)}
              </text>
            </g>
          );
        })}
      </svg>
      <figcaption className="mt-3 text-xs text-steel">Positions to scale. Shaded rings indicate surrounding communities served.</figcaption>
    </figure>
  );
}
