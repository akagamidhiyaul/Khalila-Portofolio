
import { ArrowDown, ArrowUpRight } from "lucide-react";

function Hero() {
  return (
    <section className="hero" id="home">

      <div className="hero-top">
        <span>PERSONAL PORTFOLIO — 2026</span>
        <span>BASED IN INDONESIA</span>
      </div>

      <div className="hero-content">

        <div className="hero-label">
          <span className="hero-dot"></span>
          WELCOME TO MY PERSONAL SPACE
        </div>

        <h1>
          I'm <span>Khalila.</span>
        </h1>

        <div className="hero-description">
          <p>
            Documenting life, creating progress,
            and becoming a better version of myself.
          </p>

          <a href="#about" className="hero-button">
            DISCOVER MORE
            <ArrowUpRight size={17} />
          </a>
        </div>

      </div>

      <div className="hero-bottom">
        <span>CREATIVE MINDSET. CONTINUOUS GROWTH.</span>

        <a href="#about">
          SCROLL TO EXPLORE
          <ArrowDown size={14} />
        </a>
      </div>

    </section>
  );
}

export default Hero;
