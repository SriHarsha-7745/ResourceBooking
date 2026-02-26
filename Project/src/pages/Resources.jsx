import { useState } from "react";
import ResourceCard from "../components/ResourceCard";

const initialResources = [
  { id: 1, name: "Conference Room", available: true },
  { id: 2, name: "Projector", available: true },
  { id: 3, name: "Laptop", available: false },
];

function Resources() {
  const [resources, setResources] = useState(initialResources);
  const [loading, setLoading] = useState(false);

  const handleBooking = (id) => {
    setLoading(true);

    setTimeout(() => {
      setResources((prev) =>
        prev.map((res) =>
          res.id === id ? { ...res, available: false } : res
        )
      );
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="page">
      <h2>Available Resources</h2>

      {loading && <p className="loading">Processing Booking...</p>}

      <div className="resource-grid">
        {resources.map((res) => (
          <ResourceCard
            key={res.id}
            resource={res}
            onBook={handleBooking}
          />
        ))}
      </div>
    </div>
  );
}

export default Resources;