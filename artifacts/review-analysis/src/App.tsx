import { useState, useEffect } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { motion, AnimatePresence } from "framer-motion";
import Sidebar from "@/components/Sidebar";
import HomePage from "@/pages/HomePage";
import PreprocessingPage from "@/pages/PreprocessingPage";
import BatchPage from "@/pages/BatchPage";
import TrainPage from "@/pages/TrainPage";
import InsightsPage from "@/pages/InsightsPage";
import AboutPage from "@/pages/AboutPage";

const queryClient = new QueryClient();

const PAGES: Record<string, React.FC> = {
  home: HomePage,
  preprocessing: PreprocessingPage,
  batch: BatchPage,
  train: TrainPage,
  insights: InsightsPage,
  about: AboutPage,
};

interface Particle { id: number; x: number; y: number; size: number; dur: number; delay: number; color: string; }

function generateParticles(count: number): Particle[] {
  const colors = [
    "hsla(265,85%,72%,0.5)",
    "hsla(195,100%,60%,0.4)",
    "hsla(142,71%,50%,0.35)",
    "hsla(265,85%,72%,0.3)",
  ];
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 1 + Math.random() * 2.5,
    dur: 4 + Math.random() * 6,
    delay: Math.random() * 4,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));
}

const PARTICLES = generateParticles(22);

function ParticleField() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {PARTICLES.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
          }}
          animate={{
            y: [0, -28, 0],
            opacity: [0.2, 0.9, 0.2],
            scale: [1, 1.6, 1],
          }}
          transition={{
            duration: p.dur,
            delay: p.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
}

function OrbBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 600,
          height: 600,
          left: "5%",
          top: "10%",
          background: "radial-gradient(circle, hsla(265,85%,72%,0.07) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.15, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 500,
          height: 500,
          right: "5%",
          bottom: "10%",
          background: "radial-gradient(circle, hsla(195,100%,60%,0.06) 0%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{ scale: [1, 1.2, 1], opacity: [0.5, 0.9, 0.5] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: 350,
          height: 350,
          left: "40%",
          top: "60%",
          background: "radial-gradient(circle, hsla(142,71%,50%,0.05) 0%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 4 }}
      />
    </div>
  );
}

function GridLines() {
  return (
    <div
      className="fixed inset-0 pointer-events-none z-0"
      style={{
        backgroundImage: `
          linear-gradient(hsla(265,85%,72%,0.03) 1px, transparent 1px),
          linear-gradient(90deg, hsla(265,85%,72%,0.03) 1px, transparent 1px)
        `,
        backgroundSize: "48px 48px",
      }}
    />
  );
}

export default function App() {
  const [activePage, setActivePage] = useState("home");
  const PageComponent = PAGES[activePage] ?? HomePage;

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen w-full overflow-hidden cosmic-bg relative">
        <OrbBackground />
        <GridLines />
        <ParticleField />
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
        <main className="flex-1 overflow-y-auto relative z-10">
          <div className="max-w-6xl mx-auto p-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 20, scale: 0.99 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -12, scale: 0.99 }}
                transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
              >
                <PageComponent />
              </motion.div>
            </AnimatePresence>
          </div>
        </main>
      </div>
    </QueryClientProvider>
  );
}
