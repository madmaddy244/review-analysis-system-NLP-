import { useState } from "react";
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

function ParticleBackground() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {Array.from({ length: 12 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full bg-primary/30"
          style={{
            left: `${10 + (i * 7.5) % 80}%`,
            top: `${5 + (i * 11.3) % 80}%`,
          }}
          animate={{
            y: [0, -30, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: 4 + (i % 4),
            delay: i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
      {/* Gradient orbs */}
      <div className="absolute top-0 left-1/4 w-96 h-96 rounded-full bg-primary/5 blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-80 h-80 rounded-full bg-accent/5 blur-3xl" />
    </div>
  );
}

function App() {
  const [activePage, setActivePage] = useState("home");
  const PageComponent = PAGES[activePage] ?? HomePage;

  return (
    <QueryClientProvider client={queryClient}>
      <div className="flex h-screen w-full overflow-hidden gradient-bg relative">
        <ParticleBackground />
        <Sidebar activePage={activePage} onNavigate={setActivePage} />
        <main className="flex-1 overflow-y-auto relative z-10">
          <div className="max-w-6xl mx-auto p-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePage}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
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

export default App;
