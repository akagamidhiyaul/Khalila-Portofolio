import profileImage from "../assets/profile.jpeg";

import {
    House,
    LayoutDashboard,
    FolderKanban,
    UserRound,
    Mail,
    BookOpen,
    Search
} from "lucide-react";
  
  const menuItems = [
    { name: "Home", icon: House, link: "#home" },
    { name: "Projects", icon: FolderKanban, link: "#projects" },
    { name: "About", icon: UserRound, link: "#about" },
    { name: "Journey", icon: LayoutDashboard, link: "#journey" },
    { name: "Contact", icon: Mail, link: "#contact" },
    { name: "Journal", icon: BookOpen, link: "#journal" },
  ];
  
  function Sidebar() {
    return (
      <aside className="sidebar">
        <div className="sidebar-profile">
          <img
            src={profileImage}
            alt="Khalila"
            className="profile-avatar"
          />
  
          <h2>Khalila <span>✦</span></h2>
          <p>@Khalila</p>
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
                className={`menu-item ${index === 0 ? "active" : ""}`}
              >
                <Icon size={18} />
                <span>{item.name}</span>
              </a>
            );
          })}
        </nav>
  
        <div className="sidebar-apps">
          <p>Socials</p>
  
          <a href="https://instagram.com/klilahxnyh
      " target="_blank">
            Instagram
          </a>
  
          <a href="https://github.com/" target="_blank">
            Github
          </a>
  
          <a href="https://tiktok.com/" target="_blank">
            TikTok
          </a>
        </div>
  
        <div className="sidebar-footer">
          <span className="online-dot"></span>
          Available for opportunities
        </div>
      </aside>
    );
  }
  export default Sidebar;

  