import "../styles/Reservation.css";
import { useState } from "react";

function Reservation() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    date: "",
    time: "",
    guests: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async () => {
    try {
      await fetch(
        "https://script.google.com/macros/s/AKfycbw5UVxWsMSX-BPtOWRMulTGho4Dy--pYaL4fBXdoUJjExqIoD0nqGEj1Mdf44vuZDQH/exec",
        {
          method: "POST",
          body: JSON.stringify(formData),
        }
      );

      alert("Reservation Submitted!");

      setFormData({
        name: "",
        email: "",
        date: "",
        time: "",
        guests: "",
      });
    } catch (error) {
      alert("Something went wrong");
      console.error(error);
    }
  };

  return (
    <section className="reservation" id="contact">
      <h4>BOOK A TABLE</h4>

      <h2>Reserve Your Experience</h2>

      <div className="form-container">
        <div className="form-row">
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
          />

          <input
            type="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
          />
        </div>

        <div className="form-row">
          <input
            type="number"
            name="guests"
            placeholder="Guests"
            value={formData.guests}
            onChange={handleChange}
          />
        </div>

        <button
          className="book-btn"
          onClick={handleSubmit}
        >
          Book Table
        </button>
      </div>
    </section>
  );
}

export default Reservation;