import {
    UserRound,
    Code2,
    Camera,
    TrendingUp
  } from "lucide-react";
  
  const interests = [
    {
      icon: Code2,
      title: "Development",
      description: "Exploring web technologies and building digital experiences."
    },
    {
      icon: Camera,
      title: "Content Creation",
      description: "Documenting life, experiences, and personal development."
    },
    {
      icon: TrendingUp,
      title: "Personal Growth",
      description: "Learning new things and continuously improving myself."
    }
  ];
  
  function About() {
    return (
      <section className="content-section about-section" id="about">
        <div className="section-heading">
          <div>
            <p className="section-subtitle">GET TO KNOW ME</p>
            <h2>About Me</h2>
          </div>
  
          <UserRound size={23} />
        </div>
  
        <div className="about-content">
          <div className="about-text">
            <h3>
              Learning, Creating,
              <span> and Growing.</span>
            </h3>
  
            <p>
              Hello! I'm KHALILA, a creative individual with an
              interest in technology, digital creativity,
              and personal development.
            </p>
  
            <p>
              I started my journey in software development
              and have been exploring different technologies
              through personal projects and real experiences.
            </p>
  
            <p>
              Beyond technology, I enjoy documenting my
              journey, exploring new opportunities, and
              challenging myself to become better every day.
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
      </section>
    );
  }
  
  export default About;