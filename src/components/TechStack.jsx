
import {
  SiVirtualbox,
  SiWireshark,
  SiCisco,
  SiLinux,
  SiApple,
  SiAndroid,
  SiMikrotik
} from "react-icons/si";

import {
  Monitor,
  Router,
  Wifi,
  ShieldCheck
} from "lucide-react";

const technologies = [
  [
    { name: " WinBox", icon: Monitor },
    { name: " VirtualBox", icon: SiVirtualbox },
    { name: " Wireshark", icon: SiWireshark },
    { name: " Router", icon: Router }
  ],
  [
    { name: " Access Point", icon: Wifi },
    { name: " Cisco Packet Tracer", icon: SiCisco },
    { name: " Linux", icon: SiLinux },
    { name: " Windows", icon: Monitor }
  ],
  [
    { name: " MacOS", icon: SiApple },
    { name: " Android", icon: SiAndroid },
    { name: " MikroTik", icon: SiMikrotik },
    { name: " Cybersecurity", icon: ShieldCheck }
  ]
];

function TechStack() {
  return (
    <section className="content-section" id="tools">
      <h2>Tools That I Have Used</h2>

      <div className="tech-marquee">
        {technologies.map((row, index) => (
          <div
            className={`tech-track ${
              index % 2 === 0 ? "move-left" : "move-right"
            }`}
            key={index}
          >
            {[0, 1].map((group) => (
              <div
                className="tech-group"
                key={group}
                aria-hidden={group === 1}
              >
                {row.map((tech) => {
                  const Icon = tech.icon;

                  return (
                    <div className="tech-item" key={tech.name}>
                      <Icon size={22} />
                      <span>{tech.name}</span>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}

export default TechStack;
