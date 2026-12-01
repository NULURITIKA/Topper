import { useState, useEffect } from "react";
import "./App.css";

const courses = [
  {
    id: 1,
    name: "Web Development",
    description: "Learn HTML, CSS and JavaScript to build modern websites.",
    duration: "3 Months",
    fee: 5000,
  },
  {
    id: 2,
    name: "Python Programming",
    description: "Learn Python programming and problem-solving fundamentals.",
    duration: "2 Months",
    fee: 4000,
  },
  {
    id: 3,
    name: "Robotics",
    description: "Explore robotics, sensors, electronics and automation.",
    duration: "4 Months",
    fee: 7000,
  },
  {
    id: 4,
    name: "React Development",
    description: "Build interactive websites using React.",
    duration: "3 Months",
    fee: 6000,
  },
];

function App() {
  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);

  // Load saved students
  const [students, setStudents] = useState(() => {
    const savedStudents = localStorage.getItem("registrations");
    return savedStudents ? JSON.parse(savedStudents) : [];
  });

  // Save students to localStorage
  useEffect(() => {
    localStorage.setItem("registrations", JSON.stringify(students));
  }, [students]);

  const [success, setSuccess] = useState("");
  const [errors, setErrors] = useState({});
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
    grade: "",
    course: "",
  });

  // Search courses
  const filteredCourses = courses.filter((course) =>
    course.name.toLowerCase().includes(search.toLowerCase())
  );

  // Scroll to registration form
  function scrollToForm() {
    window.setTimeout(() => {
      document.getElementById("registration")?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 150);
  }

  // Register for a course
  function handleRegister(courseName) {
    setForm({
      name: "",
      email: "",
      mobile: "",
      grade: "",
      course: courseName,
    });

    setEditingId(null);
    setErrors({});
    setSuccess("");
    setShowForm(true);

    scrollToForm();
  }

  // Edit student
  function handleEdit(student) {
    setForm({
      name: student.name,
      email: student.email,
      mobile: student.mobile,
      grade: student.grade,
      course: student.course,
    });

    setEditingId(student.id);
    setErrors({});
    setSuccess("");
    setShowForm(true);

    scrollToForm();
  }

  // Handle form changes
  function handleChange(e) {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  // Validate form
  function validateForm() {
    const newErrors = {};

    if (!form.name.trim()) {
      newErrors.name = "Student name is required.";
    }

    if (!form.email.trim()) {
      newErrors.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
    ) {
      newErrors.email = "Please enter a valid email.";
    }

    if (!form.mobile.trim()) {
      newErrors.mobile = "Mobile number is required.";
    } else if (!/^[6-9]\d{9}$/.test(form.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number.";
    }

    if (!form.grade) {
      newErrors.grade = "Please select your education level.";
    }

    if (!form.course) {
      newErrors.course = "Please select a course.";
    }

    return newErrors;
  }

  // Submit form: add or update student
  function handleSubmit(e) {
    e.preventDefault();

    const validationErrors = validateForm();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (editingId !== null) {
      // Update existing student
      setStudents((prev) =>
        prev.map((student) =>
          student.id === editingId
            ? { ...form, id: editingId }
            : student
        )
      );

      setSuccess("Student details updated successfully!");
    } else {
      // Add new student
      const newStudent = {
        ...form,
        id: Date.now(),
      };

      setStudents((prev) => [...prev, newStudent]);

      setSuccess("Registration successful!");
    }

    setShowForm(false);
    setEditingId(null);

    setForm({
      name: "",
      email: "",
      mobile: "",
      grade: "",
      course: "",
    });

    setErrors({});
  }

  // Delete student
  function handleDelete(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student registration?"
    );

    if (!confirmDelete) return;

    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );

    setSuccess("Student registration deleted successfully!");
  }

  // Cancel form
  function handleCancel() {
    setShowForm(false);
    setEditingId(null);
    setErrors({});
  }

  return (
    <div className="website">
      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          Tinkro<span>Labs</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#courses">Courses</a>
          <a href="#registrations">Registrations</a>
        </nav>
      </header>

      {/* Hero section */}
      <section className="hero" id="home">
        <div className="hero-content">
          <p className="eyebrow">LEARN • BUILD • INNOVATE</p>

          <h1>
            Learn Skills.
            <br />
            Build Your Future.
          </h1>

          <p className="hero-description">
            Explore technology courses and begin your journey
            into programming, web development and robotics.
          </p>

          <a href="#courses" className="hero-button">
            Explore Courses
          </a>
        </div>

        <div className="hero-visual">
          <div className="visual-card">
            <span>01</span>
            <h3>Learn</h3>
            <p>Build strong technology fundamentals.</p>
          </div>

          <div className="visual-card">
            <span>02</span>
            <h3>Create</h3>
            <p>Turn ideas into real projects.</p>
          </div>

          <div className="visual-card">
            <span>03</span>
            <h3>Grow</h3>
            <p>Develop skills for the future.</p>
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="courses-section" id="courses">
        <div className="section-heading">
          <p className="eyebrow">OUR PROGRAMS</p>
          <h2>Explore Our Courses</h2>
          <p>Choose a course and register to begin learning.</p>
        </div>

        {/* Search */}
        <div className="search-wrapper">
          <input
            type="text"
            className="search-input"
            placeholder="Search courses by name..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Course cards */}
        <div className="course-grid">
          {filteredCourses.map((course) => (
            <article className="course-card" key={course.id}>
              <div className="course-number">
                0{course.id}
              </div>

              <h3>{course.name}</h3>

              <p className="course-description">
                {course.description}
              </p>

              <div className="course-details">
                <div>
                  <span>Duration</span>
                  <strong>{course.duration}</strong>
                </div>

                <div>
                  <span>Course Fee</span>
                  <strong>
                    ₹{course.fee.toLocaleString("en-IN")}
                  </strong>
                </div>
              </div>

              <button
                className="register-button"
                onClick={() => handleRegister(course.name)}
              >
                Register Now
              </button>
            </article>
          ))}
        </div>

        {filteredCourses.length === 0 && (
          <p className="empty-message">
            No courses found. Try another search.
          </p>
        )}
      </section>

      {/* Registration form */}
      {showForm && (
        <section
          className="registration-section"
          id="registration"
        >
          <div className="registration-box">
            <div className="section-heading">
              <p className="eyebrow">
                {editingId !== null ? "UPDATE DETAILS" : "ENROLLMENT"}
              </p>

              <h2>
                {editingId !== null
                  ? "Edit Student Registration"
                  : "Student Registration"}
              </h2>

              <p>
                {editingId !== null
                  ? "Update the student's information below."
                  : "Fill in your details to register."}
              </p>
            </div>

            <form onSubmit={handleSubmit} noValidate>
              {/* Name */}
              <div className="form-group">
                <label htmlFor="name">Student Name</label>

                <input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="Enter your full name"
                  value={form.name}
                  onChange={handleChange}
                />

                {errors.name && (
                  <p className="error">{errors.name}</p>
                )}
              </div>

              {/* Email */}
              <div className="form-group">
                <label htmlFor="email">Email Address</label>

                <input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="Enter your email"
                  value={form.email}
                  onChange={handleChange}
                />

                {errors.email && (
                  <p className="error">{errors.email}</p>
                )}
              </div>

              {/* Mobile */}
              <div className="form-group">
                <label htmlFor="mobile">Mobile Number</label>

                <input
                  id="mobile"
                  name="mobile"
                  type="tel"
                  placeholder="Enter 10-digit mobile number"
                  value={form.mobile}
                  onChange={handleChange}
                />

                {errors.mobile && (
                  <p className="error">{errors.mobile}</p>
                )}
              </div>

              {/* Education */}
              <div className="form-group">
                <label htmlFor="grade">Education Level</label>

                <select
                  id="grade"
                  name="grade"
                  value={form.grade}
                  onChange={handleChange}
                >
                  <option value="">Select Education Level</option>
                  <option value="B.Tech">B.Tech</option>
                  <option value="M.Tech">M.Tech</option>
                  <option value="Graduate">
                    Passed Out / Graduate
                  </option>
                </select>

                {errors.grade && (
                  <p className="error">{errors.grade}</p>
                )}
              </div>

              {/* Course */}
              <div className="form-group">
                <label htmlFor="course">Course Selection</label>

                <select
                  id="course"
                  name="course"
                  value={form.course}
                  onChange={handleChange}
                >
                  <option value="">Select Course</option>

                  {courses.map((course) => (
                    <option key={course.id} value={course.name}>
                      {course.name}
                    </option>
                  ))}
                </select>

                {errors.course && (
                  <p className="error">{errors.course}</p>
                )}
              </div>

              {/* Submit */}
              <button type="submit" className="submit-button">
                {editingId !== null
                  ? "Update Registration"
                  : "Submit Registration"}
              </button>

              {/* Cancel */}
              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
              >
                Cancel
              </button>
            </form>
          </div>
        </section>
      )}

      {/* Success message */}
      {success && (
        <div className="success-message">
          <strong>{success}</strong>
          <p>Your details have been updated in the registration list.</p>
        </div>
      )}

      {/* Admin dashboard */}
      <section
        className="registrations-section"
        id="registrations"
      >
        <div className="section-heading">
          <p className="eyebrow">ADMIN VIEW</p>
          <h2>Registered Students</h2>
          <p>View and manage course registration details.</p>
        </div>

        <div className="registration-count">
          Total Registrations: {students.length}
        </div>

        {students.length === 0 ? (
          <p className="empty-message">
            No students registered yet.
          </p>
        ) : (
          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Grade</th>
                  <th>Course</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {students.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.email}</td>
                    <td>{student.mobile}</td>
                    <td>{student.grade}</td>
                    <td>{student.course}</td>

                    <td>
                      <div className="action-buttons">
                        <button
                          className="register-button"
                          onClick={() => handleEdit(student)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-button"
                          onClick={() => handleDelete(student.id)}
                        >
                          Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>
          © 2026 Tinkro Labs | Student Course Registration Website
        </p>
      </footer>
    </div>
  );
}

export default App;