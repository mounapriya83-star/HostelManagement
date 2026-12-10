import { useEffect, useState } from "react";
import api from "../api";
import RoomForm from "../Components/RoomForm.jsx";

function Rooms({ role }) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editingRoom, setEditingRoom] = useState(null);
  const [showForm, setShowForm] = useState(false);

  const isWarden = String(role || "").toUpperCase().includes("WARDEN");

  const loadRooms = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/rooms");
      setRooms(Array.isArray(response.data) ? response.data : []);
    } catch (err) {
      setError(
        err.response?.status === 401
          ? "Please log in again to view rooms."
          : "Unable to load rooms. Check whether the backend is running."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRooms();
  }, []);

  const saveRoom = async (room) => {
    try {
      setError("");

      if (editingRoom) {
        await api.put(`/rooms/${editingRoom.id}`, room);
      } else {
        await api.post("/rooms", room);
      }

      setShowForm(false);
      setEditingRoom(null);
      await loadRooms();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not save room. Check your backend API and permissions."
      );
    }
  };

  const deleteRoom = async (id) => {
    if (!window.confirm("Are you sure you want to delete this room?")) {
      return;
    }

    try {
      setError("");
      await api.delete(`/rooms/${id}`);
      await loadRooms();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          "Could not delete room. Check your backend permissions."
      );
    }
  };

  return (
    <div className="rooms-page">
      <div className="rooms-header">
        <div>
          <h1>Hostel Room Management</h1>
          <p>View and manage hostel rooms</p>
        </div>

        {isWarden && (
          <button
            onClick={() => {
              setEditingRoom(null);
              setShowForm(true);
            }}
          >
            + Add Room
          </button>
        )}
      </div>

      {error && <p className="error-message">{error}</p>}

      {showForm && isWarden && (
        <RoomForm
          initialData={editingRoom}
          onSave={saveRoom}
          onCancel={() => {
            setShowForm(false);
            setEditingRoom(null);
          }}
        />
      )}

      {loading ? (
        <p>Loading rooms...</p>
      ) : rooms.length === 0 ? (
        <p>No rooms found.</p>
      ) : (
        <div className="rooms-grid">
          {rooms.map((room) => (
            <div className="room-card" key={room.id}>
              <h2>Room {room.roomNo}</h2>
              <p>
                <strong>Block:</strong> {room.block}
              </p>
              <p>
                <strong>Capacity:</strong> {room.capacity}
              </p>
              <p>
                <strong>Room Type:</strong> {room.roomtype}
              </p>

              {isWarden && (
                <div className="room-actions">
                  <button
                    onClick={() => {
                      setEditingRoom(room);
                      setShowForm(true);
                    }}
                  >
                    Edit
                  </button>

                  <button
                    className="delete-button"
                    onClick={() => deleteRoom(room.id)}
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Rooms;
