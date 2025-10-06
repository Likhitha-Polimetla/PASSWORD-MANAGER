import React, { useState } from "react";
import PasswordItem from "./components/PasswordItem";
import "./App.css";

function App() {
  const [website, setWebsite] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [passwordList, setPasswordList] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");

  const handleWebsiteChange = (event) => setWebsite(event.target.value);
  const handleUsernameChange = (event) => setUsername(event.target.value);
  const handlePasswordChange = (event) => setPassword(event.target.value);
  const handleSearchChange = (event) => setSearchTerm(event.target.value);

  const handlePassword = (event) => {
    event.preventDefault();
    if (website && username && password) {
      const newPassword = {
        id: Date.now(),
        website,
        username,
        password,
      };
      setPasswordList([...passwordList, newPassword]);
      setWebsite("");
      setUsername("");
      setPassword("");
    } else {
      alert("Please fill all fields");
    }
  };

  const handleDelete = (id) => {
    const updatedList = passwordList.filter((item) => item.id !== id);
    setPasswordList(updatedList);
  }; 
  const filteredPasswords = passwordList.filter((item) => 
    item.website.toLowerCase().includes(searchTerm.toLowerCase())
);
  return (
    <div className="app-container">
      <h1 className="app-title">Password Manager</h1>

      <form className="password-form" onSubmit={handlePassword}>
        <input
          type="text"
          value={website}
          onChange={handleWebsiteChange}
          placeholder="Website"
          className="input-field"
        />
        <input
          type="text"
          value={username}
          onChange={handleUsernameChange}
          placeholder="Username"
          className="input-field"
        />
        <input
          type="password"
          value={password}
          onChange={handlePasswordChange}
          placeholder="Password"
          className="input-field"
        />
        <button type="submit" className="add-btn">
          Add
        </button>
      </form>

        <input
        type="text"
        value={searchTerm}
        onChange={handleSearchChange}
        placeholder="Search by website..."
        className="input-field search-input"
        style={{ marginTop: "15px", marginBottom: "15px" }}
      />

      <h2 className="saved-title">Saved Passwords</h2>
      {filteredPasswords.length === 0 ? (
        <p className="no-passwords">No Passwords found</p>
      ) : (
        <ul className="password-list">
          {filteredPasswords.map((item) => (
            <PasswordItem
              key={item.id}
              item={item}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}
    </div>
  );
}

export default App;

