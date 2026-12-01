
import {
    Mail,
    Camera,
    GitBranch,
    MessageCircle,
    Music2,
    ArrowUpRight
  } from "lucide-react";
  
  const contacts = [
    {
      title: "Email",
      description: "Send me an email",
      icon: Mail,
      link: "mailto:khaniyahzarok@gmail.com?subject=Hello%20KHALILA&body=Hi%20Khalila,"
    },
    {
      title: "Instagram",
      description: "Follow my journey",
      icon: Camera,
      link: "https://instagram.com/klilahxnyh"
    },
    {
      title: "Tiktok",
      description: "Follow my journey",
      icon: Music2,
      link: "https://tiktok.com/klilahxnyh"
    },
    {
      title: "WhatsApp",
      description: "Let's have a conversation",
      icon: MessageCircle,
      link: "https://wa.me/6289617722221"
    }
  ];
  
  function Contact() {
    return (
      <section className="content-section contact-section" id="contact">
        <div className="section-heading">
          <div>
            <p className="section-subtitle">GET IN TOUCH</p>
            <h2>Let's Connect</h2>
          </div>
          <Mail size={23} />
        </div>
  
        <div className="contact-intro">
          <h3>
            Have a project or idea?
            <span> Let's talk.</span>
          </h3>
  
          <p>
            I'm always open to new opportunities,
            collaborations, and interesting conversations.
          </p>
        </div>
  
        <div className="contact-grid">
          {contacts.map((item) => {
            const Icon = item.icon;
  
            return (
              <a
                href={item.link}
                target={item.title === "Email" ? undefined : "_blank"}
                rel="noreferrer"
                className="contact-card"
                key={item.title}
              >
                <div className="contact-icon">
                  <Icon size={21} />
                </div>
  
                <div>
                  <h4>{item.title}</h4>
                  <p>{item.description}</p>
                </div>
  
                <ArrowUpRight size={17} className="contact-arrow" />
              </a>
            );
          })}
        </div>
  
        <div className="contact-footer">
          <p>© 2026 Dhiyaul Auilia Putra Amana. Made With Love.</p>
        </div>
      </section>
    );
  }
  
  export default Contact;
  