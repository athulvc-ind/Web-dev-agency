import "./App.css";
import Header from "./Header";
import Hero from "./hero";
import About from "./about";
import Services from "./services";
import Projects from "./Project";
import Footer from "./footer";


function App() {
  return (
    <div className="container">
      <Header />
      <main>
        <div id="home"><Hero /></div>
        <div id="about"><About /></div>
        <div id="services"><Services /></div>
        <Projects />
      </main>
      <div id="contact"><Footer /></div>
    </div>
  );
}

export default App;