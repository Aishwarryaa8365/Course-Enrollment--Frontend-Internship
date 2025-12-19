import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../styles/studDashboard.css";
import { coursesData } from "../Data/coursesData";

const StudDashboard = ({ studentName }) => {
  const [enrolledCount, setEnrolledCount] = useState(0);
  const [waitlistCount, setWaitlistCount] = useState(0);

  useEffect(() => {
    const enrolled = JSON.parse(localStorage.getItem("enrolledCourses")) || [];
    const waitlist = JSON.parse(localStorage.getItem("waitlistCourses")) || [];

    setEnrolledCount(enrolled.length);
    setWaitlistCount(waitlist.length);
  }, []);

  return (
    <div className="dashboard-wrapper">
      <div className="dashboard-container">
        {/* Header */}
        <div className="dashboard-header">
          <h2>Student Dashboard</h2>
          <Link to="/profile" className="profile-btn">
            My Profile
          </Link>
        </div>

        {/* Welcome */}
        <p className="welcome-text">
          Welcome, <strong>{studentName}</strong> 👋
        </p>

        {/* Stats */}
        <div className="stats-row">
          <div className="stat-card">
            <h4>Enrolled Courses</h4>
            <p className="stat-number">{enrolledCount}</p>
            <Link to="/dashboard/enrolled">View</Link>
          </div>

          <div className="stat-card">
            <h4>Waitlisted Courses</h4>
            <p className="stat-number">{waitlistCount}</p>
            <Link to="/dashboard/waitlist">View</Link>
          </div>
        </div>

        {/* Recommended Courses */}
        <h3 className="section-title">Recommended Courses</h3>

        <div className="recommended-courses-grid">
          {coursesData.slice(0, 4).map((course) => (
            <div className="recommended-course-card" key={course.id}>
              <img
                src={course.image}
                alt={course.title}
                className="recommended-course-img"
              />

              <h4>{course.title}</h4>
              <p>{course.description}</p>

              <Link to="/courses" className="recommended-btn">
                View Course
              </Link>
            </div>
          ))}
        </div>

        {/* Quick Links */}
        <h3 className="section-title">Quick Links</h3>

        <div className="quick-links-grid">
          <Link to="/courses" className="quick-card blue">
            📚 View Courses
          </Link>
          <Link to="/dashboard/enrolled" className="quick-card green">
            ✅ My Enrollments
          </Link>
          <Link to="/profile" className="quick-card purple">
            👤 My Profile
          </Link>
        </div>
      </div>
    </div>
  );
};

export default StudDashboard;

// src / Pages / StudentDashboard.js;
// import React, { useState, useEffect } from "react";
// import "../styles/studDashboard.css";

// const StudentDashboard = ({ studentId }) => {
//   const [student, setStudent] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     fetch("http://localhost:3001/Enroll.json")
//       .then((res) => res.json())
//       .then((data) => {
//         const currentStudent = data.find((s) => s.id === studentId);
//         setStudent(currentStudent);
//         setLoading(false);
//       })
//       .catch((err) => {
//         console.error("Error fetching student data:", err);
//         setLoading(false);
//       });
//   }, [studentId]);

//   if (loading) return <div>Loading...</div>;
//   if (!student) return <div>Student not found</div>;

//   return (
//     <div className="dashboard-container">
//       <h1>Student Dashboard</h1>

//       <div className="welcome-box">
//         <h2>Welcome, {student.name}</h2>
//       </div>

//       <div className="stats-box">
//         <div className="stat">
//           <h3>Enrolled Courses</h3>
//           <p>{student.course_enrolled ? 1 : 0}</p>
//         </div>
//         <div className="stat">
//           <h3>Waitlisted Courses</h3>
//           <p>{student.waitlisted_courses.length}</p>
//         </div>
//         <div className="stat">
//           <h3>Notifications</h3>
//           <p>0</p>
//         </div>
//       </div>

//       <div className="quick-links">
//         <h3>Quick Links</h3>
//         <div className="links">
//           <button onClick={() => alert("View Courses clicked")}>
//             View Courses
//           </button>
//           <button onClick={() => alert("My Profile clicked")}>
//             My Profile
//           </button>
//           <button onClick={() => alert("My Enrollments clicked")}>
//             My Enrollments
//           </button>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StudentDashboard;

// import React from "react";
// import "../App.css";
// import "../styles/studDashboard.css";

// const StudDashboard = ({ studentName }) => {
//   return (
//     <div className="dashboard-wrapper">
//       <div className="dashboard-box">
//         <div className="dashboard-header">
//           <h2>Student Dashboard</h2>
//           <span className="notification">🔔 notifications</span>
//         </div>

//         <p className="welcome-text">
//           Welcome, <span className="student-name">{studentName}!</span>
//         </p>

//         <div className="course-info">
//           <p>
//             Enrolled courses : <strong>0</strong> <a href="#">view</a>
//           </p>
//           <p>
//             Waitlisted courses : <strong>0</strong> <a href="#">view</a>
//           </p>
//         </div>

//         <div className="quick-links-title">Quick Links:</div>
//         <div className="quick-links-row">
//           <a href="#">view new courses</a>
//           <a href="#">my profile</a>
//           <a href="#">my enrollments</a>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default StudDashboard;
