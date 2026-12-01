
const technologies = [
    "WinBox", "VirtualBox", "Whireshark",
    "Router", "Access Point", "Cisco Packet Tracer",
    "Linux", "Windows", "MacOS", "Android",
    "MikroTik", "Syber"
  ];
  
  function TechStack() {
    return (
      <section className="content-section" id="tools">
        <h2>Tools That I Have Used</h2>
  
        <div className="tech-list">
          {technologies.map((tech) => (
            <span className="tech-item" key={tech}>
              {tech}
            </span>
          ))}
        </div>
      </section>
    );
  }
  
  export default TechStack;
  