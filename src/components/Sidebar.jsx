
import profileImage from "../assets/profile.jpeg";
import { useState, useEffect } from "react";
import {
  House,
  LayoutDashboard,
  FolderKanban,
  UserRound,
  Mail,
  BookOpen,
  Search,
  Menu,
  X
} from "lucide-react";

const menuItems = [
  { name: "Home", icon: House, link: "#home" },
  { name: "Projects", icon: FolderKanban, link: "#projects" },
  { name: "About", icon: UserRound, link: "#about" },
  { name: "Journey", icon: LayoutDashboard, link: "#journey" },
  { name: "Contact", icon: Mail, link: "#contact" },
  // { name: "Journal", icon: BookOpen, link: "#journal" }
];

function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
  
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-30% 0px -60% 0px"
      }
    );
  
    sections.forEach((section) => observer.observe(section));
  
    return () => observer.disconnect();
  }, []);
  return (
    <>
      {/* MOBILE HEADER */}
      <header className="mobile-header">
      <img
            src={profileImage}
            alt="Profile"
            className="profile-avatar"
          />
        <a href="#home" className="mobile-brand">
          KHALILA<span>✦</span>
        </a>

        <button
          className="hamburger-button"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle navigation"
          aria-expanded={isOpen}
        >
          {isOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </header>

      {/* MOBILE OVERLAY */}
      {isOpen && (
        <button
          className="mobile-overlay"
          onClick={() => setIsOpen(false)}
          aria-label="Close navigation"
        />
      )}

      {/* SIDEBAR */}
      <aside className={`sidebar ${isOpen ? "mobile-open" : ""}`}>

        <div className="sidebar-profile">
          <img
            src={profileImage}
            alt="Profile"
            className="profile-avatar"
          />

          <h2>Khalila <span>✦</span></h2>
          <p>@klilahxnyh</p>
        </div>

        <div className="sidebar-search">
          <Search size={17} />
          <input type="text" placeholder="Search" />
        </div>

        <nav className="sidebar-menu">
          {menuItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                href={item.link}
                key={item.name}
                className={`menu-item ${
                  activeSection === item.link.replace("#", "") ? "active" : ""
                }`}
                onClick={() => setIsOpen(false)}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>

        <div className="sidebar-apps">
          <p>Socials</p>

          <a
            href="https://instagram.com/klilahxnyh"
            target="_blank"
            rel="noreferrer"
          >
            Instagram
          </a>

          <a
            href="https://github.com/"
            target="_blank"
            rel="noreferrer"
          >
            Github
          </a>

          <a
            href="https://tiktok.com/"
            target="_blank"
            rel="noreferrer"
          >
            TikTok
          </a>
        </div>

        <div className="sidebar-footer">
          <span className="online-dot"></span>
          Available for opportunities
        </div>

      </aside>
    </>
  );
}

export default Sidebar;