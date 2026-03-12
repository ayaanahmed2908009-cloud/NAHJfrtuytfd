import { Component, useEffect, useRef, useState, lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/lib/language-context";
import type { ReactNode } from "react";

const GlobeLazy = lazy(() => import("react-globe.gl"));

interface LocationPoint {
  lat: number;
  lng: number;
  name: string;
  country: string;
}

interface GlobeMethods {
  controls: () => {
    autoRotate: boolean;
    enableZoom: boolean;
    minDistance: number;
    maxDistance: number;
  };
  pointOfView: (pov: { lat: number; lng: number; altitude: number }, ms: number) => void;
}

const COORDINATES: [number, number][] = [
  [24.7136, 46.6753],
  [21.5433, 39.1728],
  [26.4207, 50.0888],
  [29.3759, 47.9774],
  [52.5200, 13.4050],
  [25.2048, 55.2708],
];

const COUNTRY_FLAGS: Record<string, string> = {
  "السعودية": "🇸🇦", "Saudi Arabia": "🇸🇦",
  "الكويت": "🇰🇼",   "Kuwait": "🇰🇼",
  "ألمانيا": "🇩🇪",   "Germany": "🇩🇪",
  "الإمارات": "🇦🇪",  "UAE": "🇦🇪",
};

interface ErrorBoundaryProps { children: ReactNode; fallback: ReactNode }

class GlobeErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() { return { hasError: true }; }
  render() {
    return this.state.hasError ? this.props.fallback : this.props.children;
  }
}

function StaticFallback({ count, label }: { count: string; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-16" data-testid="globe-fallback">
      <div className="relative w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-white/10 bg-gradient-to-br from-[#0a2a3a] to-[#0d3548] flex items-center justify-center shadow-2xl">
        <div className="absolute inset-4 rounded-full border border-dashed border-white/10" />
        <div className="text-center">
          <p className="text-[#D4A847] text-5xl font-bold mb-2">{count}</p>
          <p className="text-white/50 text-sm">{label}</p>
        </div>
      </div>
    </div>
  );
}

function GlobeView({ locationData, fallbackCount, fallbackLabel }: {
  locationData: { name: string; country: string }[];
  fallbackCount: string;
  fallbackLabel: string;
}) {
  const globeRef = useRef<Record<string, never>>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [webgl, setWebgl] = useState(true);
  const [size, setSize] = useState(600);

  const isMobile = size < 480;
  const altitude = isMobile ? 1.1 : 1.6;

  const pointsData: LocationPoint[] = locationData.map((loc, i) => ({
    lat: COORDINATES[i][0],
    lng: COORDINATES[i][1],
    name: loc.name,
    country: loc.country,
  }));

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) { setWebgl(false); return; }
    } catch { setWebgl(false); return; }

    const update = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.offsetWidth;
      setSize(w < 640 ? Math.min(w, 380) : Math.min(w * 0.78, 680));
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!ready) return;
    const globe = globeRef.current as unknown as GlobeMethods | null;
    if (!globe) return;
    const ctrl = globe.controls();
    ctrl.autoRotate = false;
    ctrl.enableZoom = false;
    ctrl.minDistance = 280;
    ctrl.maxDistance = 280;
    globe.pointOfView({ lat: 28, lng: 42, altitude }, 0);
  }, [ready, altitude]);

  if (!webgl) return <StaticFallback count={fallbackCount} label={fallbackLabel} />;

  return (
    <div
      ref={containerRef}
      className="flex flex-col items-center"
      style={{ overflow: "hidden" }}
      data-testid="globe-container"
    >
      <Suspense fallback={<StaticFallback count={fallbackCount} label={fallbackLabel} />}>
        <GlobeLazy
          ref={globeRef as React.MutableRefObject<null>}
          width={size}
          height={size}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-day.jpg"
          atmosphereColor="#a8d4e8"
          atmosphereAltitude={0.15}
          onGlobeReady={() => setReady(true)}
          pointsData={pointsData}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => "#c0392b"}
          pointAltitude={0.05}
          pointRadius={0.55}
          pointLabel={(d: object) => {
            const p = d as LocationPoint;
            return `<div style="background:rgba(255,255,255,0.95);backdrop-filter:blur(8px);border:1px solid rgba(192,57,43,0.3);border-radius:10px;padding:8px 14px;font-family:Cairo,sans-serif;text-align:center;min-width:90px;box-shadow:0 4px 16px rgba(0,0,0,0.15)"><div style="color:#c0392b;font-weight:700;font-size:14px;margin-bottom:2px">${p.name}</div><div style="color:rgba(0,0,0,0.45);font-size:11px">${p.country}</div></div>`;
          }}
          onPointClick={(point: object) => {
            const p = point as LocationPoint;
            const globe = globeRef.current as unknown as GlobeMethods | null;
            if (globe) globe.pointOfView({ lat: p.lat, lng: p.lng, altitude }, 600);
          }}
          {...(!isMobile ? {
            htmlElementsData: pointsData,
            htmlLat: "lat",
            htmlLng: "lng",
            htmlAltitude: 0.07,
            htmlElement: (d: object) => {
              const p = d as LocationPoint;
              const el = document.createElement("div");
              el.style.cssText = "font-family:Cairo,sans-serif;text-align:center;pointer-events:none;transform:translate(-50%,-110%);white-space:nowrap;";
              el.innerHTML = `<div style="color:#1a1a1a;font-weight:700;font-size:11px;background:rgba(255,255,255,0.85);padding:2px 6px;border-radius:4px;text-shadow:none">${p.name}</div>`;
              return el;
            },
          } : {})}
        />
      </Suspense>
    </div>
  );
}

function LocationMarkdownList({ locations }: { locations: { name: string; country: string }[] }) {
  const grouped: Record<string, string[]> = {};
  for (const loc of locations) {
    if (!grouped[loc.country]) grouped[loc.country] = [];
    grouped[loc.country].push(loc.name);
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="flex flex-wrap justify-center gap-x-12 gap-y-6 mt-10 sm:mt-14"
      data-testid="reach-locations-list"
    >
      {Object.entries(grouped).map(([country, cities], gi) => (
        <div key={country} className="text-start" data-testid={`reach-country-${gi}`}>
          <p className="text-white/50 text-xs font-mono uppercase tracking-widest mb-2 flex items-center gap-1.5">
            <span>{COUNTRY_FLAGS[country] ?? "🌍"}</span>
            <span>{country}</span>
          </p>
          <ul className="space-y-1">
            {cities.map((city) => (
              <li key={city} className="flex items-center gap-2 text-white/80 text-sm" data-testid={`reach-location-${city}`}>
                <span className="text-[#D4A847] font-bold text-xs">—</span>
                {city}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </motion.div>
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
      <div className="absolute inset-0 opacity-20" style={{
        background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(43,185,214,0.15) 0%, transparent 70%)"
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" data-testid="reach-title">
            {reach.title}
          </h2>
          <div className="w-20 h-1 bg-[#D4A847] rounded-full mx-auto mb-6" />
          <p className="text-white/40 text-lg max-w-xl mx-auto">{reach.subtitle}</p>
        </motion.div>

        <GlobeErrorBoundary fallback={<StaticFallback count={reach.fallbackCount} label={reach.fallbackLabel} />}>
          <GlobeView
            locationData={reach.locations}
            fallbackCount={reach.fallbackCount}
            fallbackLabel={reach.fallbackLabel}
          />
        </GlobeErrorBoundary>

        <LocationMarkdownList locations={reach.locations} />
      </div>
    </section>
  );
}
