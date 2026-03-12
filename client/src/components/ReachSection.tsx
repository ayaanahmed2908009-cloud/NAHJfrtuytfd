import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const VIEWBOX_W = 960;
const VIEWBOX_H = 500;

const coordinates: [number, number][] = [
  [46.6753, 24.7136],  // Riyadh
  [39.1728, 21.5433],  // Jeddah
  [50.0888, 26.4207],  // Eastern Province
  [47.9774, 29.3759],  // Kuwait City
  [13.4050, 52.5200],  // Berlin
  [55.2708, 25.2048],  // Dubai
];

// Label offset [dx, dy] per marker to avoid geographic overlap
const labelOffsets: [number, number][] = [
  [0, -14],    // Riyadh — above
  [-12, -14],  // Jeddah — above-left
  [12, -14],   // Eastern Province — above-right
  [0, -14],    // Kuwait City — above
  [0, -14],    // Berlin — above
  [0, -14],    // Dubai — above
];

interface Location {
  name: string;
  country: string;
}

interface WorldAtlas extends Topology {
  objects: {
    countries: GeometryCollection;
    land: GeometryCollection;
  };
}

function WorldMap({ locations }: { locations: Location[] }) {
  const [paths, setPaths] = useState<string[]>([]);
  const [markerPositions, setMarkerPositions] = useState<{ x: number; y: number }[]>([]);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const projection = geoNaturalEarth1()
      .scale(153)
      .translate([VIEWBOX_W / 2, VIEWBOX_H / 2]);

    const pathGen = geoPath(projection);

    fetch(GEO_URL)
      .then((r) => r.json())
      .then((topology: WorldAtlas) => {
        const countries = feature(topology, topology.objects.countries);
        const countryPaths: string[] = [];
        if ("features" in countries) {
          for (const f of countries.features) {
            const d = pathGen(f);
            if (d) countryPaths.push(d);
          }
        }
        setPaths(countryPaths);

        const positions = coordinates.map(([lng, lat]) => {
          const proj = projection([lng, lat]);
          return proj ? { x: proj[0], y: proj[1] } : { x: 0, y: 0 };
        });
        setMarkerPositions(positions);
      })
      .catch(() => {});
  }, []);

  const points = locations.map((loc, i) => ({
    ...loc,
    pos: markerPositions[i] ?? { x: 0, y: 0 },
    offset: labelOffsets[i] ?? [0, -14],
  }));

  return (
    <svg
      ref={svgRef}
      viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
      style={{ width: "100%", height: "auto", display: "block" }}
      data-testid="reach-map"
    >
      <rect width={VIEWBOX_W} height={VIEWBOX_H} fill="#071520" rx={12} />

      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="#0d2f42"
          stroke="#1a4a62"
          strokeWidth={0.5}
        />
      ))}

      {markerPositions.length > 0 &&
        points.map(({ name, country, pos, offset }) => (
          <g key={name} transform={`translate(${pos.x}, ${pos.y})`}>
            <circle r={10} fill="#D4A847" opacity={0.15} />
            <circle r={5} fill="#D4A847" stroke="#fff" strokeWidth={0.8} />
            <text
              x={offset[0]}
              y={offset[1]}
              textAnchor="middle"
              fontFamily="Cairo, sans-serif"
              fontSize={10}
              fontWeight="700"
              fill="#D4A847"
            >
              {name}
            </text>
            <text
              x={offset[0]}
              y={offset[1] + 10}
              textAnchor="middle"
              fontFamily="Cairo, sans-serif"
              fontSize={7.5}
              fill="rgba(255,255,255,0.45)"
            >
              {country}
            </text>
          </g>
        ))}
    </svg>
  );
}

export function ReachSection() {
  const { content, isRTL } = useLanguage();
  const { reach } = content;

  return (
    <section
      id="reach"
      className="relative py-20 sm:py-28 lg:py-36 bg-[#060e14] overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
      data-testid="reach-section"
    >
      <div
        className="absolute inset-0 opacity-20"
        style={{
          background:
            "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(43,185,214,0.15) 0%, transparent 70%)",
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4"
            data-testid="reach-title"
          >
            {reach.title}
          </h2>
          <div className="w-20 h-1 bg-[#D4A847] rounded-full mx-auto mb-6" />
          <p className="text-white/40 text-lg max-w-xl mx-auto">{reach.subtitle}</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="rounded-2xl overflow-hidden border border-white/5"
        >
          <WorldMap locations={reach.locations} />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-3 mt-8 sm:mt-12"
          data-testid="reach-locations-list"
        >
          {reach.locations.map((loc, i) => (
            <div
              key={i}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 text-sm"
              data-testid={`reach-location-${i}`}
            >
              <span className="w-2 h-2 rounded-full bg-[#D4A847]" />
              {loc.name}
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
