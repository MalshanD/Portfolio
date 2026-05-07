import { lazy, Suspense } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import { Navbar } from "@/components/Navbar";
import { CustomCursor } from "@/components/CustomCursor";
import { ConstellationCanvas } from "@/components/ConstellationCanvas";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Footer } from "@/components/Footer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { pageTransition } from "@/animations/variants";

// Lazy-load pages so initial bundle stays lean. Each page splits into its own
// chunk; first paint only ships Home.
const Home = lazy(() => import("@/pages/Home"));
const Intro = lazy(() => import("@/pages/Intro"));
const Journal = lazy(() => import("@/pages/Journal"));
const Career = lazy(() => import("@/pages/Career"));
const CV = lazy(() => import("@/pages/CV"));
const Work = lazy(() => import("@/pages/Work"));
const Certs = lazy(() => import("@/pages/Certs"));
const Contact = lazy(() => import("@/pages/Contact"));

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={pageTransition.initial}
      animate={pageTransition.animate}
      exit={pageTransition.exit}
    >
      {children}
    </motion.div>
  );
}

function AnimatedRoutes() {
  const location = useLocation();
  return (
    <AnimatePresence mode="wait">
      <Suspense fallback={<RouteFallback />}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/intro" element={<PageWrapper><Intro /></PageWrapper>} />
          <Route path="/journal" element={<PageWrapper><Journal /></PageWrapper>} />
          <Route path="/career" element={<PageWrapper><Career /></PageWrapper>} />
          <Route path="/cv" element={<PageWrapper><CV /></PageWrapper>} />
          <Route path="/work" element={<PageWrapper><Work /></PageWrapper>} />
          <Route path="/certs" element={<PageWrapper><Certs /></PageWrapper>} />
          <Route path="/contact" element={<PageWrapper><Contact /></PageWrapper>} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </AnimatePresence>
  );
}

// Minimal loading state — just a soft pulse so a flash of empty layout doesn't
// look broken.
function RouteFallback() {
  return (
    <div
      style={{
        minHeight: "60vh",
        display: "grid",
        placeItems: "center",
        opacity: 0.4,
      }}
      aria-hidden="true"
    >
      <span
        className="mono"
        style={{
          fontSize: 11,
          letterSpacing: ".18em",
          textTransform: "uppercase",
          color: "var(--muted)",
        }}
      >
        Loading…
      </span>
    </div>
  );
}

function NotFound() {
  return (
    <main className="container-px section-y">
      <h1 className="title-xl">404</h1>
      <p className="body-l" style={{ marginTop: 24 }}>
        That chapter doesn't exist. Try the navigation.
      </p>
    </main>
  );
}

export default function App() {
  return (
    <>
      <ConstellationCanvas />
      <CustomCursor />
      <ScrollProgress />
      <Navbar />
      <AnimatedRoutes />
      <Footer />
      <ScrollToTop />
    </>
  );
}
