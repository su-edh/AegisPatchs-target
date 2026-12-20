import React from 'react';

function RoomList({ rooms, onSelect }) {
  return (
    <ul>
      {rooms.map(room => (
        <li key={room.id}>
          <button onClick={() => onSelect(room)}>
            {room.name} - ${room.price}/night
          </button>
        </li>
      ))}
    </ul>
  );
}

export default RoomList;
