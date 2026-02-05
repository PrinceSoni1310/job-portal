import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import { JobsContext } from "../context/jobsContext";

function Apply() {
  const { id } = useParams();
  const { jobs } = useContext(JobsContext);
  const [submitted, setSubmitted] = useState(false);

  const job = jobs.find((job) => job.id == id);

  if (!job) {
    return (
      <div className="page">
        <h2>Job not found</h2>
        <p>This job may have been removed.</p>
      </div>
    );
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="page">
      <h2>Apply for {job.title}</h2>

      <div className="job-card">
        <p><strong>Company:</strong> {job.company}</p>
        <p><strong>Location:</strong> {job.location}</p>
        <p><strong>Stipend:</strong> {job.stipend}</p>
        <p><strong>Type:</strong> {job.type}</p>
      </div>

      {!submitted ? (
        <form className="apply-form" onSubmit={handleSubmit}>
          <input type="text" placeholder="Full Name" required />
          <input type="email" placeholder="Email" required />
          <input type="tel" placeholder="Phone Number" required />
          <input type="file" accept=".pdf,.doc,.docx" required />
          <button type="submit">Submit Application</button>
        </form>
      ) : (
        <div className="success-box">
          <h3>✅ Application Submitted</h3>
          <p>We will contact you soon.</p>
        </div>
      )}
    </div>
  );
}

export default Apply;
