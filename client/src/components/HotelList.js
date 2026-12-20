import React from 'react';

function HotelList({ hotels, onSelect }) {
  return (
    <ul>
      {hotels.map((hotel) => (
        <li key={hotel.id}>
          <button onClick={() => onSelect(hotel)}>
            {hotel.name} ({hotel.location})
          </button>
        </li>
      ))}
    </ul>
  );
}

export default HotelList;
