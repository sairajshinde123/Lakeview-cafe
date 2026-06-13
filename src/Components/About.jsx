import "../styles/About.css";
import aboutImage from "../assets/about.jpg";

function About() {
  return (
    <section className="about" id="about">
      <div className="about-image">
        <img src={aboutImage} alt="Restaurant" />
      </div>

      <div className="about-content">
        <h4>ABOUT US</h4>

        <h2>Crafting Memorable Dining Experiences</h2>

        

        <ul className="features">
          
        </ul>
      </div>
    </section>
  );
}

export default About;