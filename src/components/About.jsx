import profilePic from "../assets/profile.jpg";

export default function About() {
  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="profile-frame">
        <img src={profilePic} alt="Profile" />
      </div>
      <p>
        Hi, I’m Dhruv 👋. I build software solutions, work on robotics,
        and love exploring AI.
      </p>
    </section>
  );
}
