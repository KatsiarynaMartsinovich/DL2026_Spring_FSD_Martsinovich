import React, { useState } from "react";

function SearchBar({ onSearch, onDetect }) {

  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(city);
  };

  return (
    <form className="search" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Введите город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button type="submit">
        Найти
      </button>

      <button
        type="button"
        onClick={onDetect}
      >
        Найти меня
      </button>

    </form>
  );
}

export default SearchBar;