import React, { useState, useEffect } from "react";
import JoblyApi from "../api";
import JobCard from "./JobCard";
import SearchForm from "../common/SearchForm";
import "./JobList.css";

/** Show page with list of jobs.
 *
 * On mount, loads jobs from API.
 * Re-loads filtered jobs on submit from search form.
 *
 * This is routed to at /jobs
 *
 * Routes -> { JobList } -> { SearchForm, JobCard }
 */

function JobList() {
  console.debug("JobList");

  const [jobs, setJobs] = useState(null);

  useEffect(function getJobsOnMount() {
    console.debug("JobList useEffect getJobsOnMount");
    search();
  }, []);

  /** Triggered by search form submit; reloads jobs. */
  async function search(title) {
    let jobs = await JoblyApi.getJobs(title);
    setJobs(jobs);
  }

  if (!jobs) return <div>Loading...</div>;

  return (
    <div className="JobList col-md-8 offset-md-2">
      <div className="JobList-header mb-4">
        <h4 className="JobList-title">Find Your Next Opportunity</h4>
        <SearchForm searchFor={search} />
      </div>

      {jobs.length ? (
        <div className="JobList-list">
          <div className="JobList-count mb-3">
            <small className="text-muted">
              {jobs.length} job{jobs.length !== 1 ? "s" : ""} found
            </small>
          </div>
          {jobs.map((j) => (
            <JobCard
              key={j.id}
              id={j.id}
              title={j.title}
              salary={j.salary}
              equity={j.equity}
              companyName={j.companyName}
              companyHandle={j.companyHandle}
            />
          ))}
        </div>
      ) : (
        <div className="JobList-no-results">
          <p className="lead">Sorry, no results were found!</p>
          <p className="text-muted">Try adjusting your search terms.</p>
        </div>
      )}
    </div>
  );
}

export default JobList;
