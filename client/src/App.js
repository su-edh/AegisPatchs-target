import React, { useState } from 'react';
import HotelList from './components/HotelList';
import RoomList from './components/RoomList';
import BookingForm from './components/BookingForm';

const API = 'http://localhost:5001';

function App() {
  const [location, setLocation] = useState('');
  const [hotels, setHotels] = useState([]);
  const [selectedHotel, setSelectedHotel] = useState(null);
  const [rooms, setRooms] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [duration, setDuration] = useState(1);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');

  const searchHotels = async () => {
    setMessage('');
    setSelectedHotel(null);
    setSelectedRoom(null);
    setRooms([]);
    const res = await fetch(`${API}/hotels?location=${encodeURIComponent(location)}`);
    const data = await res.json();
    setHotels(data);
  };

  const selectHotel = async (hotel) => {
    setSelectedHotel(hotel);
    setSelectedRoom(null);
    setMessage('');
    const res = await fetch(`${API}/hotels/${hotel.id}/rooms`);
    const data = await res.json();
    setRooms(data);
  };

  const selectRoom = (room) => {
    setSelectedRoom(room);
    setMessage('');
  };

  const book = async (e) => {
    e.preventDefault();
    const res = await fetch(`${API}/booking`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        hotelId: selectedHotel.id,
        roomId: selectedRoom.id,
        name,
        duration: Number(duration),
      }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  return (
    <div style={{ maxWidth: 520, margin: '2rem auto', fontFamily: 'sans-serif' }}>
      <h2>Hotel Booking</h2>
      <div>
        <input
          type="text"
          placeholder="Enter location"
          value={location}
          onChange={e => setLocation(e.target.value)}
        />
        <button onClick={searchHotels}>Search Hotels</button>
      </div>
      <div>
        {hotels.length > 0 && <h3>Hotels:</h3>}
        <HotelList hotels={hotels} onSelect={selectHotel} />
      </div>
      {selectedHotel && (
        <div>
          <h3>Rooms at {selectedHotel.name}</h3>
          <RoomList rooms={rooms} onSelect={selectRoom} />
        </div>
      )}
      {selectedRoom && (
        <BookingForm
          room={selectedRoom}
          name={name}
          setName={setName}
          duration={duration}
          setDuration={setDuration}
          onSubmit={book}
        />
      )}
      {message && <div style={{marginTop:16, color: message.includes('confirm') ? 'green' : 'red'}}>{message}</div>}
    </div>
  );
}

export default App;
