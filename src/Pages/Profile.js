import React, { useState } from "react";
import "../styles/Profile.css";

const Profile = ({ userData }) => {
  const [activeTab, setActiveTab] = useState("Profile");

  // Destructure userData for easier access
  const user = userData || {};
  const stats = user.stats || {};
  const enrolledCourses = user.enrolledCourses || [];
  const waitlistedCourses = user.waitlistedCourses || [];

  return (
    <div className="profile-container">
      {/* Header */}
      <div className="profile-header">
        <img
          src={user.profilePic || "https://via.placeholder.com/100"}
          alt="Profile"
        />
        <div className="profile-header-info">
          <h2>{user.fullName || "Full Name"}</h2>
          <p>{user.role || "Student"}</p>
          <p>{user.email || "Email ID"}</p>
          <p>ID: {user.studentId || "Student ID"}</p>
        </div>
        <button className="profile-edit-btn">Edit</button>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        {["totalCourses", "completed", "ongoing", "waitlisted"].map((key) => (
          <div key={key} className="stats-card">
            <p>{key}</p>
            <p>{stats[key] || 0}</p>
          </div>
        ))}
      </div>

      {/* Tabs */}
      <div className="tabs">
        {["Profile", "Enrollments", "Settings"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`tab-btn ${activeTab === tab ? "active" : ""}`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      <div>
        {activeTab === "Profile" && (
          <div className="profile-info-grid">
            {/* Personal Details */}
            <div className="card">
              <h3>Personal Details</h3>
              {["phone", "dob", "gender", "address"].map((field) => (
                <div key={field}>
                  <p>{field.charAt(0).toUpperCase() + field.slice(1)}:</p>
                  <p>{user[field] || "-"}</p>
                </div>
              ))}
            </div>

            {/* Academic Details */}
            <div className="card">
              <h3>Academic Details</h3>
              <p>
                <strong>Department:</strong> {user.department || "-"}
              </p>
              <p>
                <strong>Year:</strong> {user.year || "-"}
              </p>
              <p>
                <strong>Interests:</strong>{" "}
                {user.interests ? user.interests.join(", ") : "-"}
              </p>
            </div>
          </div>
        )}

        {activeTab === "Enrollments" && (
          <div>
            <div>
              <h3>Enrolled Courses</h3>
              {enrolledCourses.length === 0 ? (
                <p>No enrolled courses</p>
              ) : (
                enrolledCourses.map((course, idx) => (
                  <div key={idx} className="course-card">
                    <p>{course.name || "Course Name"}</p>
                    <div>
                      <span>{course.status || "-"}</span>
                      <button className="btn btn-primary">View Course</button>
                    </div>
                  </div>
                ))
              )}
            </div>

            <div>
              <h3>Waitlisted Courses</h3>
              {waitlistedCourses.length === 0 ? (
                <p>No waitlisted courses</p>
              ) : (
                waitlistedCourses.map((course, idx) => (
                  <div key={idx} className="course-card">
                    <p>{course.name || "Course Name"}</p>
                    <span>
                      {course.status || "-"}{" "}
                      {course.position ? `(Position: ${course.position})` : ""}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {activeTab === "Settings" && (
          <div>
            <div className="card">
              <h3>Account Settings</h3>
              <button className="btn btn-secondary">Change Password</button>
              <button className="btn btn-danger">Delete Account</button>
              <button className="btn btn-secondary">Logout</button>
            </div>

            <div className="card">
              <h3>Notifications</h3>
              <div className="notification-item">
                <span>Email Notifications</span>
                <input type="checkbox" />
              </div>
              <div className="notification-item">
                <span>Waitlist Alerts</span>
                <input type="checkbox" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
