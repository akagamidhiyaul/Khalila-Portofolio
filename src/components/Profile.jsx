
import { MapPin, ArrowUpRight } from "lucide-react";

function Profile() {
  return (
    <>
      <section className="profile-section" id="home">

        <h1>
          Hi, I'm KHALILA <span>👋</span>
        </h1>

        <div className="profile-info">
          <span>
            <MapPin size={14} />
            Based in Indonesia
          </span>

          <span>Network Engineer</span>

          <span>IT Enthusiast</span>

          <span>Always Growing</span>
        </div>

        <p className="profile-description">
        I am someone who enjoys exploring technology, learning through hands-on experience, and building meaningful solutions. I have an interest in computer networking, server administration, and IT infrastructure, while continuously developing my technical skills through practical projects and new experiences.
        </p>

      </section>
    </>
  );
}

export default Profile;
