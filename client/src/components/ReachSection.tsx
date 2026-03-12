import { Component, useEffect, useRef, useState, useCallback, lazy, Suspense } from "react";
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
  controls: () => { autoRotate: boolean; autoRotateSpeed: number; enableZoom: boolean };
  pointOfView: (pov: { lat: number; lng: number; altitude: number }, ms: number) => void;
}

const coordinates = [
  { lat: 24.7136, lng: 46.6753 },
  { lat: 21.5433, lng: 39.1728 },
  { lat: 26.4207, lng: 50.0888 },
  { lat: 29.3759, lng: 47.9774 },
  { lat: 52.5200, lng: 13.4050 },
  { lat: 25.2048, lng: 55.2708 },
];

interface ErrorBoundaryProps {
  children: ReactNode;
  fallback: ReactNode;
}

class GlobeErrorBoundary extends Component<ErrorBoundaryProps, { hasError: boolean }> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false };
  }
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function StaticFallback({ count, label }: { count: string; label: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-12" data-testid="globe-fallback">
      <div className="relative w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-white/10 bg-gradient-to-br from-[#0a2a3a] to-[#0d3548] flex items-center justify-center shadow-2xl">
        <div className="absolute inset-4 rounded-full border border-dashed border-white/10" />
        <div className="text-center">
          <p className="text-[#D4A847] text-4xl font-bold mb-2">{count}</p>
          <p className="text-white/50 text-sm">{label}</p>
        </div>
      </div>
    </div>
  );
}

function GlobeView({ locationData, fallbackCount, fallbackLabel }: { locationData: { name: string; country: string }[]; fallbackCount: string; fallbackLabel: string }) {
  const globeRef = useRef<Record<string, never>>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [globeSize, setGlobeSize] = useState({ width: 600, height: 600 });
  const [webglSupported, setWebglSupported] = useState(true);
  const [tappedPoint, setTappedPoint] = useState<LocationPoint | null>(null);

  const pointsData: LocationPoint[] = locationData.map((loc, i) => ({
    ...coordinates[i],
    name: loc.name,
    country: loc.country,
  }));

  const updateSize = useCallback(() => {
    if (containerRef.current) {
      const w = containerRef.current.offsetWidth;
      const isMobile = w < 640;
      const size = isMobile ? Math.min(w - 32, 400) : Math.min(w * 0.7, 650);
      setGlobeSize({ width: size, height: size });
    }
  }, []);

  useEffect(() => {
    try {
      const canvas = document.createElement("canvas");
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) {
        setWebglSupported(false);
        return;
      }
    } catch {
      setWebglSupported(false);
      return;
    }

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [updateSize]);

  useEffect(() => {
    const globe = globeRef.current as unknown as GlobeMethods | null;
    if (globe && webglSupported) {
      const controls = globe.controls();
      controls.autoRotate = true;
      controls.autoRotateSpeed = 0.8;
      controls.enableZoom = false;
      globe.pointOfView({ lat: 26, lng: 44, altitude: 2.2 }, 0);
    }
  }, [webglSupported]);

  const handlePointClick = useCallback((point: object) => {
    const p = point as LocationPoint;
    setTappedPoint(prev => (prev?.name === p.name ? null : p));
  }, []);

  const buildTooltip = useCallback((d: object) => {
    const point = d as LocationPoint;
    return `
      <div style="
        background: rgba(10,42,58,0.95);
        backdrop-filter: blur(8px);
        border: 1px solid rgba(212,168,71,0.4);
        border-radius: 10px;
        padding: 10px 16px;
        font-family: Cairo, sans-serif;
        text-align: center;
        min-width: 100px;
      ">
        <div style="color: #D4A847; font-weight: 700; font-size: 15px; margin-bottom: 2px;">${point.name}</div>
        <div style="color: rgba(255,255,255,0.5); font-size: 12px;">${point.country}</div>
      </div>
    `;
  }, []);

  if (!webglSupported) return <StaticFallback count={fallbackCount} label={fallbackLabel} />;

  return (
    <div ref={containerRef} className="flex flex-col items-center" data-testid="globe-container">
      <Suspense fallback={<StaticFallback count={fallbackCount} label={fallbackLabel} />}>
        <GlobeLazy
          ref={globeRef}
          width={globeSize.width}
          height={globeSize.height}
          backgroundColor="rgba(0,0,0,0)"
          globeImageUrl="//unpkg.com/three-globe/example/img/earth-dark.jpg"
          atmosphereColor="#2BB9D6"
          atmosphereAltitude={0.2}
          pointsData={pointsData}
          pointLat="lat"
          pointLng="lng"
          pointColor={() => "#D4A847"}
          pointAltitude={0.06}
          pointRadius={0.5}
          pointLabel={buildTooltip}
          onPointClick={handlePointClick}
        />
      </Suspense>

      {tappedPoint && (
        <div
          className="mt-4 px-5 py-3 rounded-xl bg-[#0a2a3a]/95 border border-[#D4A847]/40 text-center"
          data-testid="tapped-tooltip"
        >
          <p className="text-[#D4A847] font-bold text-base">{tappedPoint.name}</p>
          <p className="text-white/50 text-xs">{tappedPoint.country}</p>
        </div>
      )}
    </div>
  );
}

function useInView(threshold = 0.1) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true); },
      { threshold, rootMargin: "200px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [threshold]);

  return { ref, inView };
}

export function ReachSection() {
  const { content, isRTL } = useLanguage();
  const { reach } = content;
  const { ref: sectionRef, inView } = useInView();

  return (
    <section
      id="reach"
      ref={sectionRef}
      className="relative py-20 sm:py-28 lg:py-36 bg-[#060e14] overflow-hidden"
      dir={isRTL ? "rtl" : "ltr"}
      data-testid="reach-section"
    >
      <div className="absolute inset-0 opacity-20"
        style={{
          background: "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(43,185,214,0.15) 0%, transparent 70%)"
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
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" data-testid="reach-title">
            {reach.title}
          </h2>
          <div className="w-20 h-1 bg-[#D4A847] rounded-full mx-auto mb-6" />
          <p className="text-white/40 text-lg max-w-xl mx-auto">
            {reach.subtitle}
          </p>
        </motion.div>

        <GlobeErrorBoundary fallback={<StaticFallback count={reach.fallbackCount} label={reach.fallbackLabel} />}>
          {inView ? (
            <GlobeView locationData={reach.locations} fallbackCount={reach.fallbackCount} fallbackLabel={reach.fallbackLabel} />
          ) : (
            <StaticFallback count={reach.fallbackCount} label={reach.fallbackLabel} />
          )}
        </GlobeErrorBoundary>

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
