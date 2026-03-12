import { useState } from "react";

function BookingForm() {
  const [name, setName] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus("Checking availability...");

    setTimeout(() => {
      setStatus("Booking Confirmed!");
    }, 2000);
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Your Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />

      <button type="submit">Book Resource</button>

      {status && <p className="status">{status}</p>}
    </form>
  );
}

export default BookingForm;