import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { resources } from "../data";
import BookingForm from "./BookingForm";
import Loading from "./Loading";

function ResourceDetail() {
  const { id } = useParams();

  const [resource, setResource] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);

    const timer = setTimeout(() => {
      const foundResource = resources.find(
        (r) => r.id === Number(id)
      );

      setResource(foundResource);
      setLoading(false);
    }, 1000);

    return () => clearTimeout(timer);
  }, [id]);

  if (loading) return <Loading />;
  if (!resource) return <p>Resource Not Found</p>;

  return (
    <div>
      <h2>{resource.name}</h2>
      <p>Type: {resource.type}</p>
      <p>Status: {resource.available ? "Available" : "Not Available"}</p>

      {resource.available ? (
        <BookingForm resourceName={resource.name} />
      ) : (
        <p>This resource cannot be booked.</p>
      )}
    </div>
  );
}

export default ResourceDetail;
