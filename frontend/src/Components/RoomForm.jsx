
import { useState } from "react";

function RoomForm({ initialData, onSave, onCancel }) {
  const [room, setRoom] = useState({
    roomNo: initialData?.roomNo || "",
    block: initialData?.block || "",
    capacity: initialData?.capacity || "",
    roomtype: initialData?.roomtype || "AC",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setRoom({
      ...room,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    onSave({
      ...room,
      capacity: Number(room.capacity),
    });
  };

  return (
    <form onSubmit={handleSubmit} className="room-form">
      <h2>{initialData ? "Update Room" : "Add Room"}</h2>

      <label>Room Number</label>
      <input
        name="roomNo"
        value={room.roomNo}
        onChange={handleChange}
        required
      />

      <label>Block</label>
      <input
        name="block"
        value={room.block}
        onChange={handleChange}
        required
      />

      <label>Capacity</label>
      <input
        name="capacity"
        type="number"
        min="1"
        value={room.capacity}
        onChange={handleChange}
        required
      />

      <label>Room Type</label>
      <select
        name="roomtype"
        value={room.roomtype}
        onChange={handleChange}
        required
      >
        <option value="AC">AC</option>
        <option value="Non-AC">Non-AC</option>
      </select>

      <button type="submit">
        {initialData ? "Update Room" : "Add Room"}
      </button>

      <button type="button" onClick={onCancel}>
        Cancel
      </button>
    </form>
  );
}

export default RoomForm;
