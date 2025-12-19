import React, { useEffect } from "react";
import { useForm } from "react-hook-form";
import { useParams } from "react-router-dom";
import "../styles/Register.css";

// Courses data (same as in CourseView)
const coursesData = [
  { id: "CS101", title: "Full Stack Web Development" },
  { id: "EE201", title: "Data Structures & Algorithms" },
  { id: "CS102", title: "UI/UX Design" },
  { id: "ME303", title: "Machine Learning" },
  { id: "CS201", title: "React JS Advanced" },
  { id: "EE202", title: "Digital Electronics" },
  { id: "ME102", title: "Thermodynamics" },
  { id: "CS301", title: "Node JS & Express" },
  { id: "EE302", title: "Control Systems" },
  { id: "ME201", title: "Fluid Mechanics" },
  { id: "CS401", title: "Python for Data Science" },
  { id: "EE401", title: "Power Electronics" },
];

const Register = () => {
  const { courseId } = useParams(); // course ID from URL

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      firstName: "",
      lastName: "",
      studentId: "",
      email: "",
      department: "",
      year: "",
      course: "",
    },
  });

  // Set course name automatically based on courseId
  useEffect(() => {
    const course = coursesData.find((c) => c.id === courseId);
    if (course) {
      setValue("course", `${course.title} (${course.id})`);
    }
  }, [courseId, setValue]);

  const onSubmitHandler = (data) => {
    console.log("Form Data:", data);
    alert(`Successfully registered for ${data.course}!`);
    // Later, connect to backend to save registration and increment enrolled count
  };

  return (
    <div className="register-page">
      <div className="register-container">
        <h2 className="register-title">Course Registration Form</h2>
        <p className="register-subtitle">
          Fill out the form carefully to register for your selected course.
        </p>

        <form
          className="register-form"
          onSubmit={handleSubmit(onSubmitHandler)}
        >
          <div>
            <label className="register-label">First Name</label>
            <input
              className="register-input"
              type="text"
              placeholder="Enter First Name"
              {...register("firstName", { required: "First Name is required" })}
            />
          </div>

          <div>
            <label className="register-label">Last Name</label>
            <input
              className="register-input"
              type="text"
              placeholder="Enter Last Name"
              {...register("lastName", { required: "Last Name is required" })}
            />
          </div>

          <div>
            <label className="register-label">Student ID</label>
            <input
              className="register-input"
              type="text"
              placeholder="Enter Student ID"
              {...register("studentId", { required: "Student ID is required" })}
            />
          </div>

          <div>
            <label className="register-label">Email</label>
            <input
              className="register-input"
              type="email"
              placeholder="myname@example.com"
              {...register("email", { required: "Email is required" })}
            />
          </div>

          <div>
            <label className="register-label">Department</label>
            <select
              className="register-select"
              {...register("department", { required: "Select a department" })}
            >
              <option value="">Please Select</option>
              <option value="CSE">CSE</option>
              <option value="ECE">ECE</option>
              <option value="EEE">EEE</option>
              <option value="IT">IT</option>
              <option value="AI & DS">AI & DS</option>
              <option value="MECH">MECH</option>
            </select>
          </div>

          <div>
            <label className="register-label">Year</label>
            <select
              className="register-select"
              {...register("year", { required: "Select your year" })}
            >
              <option value="">Please Select</option>
              <option value="1st Year">1st Year</option>
              <option value="2nd Year">2nd Year</option>
              <option value="3rd Year">3rd Year</option>
              <option value="4th Year">4th Year</option>
            </select>
          </div>

          {/* Course field is read-only */}
          <div>
            <label className="register-label">Course</label>
            <input
              className="register-input"
              type="text"
              readOnly
              {...register("course")}
            />
          </div>

          <button type="submit" className="register-btn">
            Submit Registration
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;

// import React from "react";
// import { useForm } from "react-hook-form";
// import "../styles/Register.css";

// const Register = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       firstName: "John",
//       lastName: "Doe",
//       studentId: "12345",
//       email: "john.doe@example.com",
//       department: "CSE",
//       year: "1st Year",
//       course: "Data Structures",
//     },
//   });

//   const onSubmitHandler = (data) => {
//     console.log("Form Data:", data);
//   };

//   return (
//     <div className="register-page">
//       <div className="register-container">
//         <h2 className="register-title">Registration Form</h2>
//         <p className="register-subtitle">
//           Fill out the form carefully for registration
//         </p>

//         <form
//           className="register-form"
//           onSubmit={handleSubmit(onSubmitHandler)}
//         >
//           <div>
//             <label className="register-label">First Name</label>
//             <input
//               className="register-input"
//               type="text"
//               placeholder="Enter First Name"
//               {...register("firstName", { required: "First Name is required" })}
//             />
//           </div>

//           <div>
//             <label className="register-label">Last Name</label>
//             <input
//               className="register-input"
//               type="text"
//               placeholder="Enter Last Name"
//               {...register("lastName", { required: "Last Name is required" })}
//             />
//           </div>

//           <div>
//             <label className="register-label">Student ID</label>
//             <input
//               className="register-input"
//               type="text"
//               placeholder="Enter Student ID"
//               {...register("studentId", { required: "Student ID is required" })}
//             />
//           </div>

//           <div>
//             <label className="register-label">Student Email</label>
//             <input
//               className="register-input"
//               type="email"
//               placeholder="myname@example.com"
//               {...register("email", {
//                 required: "Email is required",
//                 pattern: {
//                   value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
//                   message: "Invalid email address",
//                 },
//               })}
//             />
//           </div>

//           <div>
//             <label className="register-label">Department</label>
//             <select
//               className="register-select"
//               {...register("department", { required: "Select a department" })}
//             >
//               <option value="">Please Select</option>
//               <option value="CSE">CSE</option>
//               <option value="ECE">ECE</option>
//               <option value="EEE">EEE</option>
//               <option value="IT">IT</option>
//               <option value="AI & DS">AI & DS</option>
//               <option value="MECH">MECH</option>
//             </select>
//           </div>

//           <div>
//             <label className="register-label">Year</label>
//             <select
//               className="register-select"
//               {...register("year", { required: "Select your year" })}
//             >
//               <option value="">Please Select</option>
//               <option value="1st Year">1st Year</option>
//               <option value="2nd Year">2nd Year</option>
//               <option value="3rd Year">3rd Year</option>
//               <option value="4th Year">4th Year</option>
//             </select>
//           </div>

//           <div>
//             <label className="register-label">Select Course</label>
//             <select
//               className="register-select"
//               {...register("course", { required: "Select a course" })}
//             >
//               <option value="">Please Select</option>
//               <option value="Data Structures">Data Structures</option>
//               <option value="Web Development">Web Development</option>
//               <option value="Machine Learning">Machine Learning</option>
//               <option value="Computer Networks">Computer Networks</option>
//               <option value="Database Management">Database Management</option>
//               <option value="Cloud Computing">Cloud Computing</option>
//             </select>
//           </div>

//           <button type="submit" className="register-btn">
//             Submit Registration
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Register;
