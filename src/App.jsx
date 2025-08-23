import { useEffect, useState } from "react";
import axios from "axios";

function App() {
  const [notifications, setNotifications] = useState([]);
  const [newContent, setNewContent] = useState(""); // input box
  const userId = "testuser"; // fixed for now

  // ✅ Backend URL (no extra /api here)
  const API_BASE = "https://insyd-notify-backend.onrender.com";

  // Fetch notifications (moved to its own function)
  const fetchNotifications = async () => {
    try {
      const res = await axios.get(`${API_BASE}/api/notifications/${userId}`);
      setNotifications(res.data);
    } catch (err) {
      console.error("Error fetching notifications:", err);
    }
  };

  // Load notifications on mount
  useEffect(() => {
    fetchNotifications();
  }, []);

  // Add new notification
  const addNotification = async () => {
    if (!newContent.trim()) return;
    try {
      await axios.post(`${API_BASE}/api/notifications`, {
        userId,
        type: "custom",
        content: newContent,
      });
      await fetchNotifications(); // refresh after adding
      setNewContent(""); // clear input
    } catch (err) {
      console.error("Error adding notification:", err);
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Notifications</h1>

      {/* Input Form */}
      <div className="flex mb-4">
        <input
          type="text"
          className="border p-2 flex-1 rounded-l-lg"
          placeholder="Write a notification..."
          value={newContent}
          onChange={(e) => setNewContent(e.target.value)}
        />
        <button
          onClick={addNotification}
          className="bg-blue-500 text-white px-4 rounded-r-lg hover:bg-blue-600"
        >
          Add
        </button>
      </div>

      {/* Notifications List */}
      <ul className="space-y-2">
        {notifications.length === 0 ? (
          <li className="text-gray-500">No notifications</li>
        ) : (
          notifications.map((n) => (
            <li
              key={n.id}
              className="p-3 bg-gray-100 rounded-lg shadow flex justify-between"
            >
              <span>{n.content}</span>
              <span className="text-xs text-gray-400">
                {new Date(n.timestamp).toLocaleString()}
              </span>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;

