import { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import { geoNaturalEarth1, geoPath } from "d3-geo";
import { feature } from "topojson-client";
import type { Topology, GeometryCollection } from "topojson-specification";

const GEO_URL = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json";

const VIEWBOX_W = 960;
const VIEWBOX_H = 520;
const BASE_SCALE = 153;

const LOCATIONS_LNG_LAT: [number, number][] = [
  [46.6753, 24.7136],
  [39.1728, 21.5433],
  [50.0888, 26.4207],
  [47.9774, 29.3759],
  [13.4050, 52.5200],
  [55.2708, 25.2048],
];

const LABEL_OFFSETS: [number, number][] = [
  [0, -1],
  [-14, -1],
  [14, -1],
  [0, -1],
  [0, -1],
  [0, -1],
];

const INITIAL_TRANSFORM = { k: 2.4, x: -740, y: -230 };
const MIN_ZOOM = 1;
const MAX_ZOOM = 12;

interface Location { name: string; country: string }
interface XY { x: number; y: number }
interface Transform { k: number; x: number; y: number }

interface WorldAtlas extends Topology {
  objects: { countries: GeometryCollection; land: GeometryCollection };
}

function clamp(v: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, v));
}

function WorldMap({ locations }: { locations: Location[] }) {
  const [paths, setPaths] = useState<string[]>([]);
  const [basePositions, setBasePositions] = useState<XY[]>([]);
  const [tr, setTr] = useState<Transform>(INITIAL_TRANSFORM);
  const [dragging, setDragging] = useState(false);
  const dragStart = useRef<{ mx: number; my: number; tx: number; ty: number } | null>(null);
  const lastTouchDist = useRef<number | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const projection = geoNaturalEarth1()
      .scale(BASE_SCALE)
      .translate([VIEWBOX_W / 2, VIEWBOX_H / 2]);

    fetch(GEO_URL)
      .then((r) => r.json())
      .then((topo: WorldAtlas) => {
        const countries = feature(topo, topo.objects.countries);
        const countryPaths: string[] = [];
        if ("features" in countries) {
          const gen = geoPath(projection);
          for (const f of countries.features) {
            const d = gen(f);
            if (d) countryPaths.push(d);
          }
        }
        setPaths(countryPaths);
        const pos = LOCATIONS_LNG_LAT.map(([lng, lat]) => {
          const p = projection([lng, lat]);
          return p ? { x: p[0], y: p[1] } : { x: 0, y: 0 };
        });
        setBasePositions(pos);
      })
      .catch(() => {});
  }, []);

  const svgPoint = useCallback((clientX: number, clientY: number): XY => {
    const svg = svgRef.current;
    if (!svg) return { x: clientX, y: clientY };
    const rect = svg.getBoundingClientRect();
    const sx = (clientX - rect.left) / rect.width * VIEWBOX_W;
    const sy = (clientY - rect.top) / rect.height * VIEWBOX_H;
    return { x: sx, y: sy };
  }, []);

  const zoomAt = useCallback((cx: number, cy: number, factor: number) => {
    setTr((prev) => {
      const newK = clamp(prev.k * factor, MIN_ZOOM, MAX_ZOOM);
      const ratio = newK / prev.k;
      return {
        k: newK,
        x: cx - (cx - prev.x) * ratio,
        y: cy - (cy - prev.y) * ratio,
      };
    });
  }, []);

  const onWheel = useCallback((e: React.WheelEvent<SVGSVGElement>) => {
    e.preventDefault();
    const { x, y } = svgPoint(e.clientX, e.clientY);
    const factor = e.deltaY < 0 ? 1.2 : 1 / 1.2;
    zoomAt(x, y, factor);
  }, [svgPoint, zoomAt]);

  const onMouseDown = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    setDragging(true);
    dragStart.current = { mx: e.clientX, my: e.clientY, tx: tr.x, ty: tr.y };
  }, [tr]);

  const onMouseMove = useCallback((e: React.MouseEvent<SVGSVGElement>) => {
    if (!dragging || !dragStart.current) return;
    const scaleX = VIEWBOX_W / (svgRef.current?.getBoundingClientRect().width ?? VIEWBOX_W);
    const scaleY = VIEWBOX_H / (svgRef.current?.getBoundingClientRect().height ?? VIEWBOX_H);
    setTr((prev) => ({
      ...prev,
      x: dragStart.current!.tx + (e.clientX - dragStart.current!.mx) * scaleX,
      y: dragStart.current!.ty + (e.clientY - dragStart.current!.my) * scaleY,
    }));
  }, [dragging]);

  const onMouseUp = useCallback(() => {
    setDragging(false);
    dragStart.current = null;
  }, []);

  const onTouchStart = useCallback((e: React.TouchEvent<SVGSVGElement>) => {
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      lastTouchDist.current = Math.hypot(dx, dy);
    } else if (e.touches.length === 1) {
      const t = e.touches[0];
      dragStart.current = { mx: t.clientX, my: t.clientY, tx: tr.x, ty: tr.y };
    }
  }, [tr]);

  const onTouchMove = useCallback((e: React.TouchEvent<SVGSVGElement>) => {
    e.preventDefault();
    if (e.touches.length === 2) {
      const dx = e.touches[0].clientX - e.touches[1].clientX;
      const dy = e.touches[0].clientY - e.touches[1].clientY;
      const dist = Math.hypot(dx, dy);
      if (lastTouchDist.current !== null) {
        const cx = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const cy = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        const { x, y } = svgPoint(cx, cy);
        zoomAt(x, y, dist / lastTouchDist.current);
      }
      lastTouchDist.current = dist;
    } else if (e.touches.length === 1 && dragStart.current) {
      const t = e.touches[0];
      const scaleX = VIEWBOX_W / (svgRef.current?.getBoundingClientRect().width ?? VIEWBOX_W);
      const scaleY = VIEWBOX_H / (svgRef.current?.getBoundingClientRect().height ?? VIEWBOX_H);
      setTr((prev) => ({
        ...prev,
        x: dragStart.current!.tx + (t.clientX - dragStart.current!.mx) * scaleX,
        y: dragStart.current!.ty + (t.clientY - dragStart.current!.my) * scaleY,
      }));
    }
  }, [svgPoint, zoomAt]);

  const onTouchEnd = useCallback(() => {
    lastTouchDist.current = null;
    dragStart.current = null;
  }, []);

  const onReset = useCallback(() => setTr(INITIAL_TRANSFORM), []);

  const markerScale = 1 / tr.k;

  return (
    <div className="relative select-none" data-testid="reach-map">
      <svg
        ref={svgRef}
        viewBox={`0 0 ${VIEWBOX_W} ${VIEWBOX_H}`}
        style={{ width: "100%", height: "auto", display: "block", cursor: dragging ? "grabbing" : "grab" }}
        onWheel={onWheel}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <rect width={VIEWBOX_W} height={VIEWBOX_H} fill="#071520" />

        <g transform={`translate(${tr.x},${tr.y}) scale(${tr.k})`}>
          {paths.map((d, i) => (
            <path key={i} d={d} fill="#0d2f42" stroke="#1a4a62" strokeWidth={0.5 / tr.k} />
          ))}

          {basePositions.length > 0 && locations.map((loc, i) => {
            const pos = basePositions[i];
            const [ox, oy] = LABEL_OFFSETS[i];
            const labelSize = 9 * markerScale;
            const subSize = 7 * markerScale;
            const markerR = 5 * markerScale;
            const glowR = 10 * markerScale;
            const labelDist = 14 * markerScale;
            return (
              <g key={loc.name} transform={`translate(${pos.x}, ${pos.y})`}>
                <circle r={glowR} fill="#D4A847" opacity={0.15} />
                <circle r={markerR} fill="#D4A847" stroke="#fff" strokeWidth={0.8 * markerScale} />
                <text
                  x={ox * markerScale}
                  y={-labelDist + oy * markerScale}
                  textAnchor="middle"
                  fontFamily="Cairo, sans-serif"
                  fontSize={labelSize}
                  fontWeight="700"
                  fill="#D4A847"
                >
                  {loc.name}
                </text>
                <text
                  x={ox * markerScale}
                  y={-labelDist + oy * markerScale + labelSize + 1}
                  textAnchor="middle"
                  fontFamily="Cairo, sans-serif"
                  fontSize={subSize}
                  fill="rgba(255,255,255,0.45)"
                >
                  {loc.country}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <button
        onClick={onReset}
        className="absolute bottom-3 right-3 text-xs px-3 py-1.5 rounded-lg bg-white/5 border border-white/10 text-white/50 hover:text-white/80 hover:bg-white/10 transition-colors"
        data-testid="map-reset-btn"
      >
        Reset
      </button>
    </div>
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
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(43,185,214,0.15) 0%, transparent 70%)",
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
