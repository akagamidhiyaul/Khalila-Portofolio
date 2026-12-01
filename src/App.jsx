import Sidebar from "./components/Sidebar";
import Profile from "./components/Profile";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import About from "./components/About";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import "./styles/global.css";

function App() {
  return (
    <div className="portfolio-layout">
      <Sidebar />

      <main className="main-content">
        <Profile />
        <TechStack />
        <Projects />
        <About />
        <Journey />
        <Contact />
      </main>
    </div>
  );
}

export default App;