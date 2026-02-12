import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BookingForm = () => {
  const [form, setForm] = useState({
    name: "",
    email: "",
    mobile: "",
  });

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate("/success", { state: form });
  };

  return (
    <div className="page">
      <div className="form-container">
        <h2>Book Seat</h2>
        <form onSubmit={handleSubmit}>
          <input
            placeholder="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />

          <input
            placeholder="Email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
          />

          <input
            placeholder="Mobile"
            value={form.mobile}
            onChange={(e) => setForm({ ...form, mobile: e.target.value })}
          />

          <button type="submit">Submit</button>
        </form>
      </div>
    </div>
  );
};

export default BookingForm;
