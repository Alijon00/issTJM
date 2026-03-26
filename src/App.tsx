import { Routes, Route, BrowserRouter } from "react-router-dom";
import { useEffect } from "react";
import { Home, About, Gallery, Planetarium } from "./pages";
import { Navbar } from "./widgets/navbar/nav";
import { Footer } from "./widgets/footer/footer";
import "./i18n";

const ExternalRedirect = () => {
  useEffect(() => {
    window.location.href = "https://alijon00.github.io/TJM/";
  }, []);
  return <div style={{background: '#000', height: '100vh', color: '#00f2ff', padding: '20px'}}>ПЕРЕХОД В ЦЕНТР ПОДГОТОВКИ...</div>;
};

function App() {
  // Автоматически определяем базу: для GitHub это /issXtjm, для локалки — пусто
const isProd = import.meta.env.PROD;
  const baseName = isProd ? "/issTJM" : ""; 

  return (
    // 2. Передаем ПЕРЕМЕННУЮ baseName (без лишних слэшей)
    <BrowserRouter basename={baseName}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/planetarium" element={<Planetarium />} />
        <Route path="/recruit" element={<ExternalRedirect />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;