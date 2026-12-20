const express = require('express');
const cors = require('cors');
const hotels = require('./hotelsData');

const app = express();
const port = 5001;

app.use(cors());
app.use(express.json());

// Get hotels by location
app.get('/hotels', (req, res) => {
  const { location } = req.query;
  if (!location) return res.status(400).json({ error: 'Location required' });
  const matches = hotels.filter(h => h.location.toLowerCase().includes(location.toLowerCase()));
  res.json(matches);
});

// Get rooms for a hotel
app.get('/hotels/:hotelId/rooms', (req, res) => {
  const hotel = hotels.find(h => h.id === req.params.hotelId);
  if (!hotel) return res.status(404).json({ error: 'Hotel not found' });
  res.json(hotel.rooms);
});

// Make a booking
app.post('/booking', (req, res) => {
  const { hotelId, roomId, name, duration } = req.body;
  if (!hotelId || !roomId || !name || !duration) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  // In-memory success (no storage)
  res.json({ success: true, message: 'Booking confirmed!' });
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
