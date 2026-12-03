import profileImage from "../assets/images.png";
import { useState } from "react";
import {
  UserRound,
  Network,
  Server,
  ShieldCheck,
  Bookmark,
  FileText,
  // BriefcaseBusiness,
  GraduationCap
} from "lucide-react";

const interests = [
  {
    icon: Network,
    title: "Computer Networking",
    description:
      "Exploring network infrastructure, IP configuration, routing, and switching."
  },
  {
    icon: Server,
    title: "Server Administration",
    description:
      "Learning Linux systems, server management, and network services."
  },
  {
    icon: ShieldCheck,
    title: "Network Security",
    description:
      "Understanding network security, troubleshooting, and system protection."
  }
];

const tabs = [
  { id: "intro", label: "Intro", icon: Bookmark },
  { id: "resume", label: "Resume", icon: FileText },
  // { id: "career", label: "Career", icon: BriefcaseBusiness },
  { id: "education", label: "Education", icon: GraduationCap }
];

function About() {
  const [activeTab, setActiveTab] = useState("intro");

  return (
    <section className="content-section about-section" id="about">

      <div className="section-heading">
        <div>
          <p className="section-subtitle">GET TO KNOW ME</p>
          <h2>About Me</h2>
        </div>
        <UserRound size={23} />
      </div>

      <div className="about-tabs">
        {tabs.map((tab) => {
          const Icon = tab.icon;

          return (
            <button
              key={tab.id}
              className={`about-tab ${
                activeTab === tab.id ? "active" : ""
              }`}
              onClick={() => setActiveTab(tab.id)}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="about-tab-content">

        {activeTab === "intro" && (
          <div className="tab-panel">
            <div className="about-text">
              <h3>
                Exploring Technology,
                <span> Connecting the World.</span>
              </h3>

              <p>
                Hello! I'm KHALILA, someone who is passionate about
                technology, computer networking, and exploring
                new digital possibilities.
              </p>

              <p>
                I have a background in Computer Networking and
                Telecommunications (TJKT), where I learned about
                network infrastructure, router configuration,
                server administration, and Linux systems.
              </p>

              <p>
                I enjoy learning through hands-on experience,
                solving technical problems, and continuously
                developing my skills in the world of IT.
              </p>
            </div>

            <div className="about-interests">
              {interests.map((item) => {
                const Icon = item.icon;

                return (
                  <div className="interest-item" key={item.title}>
                    <div className="interest-icon">
                      <Icon size={20} />
                    </div>

                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.description}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

{activeTab === "resume" && (
  <div className="tab-panel">
    <div className="resume-header">
      <div>
        <h3>My Resume</h3>
        <p>
          Get to know my technical skills,
          experience, and educational background.
        </p>
      </div>

      <a
        href="/cv-khalila.pdf"
        download="CV-Khalila.pdf"
        className="download-cv-btn"
      >
        <FileText size={17} />
        Download CV
      </a>
    </div>
{/* 
    <div className="resume-list">
      <div className="resume-item">
        <h4>Networking</h4>
        <p>
          IP Configuration, Routing, Switching,
          and Network Infrastructure.
        </p>
      </div>

      <div className="resume-item">
        <h4>Server Administration</h4>
        <p>
          Linux Systems, Server Management,
          and Network Services.
        </p>
      </div>

      <div className="resume-item">
        <h4>Network Security</h4>
        <p>
          Network Troubleshooting and System Protection.
        </p>
      </div>
    </div> */}

<div className="cv-preview">
  <img
    src="/cv-khalila.png"
    alt="CV Khalila"
    className="cv-image"
  />
</div>
  </div>
)}

        {/* {activeTab === "career" && (
          <div className="tab-panel">
            <h3>Career & Experience</h3>
            <p>
              My professional journey and practical experience
              in technology and the workplace.
            </p>

            <div className="resume-list">
              <div className="resume-item">
                <h4>Professional Experience</h4>
                <p>
                  Add your internship, work experience,
                  responsibilities, and achievements here.
                </p>
              </div>
            </div>
          </div>
        )} */}

        {activeTab === "education" && (
          <div className="tab-panel">
            <h3>Education</h3>
            <div className="education-card">
  <img
    src={profileImage}
    alt="Puncak"
    className="profile-avatar-puncak"
  />

  <div className="resume-item">
    <h4>SMKN 1 PUNCAK CISARUA</h4>
    <p>
    Studied Computer Networking and Telecommunications (TJKT),
    learning network infrastructure, router and switch configuration, server administration, Linux, and network security fundamentals. Add more details about your coursework, projects,
    </p>
  </div>
</div>
          </div>
        )}

      </div>
    </section>
  );
}

export default About;
