import { createContext , useState } from "react";
import jobsData from "../data/jobsData";

export const JobsContext = createContext();

export function JobsProvider({ children}){

    const [jobs , setJobs] = useState(() => {
        const storedJobs = localStorage.getItem("jobs");
        return storedJobs ? JSON.parse(storedJobs) : jobsData;
    });

    const addJob = (newJob) =>{
        const updatedJobs = [...jobs , newJob];
        setJobs(updatedJobs);
        localStorage.setItem("jobs" , JSON.stringify(updatedJobs));
    };

    return (
        <JobsContext.Provider value={{jobs , addJob}}>
            {children}
        </JobsContext.Provider>
    );
 
}