import { useLocation } from "react-router-dom";
import { nanoid } from "nanoid";

const Confirmation = () => {
  const { state } = useLocation();
  const bookingId = nanoid();

  return (
    <div className="page">
      <div className="confirm-box">
        <h2>Seat Booked 🎉</h2>

        <p className="booking-id">Booking ID: {bookingId}</p>

        <p>
          <b>Name:</b> {state?.name}
        </p>
        <p>
          <b>Email:</b> {state?.email}
        </p>
        <p>
          <b>Mobile:</b> {state?.mobile}
        </p>
      </div>
    </div>
  );
};

export default Confirmation;
