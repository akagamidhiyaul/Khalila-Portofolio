
import { GraduationCap, BriefcaseBusiness, Network, UserRound } from "lucide-react";

const journeys = [
  {
    year: "2024 – 2027",
    title: "Vocational High School",
    subtitle: "SMKN 1 Puncak Cisarua",
    description:
      "Studied Computer Networking and Telecommunications (TJKT), learning network infrastructure, router and switch configuration, server administration, Linux, and network security fundamentals.",
    icon: GraduationCap
  },
  {
    year: "2026",
    title: "Network Engineering Experience",
    subtitle: "Internship & Practical Training",
    description:
      "Gained practical experience in computer networking, hardware troubleshooting, network installation, and technical support.",
    icon: BriefcaseBusiness
  },
  {
    year: "2026 – Present",
    title: "Network & IT Explorer",
    subtitle: "Learning by Building",
    description:
      "Continuously developing technical skills through network configuration, server administration, Linux environments, and hands-on IT projects.",
    icon: Network
  }
  // {
  //   year: "2026 – Present",
  //   title: "Personal Brand",
  //   subtitle: "DIHAW",
  //   description:
  //     "Documenting my life journey, experiences, and personal growth through creative content on social media.",
  //   icon: UserRound
  // }
];

function Journey() {
  return (
    <section className="content-section journey-section" id="journey">
      <div className="section-heading">
        <div>
          <p className="section-subtitle">MY BACKGROUND</p>
          <h2>My Journey</h2>
        </div>
      </div>

      <div className="journey-list">
        {journeys.map((item, index) => {
          const Icon = item.icon;

          return (
            <div className="journey-item" key={item.title}>
              <div className="journey-timeline">
                <div className="journey-icon">
                  <Icon size={19} />
                </div>

                {index !== journeys.length - 1 && (
                  <div className="journey-line" />
                )}
              </div>

              <div className="journey-content">
                <span className="journey-year">{item.year}</span>
                <h3>{item.title}</h3>
                <h4>{item.subtitle}</h4>
                <p>{item.description}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default Journey;
