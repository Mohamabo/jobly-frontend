import React, { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import JoblyApi from "../api";
import JobCard from "../jobs/JobCard";
import "./CompanyDetail.css";

/** Company Detail page.
 *
 * Renders information about company, along with the jobs at that company.
 *
 * Routed at /companies/:handle
 *
 * Routes -> CompanyDetail -> JobCard
 */

function CompanyDetail() {
  const { handle } = useParams();
  console.debug("CompanyDetail", "handle=", handle);

  const [company, setCompany] = useState(null);

  useEffect(
    function getCompanyAndJobsForUser() {
      async function getCompany() {
        setCompany(await JoblyApi.getCompany(handle));
      }

      getCompany();
    },
    [handle]
  );

  if (!company) return <div>Loading...</div>;

  return (
    <div className="CompanyDetail col-md-8 offset-md-2">
      <div className="CompanyDetail-header mb-4">
        <h4 className="CompanyDetail-name">{company.name}</h4>
        <p className="CompanyDetail-description">{company.description}</p>
      </div>

      <div className="CompanyDetail-jobs">
        <h5 className="mb-3">Open Positions ({company.jobs.length})</h5>
        {company.jobs.length > 0 ? (
          company.jobs.map((job) => (
            <JobCard
              key={job.id}
              id={job.id}
              title={job.title}
              salary={job.salary}
              equity={job.equity}
              companyName={company.name}
            />
          ))
        ) : (
          <p className="text-muted">No open positions at this time.</p>
        )}
      </div>
    </div>
  );
}

export default CompanyDetail;
