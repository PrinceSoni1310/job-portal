import {Link} from "react-router-dom";

function JobCard ({job}){
    return(
        <div className="job-card">
            <h3>{job.title}</h3>
            <p><strong>Company : </strong> {job.company}</p>
            <p><strong>Location: </strong> {job.location}</p>
            <p><strong>Stipend : </strong> {job.stipend}</p>
            <p><strong> Type : </strong> {job.type} </p>

            <Link to={`/apply/${job.id}`}>
            <button>Apply</button>
            </Link>
        </div>
    );
}

export default JobCard;