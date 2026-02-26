import { Link } from "react-router-dom";

function ResourceCard({ resource }) {
  return (
    <div className="card">
      <h3>{resource.name}</h3>
      <p>Type: {resource.type}</p>

      <p className={resource.available ? "available" : "not-available"}>
        {resource.available ? "Available" : "Not Available"}
      </p>

      <Link to={`/resources/${resource.id}`}>
        <button>View Details</button>
      </Link>
    </div>
  );
}

export default ResourceCard;
