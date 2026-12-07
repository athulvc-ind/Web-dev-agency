import "./App.css";
import { Routes, Route, Navigate } from "react-router-dom";
import Header from "./Header";
import Hero from "./hero";
import About from "./about";
import Services from "./services";
import Projects from "./Project";
import Footer from "./footer";
import AboutPage from "./Pages/AboutPage";
import ServicesPage from "./Pages/ServicesPage";
import ContactPage from "./Pages/ContactPage";
import Contact from "./Contact";

function App() {
  return (
    <div className="container">
      <Header />
      <main>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <div id="home"><Hero /></div>
                <div id="about"><About /></div>
                <div id="services"><Services /></div>
                <Projects />
                <Contact />
              </>
            }
          />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;