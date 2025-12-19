import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "../styles/CourseView.css";
import { coursesData } from "../Data/coursesData";

/* Frontend-only enrolled data simulation */
const enrolledData = [
  { course_enrolled: "CS101" },
  { course_enrolled: "EE201" },
  { course_enrolled: "ME303" },
  { course_enrolled: "CS102" },
  { course_enrolled: "CS101" },
  { course_enrolled: "EE201" },
  { course_enrolled: "ME303" },
  { course_enrolled: "CS102" },
  { course_enrolled: "CS101" },
  { course_enrolled: "CS201" },
  { course_enrolled: "EE202" },
  { course_enrolled: "ME102" },
  { course_enrolled: "CS301" },
  { course_enrolled: "EE302" },
  { course_enrolled: "ME201" },
];

function CourseView() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const updatedCourses = coursesData.map((course) => {
      const enrolledCount = enrolledData.filter(
        (student) => student.course_enrolled === course.id
      ).length;

      return {
        ...course,
        enrolled: enrolledCount,
      };
    });

    setCourses(updatedCourses);
  }, []);

  return (
    <div className="course-view">
      <h2 className="page-title">Available Courses</h2>

      <div className="course-grid">
        {courses.map((course) => {
          const isFull = course.enrolled >= course.seats;

          return (
            <div className="course-card" key={course.id}>
              <div className="course-image">
                <img src={course.image} alt={course.title} />
              </div>

              <div className="course-content">
                <h3>{course.title}</h3>
                <p className="description">{course.description}</p>

                <p className="seats">
                  Seats: {course.enrolled} / {course.seats}
                </p>

                {isFull ? (
                  <>
                    <p className="full-note">
                      Seats are full. Join the waitlist.
                    </p>
                    <Link
                      to={`/waitlist/${course.id}`}
                      className="btn waitlist"
                    >
                      Join Waitlist
                    </Link>
                  </>
                ) : (
                  <Link
                    to={`/register-course/${course.id}`}
                    className="btn enroll"
                  >
                    Enroll Now
                  </Link>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default CourseView;

// import React, { useState, useEffect } from "react";
// import { Link } from "react-router-dom";
// import "../styles/CourseView.css";

// // Courses data (frontend-only for now)
// const coursesData = [
//   {
//     id: "CS101",
//     title: "Full Stack Web Development",
//     description: "Learn MERN stack and build real-world applications.",
//     seats: 30,
//     image: "https://cdn-icons-png.flaticon.com/512/1006/1006363.png",
//   },
//   {
//     id: "EE201",
//     title: "Data Structures & Algorithms",
//     description: "Master DSA concepts for interviews and problem solving.",
//     seats: 40,
//     image: "https://cdn-icons-png.flaticon.com/512/4149/4149640.png",
//   },
//   {
//     id: "CS102",
//     title: "UI/UX Design",
//     description: "Design beautiful and user-friendly interfaces.",
//     seats: 25,
//     image: "https://cdn-icons-png.flaticon.com/512/1829/1829586.png",
//   },
//   {
//     id: "ME303",
//     title: "Machine Learning",
//     description: "Build intelligent systems using Python and ML models.",
//     seats: 35,
//     image: "https://cdn-icons-png.flaticon.com/512/4712/4712035.png",
//   },
//   {
//     id: "CS201",
//     title: "React JS Advanced",
//     description: "Learn advanced React concepts and hooks.",
//     seats: 28,
//     image: "https://cdn-icons-png.flaticon.com/512/919/919851.png",
//   },
//   {
//     id: "EE202",
//     title: "Digital Electronics",
//     description: "Understand logic circuits and digital systems.",
//     seats: 32,
//     image: "https://cdn-icons-png.flaticon.com/512/3534/3534107.png",
//   },
//   {
//     id: "ME102",
//     title: "Thermodynamics",
//     description: "Explore the laws of energy and heat transfer.",
//     seats: 20,
//     image: "https://cdn-icons-png.flaticon.com/512/3595/3595458.png",
//   },
//   {
//     id: "CS301",
//     title: "Node JS & Express",
//     description: "Build backend APIs using Node.js and Express.",
//     seats: 30,
//     image: "https://cdn-icons-png.flaticon.com/512/919/919825.png",
//   },
//   {
//     id: "EE302",
//     title: "Control Systems",
//     description: "Learn to model and control dynamic systems.",
//     seats: 25,
//     image: "https://cdn-icons-png.flaticon.com/512/3201/3201746.png",
//   },
//   {
//     id: "ME201",
//     title: "Fluid Mechanics",
//     description: "Study behavior of fluids in motion and at rest.",
//     seats: 22,
//     image: "https://cdn-icons-png.flaticon.com/512/2576/2576738.png",
//   },
//   {
//     id: "CS401",
//     title: "Python for Data Science",
//     description: "Data analysis, visualization, and ML in Python.",
//     seats: 35,
//     image: "https://cdn-icons-png.flaticon.com/512/1822/1822899.png",
//   },
//   {
//     id: "EE401",
//     title: "Power Electronics",
//     description: "Learn about converters, inverters and applications.",
//     seats: 28,
//     image: "https://cdn-icons-png.flaticon.com/512/3219/3219753.png",
//   },
// ];

// // Enrolled students data (frontend-only simulation)
// const enrolledData = [
//   { course_enrolled: "CS101" },
//   { course_enrolled: "EE201" },
//   { course_enrolled: "ME303" },
//   { course_enrolled: "CS102" },
//   { course_enrolled: "CS101" },
//   { course_enrolled: "EE201" },
//   { course_enrolled: "ME303" },
//   { course_enrolled: "CS102" },
//   { course_enrolled: "CS101" },
//   { course_enrolled: "CS201" },
//   { course_enrolled: "EE202" },
//   { course_enrolled: "ME102" },
//   { course_enrolled: "CS301" },
//   { course_enrolled: "EE302" },
//   { course_enrolled: "ME201" },
// ];

// function CourseView() {
//   const [courses, setCourses] = useState([]);

//   useEffect(() => {
//     // Calculate enrolled count for each course
//     const updatedCourses = coursesData.map((course) => {
//       const enrolledCount = enrolledData.filter(
//         (s) => s.course_enrolled === course.id
//       ).length;
//       return { ...course, enrolled: enrolledCount };
//     });
//     setCourses(updatedCourses);
//   }, []);

//   return (
//     <div className="course-view">
//       <h2 className="page-title">Available Courses</h2>

//       <div className="course-grid">
//         {courses.map((course) => {
//           const isFull = course.enrolled >= course.seats;

//           return (
//             <div className="course-card" key={course.id}>
//               <img src={course.image} alt={course.title} />
//               <h3>{course.title}</h3>
//               <p>{course.description}</p>

//               <p className="seats">
//                 Seats: {course.enrolled}/{course.seats}
//               </p>

//               {isFull ? (
//                 <>
//                   <p className="full-note">
//                     Seats are full. You can join the waitlist.
//                   </p>
//                   <Link to={`/waitlist/${course.id}`} className="btn waitlist">
//                     Join Waitlist
//                   </Link>
//                 </>
//               ) : (
//                 <Link
//                   to={`/register-course/${course.id}`} // must match route path
//                   className="btn enroll"
//                 >
//                   Enroll Now
//                 </Link>
//               )}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }

// export default CourseView;
