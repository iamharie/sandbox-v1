import React from "react";
import "./JobList.css";

const JobList = ({ jobs = [], onJobSelect, selectedJobId }) => {
  const handleTileClick = (job) => {
    console.log(`Job clicked: ${job.title}`);
    if (onJobSelect) {
      onJobSelect(job);
    }
  };

  return (
    <div className="job-list">
      {jobs && jobs.length > 0 ? (
        jobs.map((job) => (
          <div
            key={job.id}
            className={`job-tile ${selectedJobId === job.id ? "selected" : ""}`}
            onClick={() => handleTileClick(job)}
          >
            <h3>{job.title}</h3>
            <p>{job.location}</p>
          </div>
        ))
      ) : (
        <p className="no-jobs">No jobs available</p>
      )}
    </div>
  );
};

export default JobList;
