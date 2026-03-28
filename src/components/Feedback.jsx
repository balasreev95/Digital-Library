import React, { useState } from "react";
import "../App.css";

function Feedback() {
  const [data, setData] = useState({
    email: "",
    rating: "",
    message: ""
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!data.email || !data.rating || !data.message) {
      alert("Please fill all fields");
      return;
    }

    alert("Feedback submitted successfully!");
    setData({ email: "", rating: "", message: "" });
  };

  return (
    <div className="form-page">
      <div className="form-card">
        <h2>Feedback Form!</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Rating:</label>
            <select
              name="rating"
              value={data.rating}
              onChange={handleChange}
            >
              <option value="">Select Rating</option>
              <option value="Excellent">Excellent</option>
              <option value="Good">Good</option>
              <option value="Average">Average</option>
              <option value="Poor">Poor</option>
            </select>
          </div>

          <div className="form-group">
            <label>Comments:</label>
            <textarea
              name="message"
              value={data.message}
              onChange={handleChange}
            ></textarea>
          </div>

          <button type="submit">Submit Feedback</button>
        </form>
      </div>
    </div>
  );
}

export default Feedback;