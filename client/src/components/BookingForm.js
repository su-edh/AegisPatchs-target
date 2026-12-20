import React from 'react';

function BookingForm({ room, name, setName, duration, setDuration, onSubmit }) {
  return (
    <form onSubmit={onSubmit} style={{ marginTop: 16 }}>
      <h3>Book {room.name}</h3>
      <label>
        Your Name:
        <input value={name} onChange={e => setName(e.target.value)} required />
      </label>
      <br />
      <label>
        Duration (nights):
        <input
          type="number"
          value={duration}
          min="1"
          onChange={e => setDuration(e.target.value)}
          required
        />
      </label>
      <br />
      <button type="submit">Book Now</button>
    </form>
  );
}

export default BookingForm;
