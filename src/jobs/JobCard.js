import React, { useContext } from "react";
import { Link } from "react-router-dom";
import UserContext from "../UserContext";
import "./JobCard.css";

/** Show limited information about a job.
 *
 * Is rendered by JobList to show a "card" for each job.
 * Is rendered by CompanyDetail to show jobs for that company.
 *
 * JobList -> JobCard
 * CompanyDetail -> JobCard
 */

function JobCard({ id, title, salary, equity, companyName, companyHandle }) {
  console.debug("JobCard", id);

  const { hasAppliedToJob, applyToJob, currentUser } = useContext(UserContext);

  /** Handle applying to a job */
  async function handleApply(evt) {
    if (hasAppliedToJob(id)) return;
    applyToJob(id);
  }

  return (
    <div className="JobCard card">
      <div className="card-body">
        <div className="JobCard-header">
          <div className="JobCard-title-section">
            <h6 className="card-title JobCard-job-title">{title}</h6>
            {companyName && (
              <p className="JobCard-company">
                {companyHandle ? (
                  <Link
                    to={`/companies/${companyHandle}`}
                    className="text-info"
                  >
                    {companyName}
                  </Link>
                ) : (
                  companyName
                )}
              </p>
            )}
          </div>
          {currentUser && (
            <div className="JobCard-apply-section">
              <button
                className={`btn btn-sm JobCard-apply-btn ${
                  hasAppliedToJob(id) ? "btn-success" : "btn-primary"
                }`}
                onClick={handleApply}
                disabled={hasAppliedToJob(id)}
              >
                {hasAppliedToJob(id) ? "✓ Applied" : "Apply"}
              </button>
            </div>
          )}
        </div>
        <div className="JobCard-details">
          {salary && (
            <div className="JobCard-detail-item">
              <strong>Salary:</strong> {formatSalary(salary)}
            </div>
          )}
          {equity !== null && equity !== "0" && (
            <div className="JobCard-detail-item">
              <strong>Equity:</strong> {(parseFloat(equity) * 100).toFixed(1)}%
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/** Format salary with commas */
function formatSalary(salary) {
  const digitsRev = [];
  const salaryStr = salary.toString();

  for (let i = salaryStr.length - 1; i >= 0; i--) {
    digitsRev.push(salaryStr[i]);
    if (i > 0 && i % 3 === 0) digitsRev.push(",");
  }

  return `$${digitsRev.reverse().join("")}`;
}

export default JobCard;
