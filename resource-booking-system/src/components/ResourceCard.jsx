import { useNavigate } from "react-router-dom";

function ResourceCard({ resource }) {
  const navigate = useNavigate();

  return (
    <div className="card">
      <h3>{resource.name}</h3>

      {resource.available ? (
        <p className="available">Available</p>
      ) : (
        <p className="notAvailable">Not Available</p>
      )}

      <button
        disabled={!resource.available}
        onClick={() => navigate(`/booking/${resource.id}`)}
      >
        Book
      </button>
    </div>
  );
}

export default ResourceCard;