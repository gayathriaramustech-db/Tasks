
import BugCard from "./BugCard";
import "./BugList.css";

function BugList({ bugs }) {

    return (
        <div className="bug-list-container">

            <div className="bug-list-heading">
                <div>
                    <h2>All Issues</h2>
                    <p>Manage and track reported bugs</p>
                </div>

                <span className="issue-count">
                    {bugs.length} Issues
                </span>
            </div>

            {bugs.length > 0 ? (

                <div className="table-wrapper">
                    <table className="bug-table">

                        <thead>
                            <tr>
                                <th>BUG ID</th>
                                <th>BUG DETAILS</th>
                                <th>PROJECT</th>
                                <th>ASSIGNED TO</th>
                                <th>PRIORITY</th>
                                <th>STATUS</th>
                                <th>REPORTED DATE</th>
                            </tr>
                        </thead>

                        <tbody>
                            {bugs.map((bug) => (
                                <BugCard
                                    key={bug.id}
                                    {...bug}
                                />
                            ))}
                        </tbody>

                    </table>
                </div>

            ) : (

                <div className="no-bugs">
                    <h3>No matching bugs found</h3>
                    <p>Try changing your search or filters.</p>
                </div>

            )}

        </div>
    );
}

export default BugList;
