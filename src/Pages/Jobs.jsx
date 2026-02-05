import { useContext } from "react";
import { JobsContext } from "../context/jobsContext"; 
// import jobsData from "../data/jobsData";
import JobCard from "../components/JobCard";


function Jobs() {
    const {jobs} = useContext(JobsContext);
  
  return (
    <div className="page">
      <h2>Available Jobs</h2>

      {jobs.length === 0 && <p>No jobs Avialable</p>}
    <div className="jobs-grid">
      {jobs.map((job) =>(
        <JobCard key = {job.id} job = {job}/>
      ))}
      </div>
    </div>
  );
}

export default Jobs;