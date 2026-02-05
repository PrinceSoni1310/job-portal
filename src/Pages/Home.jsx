import heroImg from "../assets/hero.png";

function Home() {
  return (
    <div className="home">

      {/* HERO SECTION */}
      <section className="hero">
        <div className="hero-text">
          <h1>Find Your Dream Job</h1>
          <p>
            Explore internships and full-time jobs from top companies.
            Admins can post jobs easily.
          </p>
          <a href="/jobs" className="btn-primary">Browse Jobs</a>
        </div>

        <div className="hero-img">
          <img src={heroImg} alt="Job search" />
        </div>
      </section>

      {/* STATS */}
      <section className="stats">
        <div className="stat-card">
          <h2>50+</h2>
          <p>Jobs Posted</p>
        </div>
        <div className="stat-card">
          <h2>20+</h2>
          <p>Companies</p>
        </div>
        <div className="stat-card">
          <h2>100+</h2>
          <p>Applications</p>
        </div>
      </section>

      {/* FEATURES */}
      <section className="features">
        <h2>Why Use Job Portal?</h2>
        <div className="feature-grid">
          <div className="feature-card">
            <h3>Easy Apply</h3>
            <p>Apply to jobs with just one click.</p>
          </div>
          <div className="feature-card">
            <h3>Admin Dashboard</h3>
            <p>Admins can add jobs securely.</p>
          </div>
          <div className="feature-card">
            <h3>Modern UI</h3>
            <p>Clean and responsive design.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default Home;
