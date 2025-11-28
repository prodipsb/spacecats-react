import { useState, useEffect } from "react";
import "./styles.css";

export default function App() {
  const [users, setUsers] = useState();
  const [search, setSearch] = useState();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState();
  const [currectPage, setCurrectPage] = useState(1);
  const userPerPage = 4;

  const loadUsers = async (page = 1) => {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!res.ok) throw new Error("Failed to fetch users");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [search]);

  const filtered = search
    ? users?.filter(
        (u) =>
          u?.name?.toLowerCase()?.includes(search?.toLowerCase()) ||
          u?.username?.toLowerCase()?.includes(search?.toLowerCase()) ||
          u?.email?.toLowerCase()?.includes(search?.toLowerCase())
      )
    : users;

  // pagination implement
  const indexOfLastUser = currectPage * userPerPage;
  const indexOfFirstuser = indexOfLastUser - userPerPage;
  const currentusers = filtered?.slice(indexOfFirstuser, indexOfLastUser);
  const totalPages = Math.ceil(filtered?.length / userPerPage);

  return (
    <div className="AppContainer">
      <div style={{ padding: 20, fontFamily: "Arial" }}>
        <h1>User Directory</h1>
        <input
          type="text"
          placeholder="Search by name or email..."
          onChange={(e) => setSearch(e.target.value)}
          className="search-input"
        />

        {loading && <p>Loading users...</p>}
        {error && <p style={{ color: "red" }}>Error: {error}</p>}

        <ul>
          {currentusers?.map((u) => (
            <li
              key={u.id}
              className="user-card"
              style={{
                padding: 8,
                border: "1px solid #ccc",
                marginBottom: 6,
                borderRadius: 4,
              }}
            >
              <h3>{u.name}</h3>
              <p>
                <strong>Username:</strong> {u.username}
              </p>
              <p>
                <strong>Email:</strong> {u.email}
              </p>
              <p>
                <strong>Phone:</strong> {u.phone}
              </p>
              <p>
                <strong>Website:</strong> {u.website}
              </p>
            </li>
          ))}
        </ul>

        <div className="pagination">
          <button
            onClick={() => setCurrectPage((prev) => Math.max(prev - 1, 1))}
            disabled={currectPage === 1}
          >
            Prev
          </button>
          {Array.from({ length: totalPages }, (_, i) => (
            <button
              key={i + 1}
              onClick={() => setCurrectPage(i + 1)}
              className={currectPage === i + 1 ? "active" : ""}
            >
              {i + 1}
            </button>
          ))}

          <button
            onClick={() =>
              setCurrectPage((prev) => Math.min(prev + 1, totalPages))
            }
            disabled={currectPage === totalPages}
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}
