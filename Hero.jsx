import "./Hero.css";
import profile from "../assets/profile.jpg";

const Hero = () => {
  return (
    <section className="hero">
      <div className="left">
        <div className="stats">
          <div>
            <h3>+200</h3>
            <p>Project completed</p>
          </div>
          <div>
            <h3>+50</h3>
            <p>Startup raised</p>
          </div>
        </div>

        <h1>Hello</h1>
        <p className="subtitle">
          — It's D. Nova a design wizard
        </p>
      </div>

      <div className="right">
        <img src={profile} alt="profile" />
      </div>
    </section>
  );
};

export default Hero;
