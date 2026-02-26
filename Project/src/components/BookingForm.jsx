import { useState, useContext } from "react";
import { BookingContext } from "../context/BookingContext";

function BookingForm({ resource }) {
  const { bookResource } = useContext(BookingContext);
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      bookResource(resource.id);
      setLoading(false);
      alert("Booking Confirmed!");
    }, 1500);
  };

  if (!resource.available) {
    return <p className="error">This resource is currently unavailable.</p>;
  }

  return (
    <form className="form" onSubmit={handleSubmit}>
      <label>Your Name</label>
      <input
        type="text"
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button className="btn">
        {loading ? "Processing..." : "Confirm Booking"}
      </button>
    </form>
  );
}

export default BookingForm;