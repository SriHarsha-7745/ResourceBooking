import { useState } from "react";

function BookingForm({ resourceName }) {
  const [formData, setFormData] = useState({
    userName: "",
    date: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    alert(
      `Booking Confirmed!\n${formData.userName} booked ${resourceName} on ${formData.date}`
    );

    setFormData({
      userName: "",
      date: ""
    });
  }

  return (
    <form onSubmit={handleSubmit}>
      <h3>Book This Resource</h3>

      <div>
        <label>Name</label>
        <input
          type="text"
          name="userName"
          value={formData.userName}
          onChange={handleChange}
          required
        />
      </div>

      <div>
        <label>Date</label>
        <input
          type="date"
          name="date"
          value={formData.date}
          onChange={handleChange}
          required
        />
      </div>

      <button type="submit">Confirm Booking</button>
    </form>
  );
}

export default BookingForm;
