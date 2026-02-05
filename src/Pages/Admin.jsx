import { useState, useContext } from "react";
import { JobsContext } from "../context/jobsContext";

function Admin() {
  const { jobs, addJob } = useContext(JobsContext);

  const [job, setJob] = useState({
    title: "",
    company: "",
    location: "",
    stipend: "",
    type: "",
  });

  const handleChange = (e) => {
    setJob({ ...job, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    addJob({
      id: Date.now(),
      ...job,
    });

    alert("Job added successfully");

    setJob({
      title: "",
      company: "",
      location: "",
      stipend: "",
      type: "",
    });
  };

  return (
    <div className="page admin-page">
      {/* HEADER */}
      <div className="admin-header">
        <h2>Admin Dashboard</h2>
        <p>Manage job listings and keep your portal updated.</p>
      </div>

      {/* STATS */}
      <div className="admin-stats">
        <div className="stat-card">
          <h3>{jobs.length}</h3>
          <p>Total Jobs</p>
        </div>
        <div className="stat-card">
          <h3>Active</h3>
          <p>Job Listings</p>
        </div>
        <div className="stat-card">
          <h3>Admin</h3>
          <p>Access Level</p>
        </div>
      </div>

      {/* CONTENT */}
      <div className="admin-content">
        {/* FORM */}
        <form className="apply-form" onSubmit={handleSubmit}>
          <h3>Add New Job</h3>

          <input
            name="title"
            placeholder="Job Title"
            value={job.title}
            onChange={handleChange}
            required
          />
          <input
            name="company"
            placeholder="Company"
            value={job.company}
            onChange={handleChange}
            required
          />
          <input
            name="location"
            placeholder="Location"
            value={job.location}
            onChange={handleChange}
            required
          />
          <input
            name="stipend"
            placeholder="Stipend / Salary"
            value={job.stipend}
            onChange={handleChange}
            required
          />
          <input
            name="type"
            placeholder="Job Type (Internship / Full Time)"
            value={job.type}
            onChange={handleChange}
            required
          />

          <button type="submit">Add Job</button>
        </form>

        {/* INFO BOX */}
        <div className="admin-info">
          <h3>Admin Guidelines</h3>
          <ul>
            <li>✔ Add accurate job details</li>
            <li>✔ Use clear job titles</li>
            <li>✔ Mention stipend or salary clearly</li>
            <li>✔ Jobs appear instantly on Jobs page</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default Admin;
