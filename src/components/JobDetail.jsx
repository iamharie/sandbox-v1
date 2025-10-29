import React from "react";
import "./JobDetail.css";

const JobDetail = ({ job }) => {
  if (!job) {
    return (
      <div className="job-detail-empty">
        <p>Select a job to view details</p>
      </div>
    );
  }

  return (
    <div className="job-detail">
      <div className="job-detail-header">
        <h3>{job.title}</h3>
        <span className="job-location">{job.location}</span>
      </div>
      
      <div className="job-detail-content">
        <div className="job-section">
          <h4>Job Description</h4>
          <p>{job.description || "No description available for this position."}</p>
        </div>
        
        <div className="job-section">
          <h4>Requirements</h4>
          <ul>
            <li>Bachelor's degree in relevant field</li>
            <li>2+ years of experience</li>
            <li>Strong communication skills</li>
            <li>Team player with leadership qualities</li>
          </ul>
        </div>
        
        <div className="job-section">
          <h4>Benefits</h4>
          <ul>
            <li>Competitive salary</li>
            <li>Health insurance</li>
            <li>401(k) matching</li>
            <li>Flexible work arrangements</li>
          </ul>
        </div>
        
        <div className="job-actions">
          <button className="btn-primary">Apply Now</button>
          <button className="btn-secondary">Save Job</button>
        </div>
      </div>
    </div>
  );
};

export default JobDetail;
