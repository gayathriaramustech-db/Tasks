
import "./DashboardSummary.css";

function DashboardSummary({ bugs }) {

    const totalBugs = bugs.length;

    const completedBugs = bugs.filter(
        (bug) => bug.status === "Completed"
    ).length;

    const pendingBugs = bugs.filter(
        (bug) => bug.status === "Pending"
    ).length;

    const inProgressBugs = bugs.filter(
        (bug) => bug.status === "In Progress"
    ).length;

    const summary = [
        {
            title: "Total Bugs",
            count: totalBugs,
            icon: "🐞",
            color: "purple"
        },
        {
            title: "Completed",
            count: completedBugs,
            icon: "✓",
            color: "green"
        },
        {
            title: "In Progress",
            count: inProgressBugs,
            icon: "↻",
            color: "blue"
        },
        {
            title: "Pending",
            count: pendingBugs,
            icon: "◷",
            color: "orange"
        }
    ];

    return (
        <div className="summary-grid">

            {summary.map((item) => (

                <div className="summary-card" key={item.title}>

                    <div className="summary-content">
                        <p>{item.title}</p>
                        <h2>{item.count}</h2>
                    </div>

                    <div className={`summary-icon ${item.color}`}>
                        {item.icon}
                    </div>

                </div>

            ))}

        </div>
    );
}

export default DashboardSummary;
