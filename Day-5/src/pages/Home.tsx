import React, { useState } from "react";
import TypeHandler from "../components/TypeHandler";
import ProfileCard from "../components/ProfileCard";

const Home: React.FC = () => {
  const [input, setInput] = useState<string | number>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    const parsed = Number(value);

    if (!isNaN(parsed) && value.trim() !== "") {
      setInput(parsed); // number
    } else {
      setInput(value); // string
    }
  };

  return (
    <div className="container mt-4">
      <h1 className="text-center text-primary">Type Narrowing & Intersection Demo</h1>

      <div className="mb-3">
        <label className="form-label">Enter a string or number:</label>
        <input
          type="text"
          className="form-control"
          value={input}
          onChange={handleChange}
        />
      </div>

      {/* Union + Type Narrowing */}
      <TypeHandler value={input} />

      <hr />

      {/* Intersection Type Example */}
      <ProfileCard
        user={{
          name: "Alice",
          age: 25,
          email: "alice@example.com",
        }}
      />
    </div>
  );
};

export default Home;
