
import { ArrowUpRight, FolderCode } from "lucide-react";

const projects = [
    {
      number: "01",
      title: "Network Infrastructure Design",
      category: "Network Engineering",
      description:
        "A computer network infrastructure design project featuring router configuration, switches, IP addressing, and network topology.",
      technologies: ["Cisco Packet Tracer", "TCP/IP", "Routing", "Switching"],
      link: "#"
    },
    {
      number: "02",
      title: "MikroTik Hotspot Management",
      category: "Network Administration",
      description:
        "A Wi-Fi hotspot management system with user authentication, bandwidth management, and voucher-based internet access.",
      technologies: ["MikroTik", "Winbox", "Hotspot", "Networking"],
      link: "#"
    },
    {
      number: "03",
      title: "Network Monitoring System",
      category: "Network Monitoring",
      description:
        "A network monitoring system for tracking connected devices, monitoring bandwidth usage, and checking network availability.",
      technologies: ["Zabbix", "Linux", "SNMP", "MySQL"],
      link: "#"
    },
    {
      number: "04",
      title: "Linux Server Configuration",
      category: "Server Administration",
      description:
        "A Linux-based server configuration project featuring web hosting, file sharing, DNS, and DHCP services.",
      technologies: ["Ubuntu Server", "Linux", "Apache", "SSH"],
      link: "#"
    },
    {
      number: "05",
      title: "Network Security Analysis",
      category: "Network Security",
      description:
        "A network analysis project focused on monitoring network traffic, identifying connected devices, and analyzing communication protocols.",
      technologies: ["Wireshark", "Nmap", "TCP/IP", "Kali Linux"],
      link: "#"
    },
    {
      number: "06",
      title: "Fiber Optic Network Installation",
      category: "Telecommunication",
      description:
        "A fiber optic networking project covering cable installation, connector preparation, signal testing, and network distribution.",
      technologies: ["Fiber Optic", "OTDR", "Fusion Splicer", "Optical Power Meter"],
      link: "#"
    },
    {
      number: "07",
      title: "IP CCTV Surveillance System",
      category: "Network Infrastructure",
      description:
        "A network-based CCTV surveillance system featuring IP camera installation, local network configuration, and video monitoring.",
      technologies: ["IP Camera", "PoE Switch", "LAN", "NVR"],
      link: "#"
    },
    {
      number: "08",
      title: "Network File Sharing Server",
      category: "Server Administration",
      description:
        "A centralized file sharing server that allows multiple computers to access and manage files through a local network.",
      technologies: ["Ubuntu Server", "Samba", "Linux", "LAN"],
      link: "#"
    }
];

function Projects() {
  return (
    <section className="content-section projects-section" id="projects">

      <div className="section-heading">
        <div>
          <p className="section-subtitle">MY CREATIVE WORK</p>
          <h2>Selected Projects</h2>
        </div>

        <FolderCode size={23} />
      </div>

      <div className="projects-list">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>

            <div className="project-number">
              {project.number}
            </div>

            <div className="project-information">
              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="project-technologies">
                {project.technologies.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>
            </div>

            <a
              href={project.link}
              className="project-link"
              aria-label={`View ${project.title}`}
            >
              <ArrowUpRight size={20} />
            </a>

          </article>
        ))}
      </div>

    </section>
  );
}

export default Projects;
