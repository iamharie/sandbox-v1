import React, { useState } from "react";
import JobList from "./JobList";
import JobDetail from "./JobDetail";
import { jobs } from "../utils/constants";
import "./JobContainer.css";

const JobContainer = () => {
  const [selectedJob, setSelectedJob] = useState(null);

  const handleJobSelect = (job) => {
    setSelectedJob(job);
  };

  return (
    <div className="job-container">
      <div className="job-container-header">
        <h1>Job Portal</h1>
      </div>

      <div className="job-container-content">
        <div className="job-list-section">
          <h2>Available Jobs</h2>
          <JobList
            jobs={jobs}
            onJobSelect={handleJobSelect}
            selectedJobId={selectedJob?.id}
          />
        </div>

        <div className="job-detail-section">
          <h2>Job Details</h2>
          {selectedJob ? (
            <JobDetail job={selectedJob} />
          ) : (
            <div className="no-selection">
              <p>Select a job from the list to view details</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobContainer;
