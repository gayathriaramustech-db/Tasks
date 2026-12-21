
import "./StatusBadge.css";

function StatusBadge({ status }) {

    return (
        <span className={`status-badge ${status.toLowerCase().replace(" ", "-")}`}>
            <span className="status-dot"></span>
            {status}
        </span>
    );
}

export default StatusBadge;
