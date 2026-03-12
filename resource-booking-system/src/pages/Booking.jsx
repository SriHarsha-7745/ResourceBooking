import { useParams } from "react-router-dom";
import BookingForm from "../components/BookingForm";

function Booking() {
  const { id } = useParams();

  return (
    <div className="booking">
      <h2>Book Resource #{id}</h2>
      <BookingForm />
    </div>
  );
}

export default Booking;