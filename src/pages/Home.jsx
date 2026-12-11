
function Home() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <p className="welcome">WELCOME TO MY PORTFOLIO</p>

        <h1>Hi, I'm <span>Ameer</span></h1>
        <h2>Frontend Developer</h2>

        <p className="hero-description">
          I'm a passionate beginner frontend developer
          interested in creating modern and beautiful websites.
          I love learning new technologies and building
          creative digital experiences.
        </p>

        <div className="hero-buttons">
          <a href="/projects" className="primary-btn">
            View My Work
          </a>

          <a href="/contact" className="secondary-btn">
            Contact Me
          </a>
        </div>
      </div>

      <div className="hero-image">
        <div className="profile-circle">
          <div className="profile-placeholder">
            <span>A</span>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Home
