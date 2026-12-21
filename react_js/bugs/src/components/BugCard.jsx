
import PriorityBadge from "./PriorityBadge";
import StatusBadge from "./StatusBadge";
import "./BugCard.css";

function BugCard({
    id,
    title,
    project,
    description,
    developer,
    priority,
    status,
    date
}) {

    return (
        <tr>
            <td className="bug-id">{id}</td>

            <td>
                <div className="bug-title">{title}</div>
                <div className="bug-description">{description}</div>
            </td>

            <td>{project}</td>

            <td>
                <div className="developer-info">
                    <div className="developer-avatar">
                        {developer.charAt(0)}
                    </div>
                    {developer}
                </div>
            </td>

            <td>
                <PriorityBadge priority={priority} />
            </td>

            <td>
                <StatusBadge status={status} />
            </td>

            <td>{date}</td>
        </tr>
    );
}

export default BugCard;
