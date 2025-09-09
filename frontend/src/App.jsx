import { useEffect, useState } from "react";
import axios from "axios";

const API = "http://localhost:5000/api"; // Flask API

function App() {
  const [items, setItems] = useState([]);
  const [users, setUsers] = useState([]);

  const [itemName, setItemName] = useState("");
  const [itemDesc, setItemDesc] = useState("");

  const [userName, setUserName] = useState("");

  // fetch data
  useEffect(() => {
    axios.get(`${API}/items`).then((res) => setItems(res.data));
    axios.get(`${API}/users`).then((res) => setUsers(res.data));
  }, []);

  // add item
  const addItem = async (e) => {
    e.preventDefault();
    if (!itemName) return;
    const res = await axios.post(`${API}/items`, {
      name: itemName,
      description: itemDesc,
    });
    setItems([...items, res.data]);
    setItemName("");
    setItemDesc("");
  };

  // add user
  const addUser = async (e) => {
    e.preventDefault();
    if (!userName) return;
    const res = await axios.post(`${API}/users`, {
      name: userName,
    });
    setUsers([...users, res.data]);
    setUserName("");
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Header */}
        <h1 className="text-3xl font-bold text-center text-blue-600">
          🚀 Flask + React App
        </h1>

        {/* Items Section */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">📦 Items</h2>

          <ul className="space-y-2 mb-4">
            {items.map((item) => (
              <li
                key={item.id}
                className="p-3 border rounded-lg flex justify-between"
              >
                <span>
                  <strong>{item.name}</strong> – {item.description}
                </span>
              </li>
            ))}
          </ul>

          <form onSubmit={addItem} className="space-y-2">
            <input
              type="text"
              placeholder="Item name"
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              className="border p-2 w-full rounded"
            />
            <textarea
              placeholder="Item description"
              value={itemDesc}
              onChange={(e) => setItemDesc(e.target.value)}
              className="border p-2 w-full rounded"
            ></textarea>
            <button
              type="submit"
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            >
              ➕ Add Item
            </button>
          </form>
        </div>

        {/* Users Section */}
        <div className="bg-white shadow-md rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">👤 Users</h2>

          <ul className="space-y-2 mb-4">
            {users.map((u) => (
              <li
                key={u.id}
                className="p-3 border rounded-lg flex justify-between"
              >
                <span>{u.name}</span>
              </li>
            ))}
          </ul>

          <form onSubmit={addUser} className="space-y-2">
            <input
              type="text"
              placeholder="User name"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              className="border p-2 w-full rounded"
            />
            <button
              type="submit"
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              ➕ Add User
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

export default App;
