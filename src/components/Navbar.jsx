
import { ArrowUpRight, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="navbar">
      <a href="#home" className="logo">
        KHALILA<span>.</span>
      </a>

      <div className="nav-links">
        <a href="#home">Home</a>
        <a href="#about">About</a>
        <a href="#works">Works</a>
        <a href="#journey">Journey</a>
      </div>

      <a href="#contact" className="nav-contact">
        Let's Talk
        <ArrowUpRight size={16} />
      </a>

      <button className="mobile-menu" aria-label="Open menu">
        <Menu size={23} />
      </button>
    </nav>
  );
}

export default Navbar;
