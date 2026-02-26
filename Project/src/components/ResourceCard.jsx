function ResourceCard({ resource, onBook }) {
  return (
    <div className="card">
      <h3>{resource.name}</h3>

      <p>
        Status:{" "}
        <span
          className={
            resource.available ? "available" : "unavailable"
          }
        >
          {resource.available ? "Available" : "Booked"}
        </span>
      </p>

      {resource.available && (
        <button onClick={() => onBook(resource.id)}>
          Book Now
        </button>
      )}
    </div>
  );
}

export default ResourceCard;