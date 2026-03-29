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
  [24.4539, 54.3773],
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

    // Boost scene lights to lighten the dark texture without changing it
    const scene = (globe as unknown as { scene?: () => { traverse: (fn: (obj: Record<string, unknown>) => void) => void } }).scene?.();
    if (scene) {
      scene.traverse((obj) => {
        if (obj.isAmbientLight) (obj as { intensity: number }).intensity = isMobile ? 1.2 : 0.8;
        if (obj.isDirectionalLight) (obj as { intensity: number }).intensity = isMobile ? 0.95 : 0.6;
      });
    }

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
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-night.jpg"
          atmosphereColor="#2BB9D6"
          atmosphereAltitude={0.18}
          onGlobeReady={() => setReady(true)}
          pointsData={pointsData}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => "#FFD700"}
          pointAltitude={0.05}
          pointRadius={0.55}
          pointLabel={(d: object) => {
            const p = d as LocationPoint;
            return `<div style="background:rgba(10,42,58,0.95);backdrop-filter:blur(8px);border:1px solid rgba(212,168,71,0.4);border-radius:10px;padding:8px 14px;font-family:Cairo,sans-serif;text-align:center;min-width:90px;box-shadow:0 4px 16px rgba(0,0,0,0.3)"><div style="color:#D4A847;font-weight:700;font-size:14px;margin-bottom:2px">${p.name}</div><div style="color:rgba(255,255,255,0.5);font-size:11px">${p.country}</div></div>`;
          }}
          onPointClick={(point: object) => {
            const p = point as LocationPoint;
            const globe = globeRef.current as unknown as GlobeMethods | null;
            if (globe) globe.pointOfView({ lat: p.lat, lng: p.lng, altitude }, 600);
          }}
        />
      </Suspense>
    </div>
  );
}

const badgeContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.07, delayChildren: 0.3 },
  },
};

const badgeItem = {
  hidden: { opacity: 0, scale: 0.8, y: 10 },
  show: { opacity: 1, scale: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 22 } },
};

function LocationBadges({ locations }: { locations: { name: string; country: string }[] }) {
  const grouped: Record<string, string[]> = {};
  for (const loc of locations) {
    if (!grouped[loc.country]) grouped[loc.country] = [];
    grouped[loc.country].push(loc.name);
  }

  const allBadges: { country: string; city: string; ci: number; gi: number }[] = [];
  Object.entries(grouped).forEach(([country, cities], gi) =>
    cities.forEach((city, ci) => allBadges.push({ country, city, ci, gi }))
  );

  return (
    <div className="mt-10 sm:mt-14 border-t border-white/5 pt-10" data-testid="reach-locations-list">
      <motion.div
        variants={badgeContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="flex flex-wrap justify-center gap-2.5"
      >
        {allBadges.map(({ country, city, ci, gi }) => (
          <motion.div
            key={`${country}-${city}`}
            variants={badgeItem}
            whileHover={{ scale: 1.06, y: -2 }}
            whileTap={{ scale: 0.97 }}
            data-testid={`reach-location-${gi}-${ci}`}
            style={{ originX: 0.5, originY: 1 }}
            className="relative flex items-center gap-2 px-3 py-2 bg-white/[0.04] border border-white/10 rounded-md cursor-default overflow-hidden"
          >
            {/* Gold shimmer on hover */}
            <motion.div
              className="absolute inset-0 rounded-md opacity-0"
              style={{ background: "linear-gradient(135deg,rgba(212,168,71,0.12),rgba(212,168,71,0.04))", border: "1px solid rgba(212,168,71,0.35)" }}
              whileHover={{ opacity: 1 }}
              transition={{ duration: 0.2 }}
            />

            {ci === 0 ? (
              <motion.span
                className="text-sm leading-none relative z-10"
                animate={{ scale: [1, 1.15, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, repeatDelay: gi * 1.1, ease: "easeInOut" }}
              >
                {COUNTRY_FLAGS[country] ?? "🌍"}
              </motion.span>
            ) : (
              <span className="w-1.5 h-1.5 rounded-sm bg-[#D4A847]/30 relative z-10" />
            )}

            <span className="text-white/65 text-sm relative z-10 leading-none">{city}</span>
          </motion.div>
        ))}
      </motion.div>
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

        <LocationBadges locations={reach.locations} />
      </div>
    </section>
  );
}
