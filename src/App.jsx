import { Routes, Route, useLocation } from "react-router-dom";
import Background from "./components/MainSection/Background.jsx";
import { useEffect, useState } from "react";
import { useLenis } from "lenis/react";
import Home from "./Pages/Home.jsx";
import LoadingScreen from "./components/LoadingScreen.jsx";
import About from "./Pages/About.jsx";
import Contact from "./Pages/Contact.jsx";
import NotFound from "./Pages/NotFound.jsx";
import NavBar from "./components/MainSection/NavBar.jsx";
import Footer from "./components/MainSection/Footer.jsx";
import LeadGeneration from "./Pages/LeadGeneration.jsx";
import Development from "./Pages/Development.jsx";
import CaseStudies from "./Pages/CaseStudies.jsx";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const lenis = useLenis();

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        lenis?.scrollTo(target, { offset: -80 });
      }
      return;
    }

    if (lenis) {
      lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, lenis]);

  return null;
}

const LOADED_KEY = "stallion_loaded";

export default function App() {
  const [loaded, setLoaded] = useState(
    () => sessionStorage.getItem(LOADED_KEY) === "true",
  );

  const handleLoadingComplete = () => {
    sessionStorage.setItem(LOADED_KEY, "true");
    setLoaded(true);
  };

  return (
    <>
      {!loaded && <LoadingScreen onComplete={handleLoadingComplete} />}
      <Background />
      <NavBar />
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home animate={loaded} />} />
        <Route path="/lead-generation" element={<LeadGeneration />} />
        <Route path="/development" element={<Development />} />
        <Route path="/case-studies" element={<CaseStudies />} />
        {/* <Route path="/about-us" element={<About />} /> */}
        <Route path="/contact-us" element={<Contact />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}
