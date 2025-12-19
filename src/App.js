import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./components/Navbar";

function App() {
  return (
    <>
      <Navbar />
      <Outlet />
      {/* Optional: You can add footer here if you want */}
      {/* <footer>© 2025 My Course App</footer> */}
    </>
  );
}

export default App;

// import React from "react";
// import { Link, Outlet } from "react-router-dom";
// import "./App.css";
// import { useState, useEffect } from "react";
// function App() {
//   let [data, setData] = useState([]);
//   useEffect(() => {
//     const fetchEnrollData = async () => {
//       try {
//         const response = await fetch("http://localhost:3001/Enroll.json");
//         const da = await response.json();
//         setData(da);
//       } catch (err) {}
//     };
//     fetchEnrollData();
//   }, []);
//   // console.log(data);
//   return (
//     <div className="app-container">
//       <nav className="navbar">
//         <Link to="/">
//           <img src="/logo.jpg" alt="Logo" className="logo" />
//         </Link>

//         <h2 className="logo">EnrollEase</h2>

//         <div className="nav-links">
//           <Link to="/">Home</Link>
//           <Link to="/dashboard">Dashboard</Link>
//           <Link to="/course">Course</Link>
//           <Link to="/profile">Profile</Link>
//           <Link to="/admin">Admin</Link>
//           <Link to="/login">Login</Link>
//           <Link to="/manage">Manage All</Link>
//         </div>
//       </nav>
//       <Outlet
//         context={{
//           data,
//         }}
//       />
//     </div>
//   );
// }

// export default App;
