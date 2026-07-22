import { lazy, Suspense, useState } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import CustomCursor from "@/components/effects/CustomCursor";
import ScrollProgress from "@/components/effects/ScrollProgress";
import LoadingScreen from "@/components/effects/LoadingScreen";
import ExperienceProvider from "@/components/three/ExperienceProvider";
import { useLenis } from "@/hooks/useLenis";
import Home from "@/pages/Home";
import NotFound from "@/pages/NotFound";

const SceneCanvas = lazy(() => import("@/components/three/SceneCanvas"));

function App() {
  const [loading, setLoading] = useState(true);
  useLenis();

  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
        {!loading && (
          <>
            <Suspense fallback={null}>
              <SceneCanvas />
            </Suspense>
            <ExperienceProvider />
            <CustomCursor />
            <ScrollProgress />
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </>
        )}
      </BrowserRouter>
    </MotionConfig>
  );
}

export default App;
