import { Link } from "react-router-dom";
import "../styles/Home.css";

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="content">
          <h1>Enroll in Courses. Join Waitlists. Learn Smarter.</h1>
          <p>
            Discover in-demand courses, enroll instantly, or join waitlists when
            seats are full.
          </p>

          <div className="hero-buttons">
            <Link to="/courses" className="browse-btn">
              Browse Courses
            </Link>

            <Link to="/dashboard" className="browse-btn">
              My Dashboard
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <h2>About Our Platform</h2>
        <p>
          Our course enrollment system helps students easily find and enroll in
          quality courses. When courses are full, you can seamlessly join
          waitlists and get notified when seats become available.
        </p>
      </section>

      {/* Categories Section */}
      <section className="categories">
        <h2>Explore Course Categories</h2>

        <div className="grid">
          {/* ONLY THIS redirects */}
          <Link to="/courses" className="card">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3135/3135715.png"
              alt="Programming Courses"
            />
            <h3>CourseView</h3>
          </Link>

          {/* These are NOT links */}
          <div className="card disabled">
            <img
              src="https://cdn-icons-png.flaticon.com/512/942/942748.png"
              alt="Design Courses"
            />
            <h3>Design</h3>
          </div>

          <div className="card disabled">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
              alt="Business Courses"
            />
            <h3>Business</h3>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;
