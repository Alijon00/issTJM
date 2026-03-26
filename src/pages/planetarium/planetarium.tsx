import { useState, Suspense, useMemo } from "react";
import { Canvas } from "@react-three/fiber";
import { Stars, OrbitControls, useTexture, Float } from "@react-three/drei";
import { motion, AnimatePresence } from "framer-motion";
import { useTranslation } from "react-i18next";
import * as THREE from "three";
import "./planetarium.css";

import mercuryImg from "../../shared/assets/mercury.jpg";
import venusImg from "../../shared/assets/venus_suface.jpg";
import earthImg from "../../shared/assets/earth.jpg";
import marsImg from "../../shared/assets/mars.jpg";
import jupiterImg from "../../shared/assets/jupiter.jpg";
import saturnImg from "../../shared/assets/saturn.jpg";
import uranusImg from "../../shared/assets/uranus.jpg";
import neptuneImg from "../../shared/assets/neptune.jpg";
import saturnRingImg from "../../shared/assets/saturn_ring.png";

interface PlanetData {
  id: string;
  url: string;
  distance: string;
}

const PLANETS: PlanetData[] = [
  { id: "mercury", url: mercuryImg, distance: "57.9M KM" },
  { id: "venus", url: venusImg, distance: "108.2M KM" },
  { id: "earth", url: earthImg, distance: "149.6M KM" },
  { id: "mars", url: marsImg, distance: "227.9M KM" },
  { id: "jupiter", url: jupiterImg, distance: "778.5M KM" },
  { id: "saturn", url: saturnImg, distance: "1.4B KM" },
  { id: "uranus", url: uranusImg, distance: "2.8B KM" },
  { id: "neptune", url: neptuneImg, distance: "4.5B KM" },
];

function PlanetModel({ planet }: { planet: PlanetData }) {
  const texture = useTexture(planet.url) as THREE.Texture;
  const ringTexture = useTexture(saturnRingImg) as THREE.Texture;

  useMemo(() => {
    [texture, ringTexture].forEach((tex) => {
      if (tex) {
        tex.minFilter = THREE.LinearFilter;
        tex.magFilter = THREE.LinearFilter;
        tex.anisotropy = 16;
      }
    });
  }, [texture, ringTexture]);

  return (
    <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
      <group>
        <mesh scale={[1.21, 1.21, 1.21]}>
          <sphereGeometry args={[1, 64, 64]} />
          <meshBasicMaterial
            color={
              planet.id === "mars"
                ? "#ff4400"
                : planet.id === "earth"
                  ? "#4488ff"
                  : "#ffffff"
            }
            transparent
            opacity={0.12}
            side={THREE.BackSide}
          />
        </mesh>

        <mesh rotation={[0, -Math.PI / 2, 0]}>
          <sphereGeometry args={[1.2, 128, 128]} />
          <meshStandardMaterial
            map={texture}
            metalness={0.05}
            roughness={0.8}
          />
        </mesh>

        {planet.id === "saturn" && (
          <mesh rotation={[Math.PI / 2.2, 0, 0]}>
            <ringGeometry args={[1.4, 2.4, 128]} />
            <meshStandardMaterial
              map={ringTexture}
              transparent={true}
              side={THREE.DoubleSide}
              opacity={0.8}
            />
          </mesh>
        )}
      </group>
    </Float>
  );
}

// ... (импорты и константы остаются такими же)

export function Planetarium() {
  const { t } = useTranslation();
  const [idx, setIdx] = useState<number>(0);

  const next = () => setIdx((i) => (i + 1) % PLANETS.length);
  const prev = () => setIdx((i) => (i - 1 + PLANETS.length) % PLANETS.length);

  const currentPlanet = PLANETS[idx];

  return (
    <div className="planet-root">
      <header className="planet-header">
        <div className="header-line"></div>
        <div className="header-info">
          <span>{t("planetarium.title")}</span>
          <span className="accent-text">{t("planetarium.subtitle")}</span>
        </div>
      </header>

      <div className="canvas-wrapper">
        <Canvas camera={{ position: [0, 0, 5], fov: 40 }}>
          <Stars radius={100} depth={50} count={2000} factor={4} fade />
          <ambientLight intensity={1.5} />
          <Suspense fallback={null}>                      
            <PlanetModel key={currentPlanet.id} planet={currentPlanet} />
          </Suspense>
          <OrbitControls
            enableZoom={false}
            enablePan={false}
            autoRotate
            autoRotateSpeed={0.4}
          />
        </Canvas>
      </div>

      <button className="nav-arrow left" onClick={prev}>
        ‹
      </button>
      <button className="nav-arrow right" onClick={next}>
        ›
      </button>

      <div className="planet-ui-container">
        <AnimatePresence mode="wait">
          <motion.div
            key={idx}
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 50 }}
            className="planet-content"
          >
            {/* Название */}
            <h1 className="planet-big-title">
              {t(`${currentPlanet.id}.name`)}
            </h1>

            {/* Желтый прочерк во всю ширину */}
            <div className="title-underline"></div>

            {/* Описание */}
            <p className="planet-desc-text">{t(`${currentPlanet.id}.desc`)}</p>

            {/* Стеклянная панель */}
            <div className="info-panel">
              <div className="technical-grid">
                <div className="spec-item">
                  <span className="spec-label">MASS</span>
                  <span className="spec-value">
                    {t(`${currentPlanet.id}.mass`)}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">GRAVITY</span>
                  <span className="spec-value">
                    {t(`${currentPlanet.id}.gravity`)}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">TEMPERATURE</span>
                  <span className="spec-value">
                    {t(`${currentPlanet.id}.temp`)}
                  </span>
                </div>
                <div className="spec-item">
                  <span className="spec-label">DISTANCE</span>
                  <span className="spec-value">{currentPlanet.distance}</span>
                </div>
              </div>

              {/* Факт */}
              <div className="fact-box">
                <span className="fact-decorator">//</span>
                <p className="fact-text">{t(`${currentPlanet.id}.fact`)}</p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <footer className="planet-footer">
        <div className="counter-big">0{idx + 1}</div>
        <div className="progress-track">
          <motion.div
            className="progress-bar"
            animate={{ width: `${((idx + 1) / PLANETS.length) * 100}%` }}
          />
        </div>
        <div className="total-count">/ 0{PLANETS.length}</div>
      </footer>
    </div>
  );
}                                                                                                                                                                                                                                             
                                                                                                 