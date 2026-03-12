import React from "react";

function SearchBar({ city, setCity, onSearch, onDetect }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() !== "") {
      onSearch(city);
    }
  };

  return (
    <div className="search-row">

      <form className="search" onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Введите город"
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />

        <button type="submit">OK</button>
      </form>

      <button type="button" className="detect-btn" onClick={onDetect}>
        Найти меня
      </button>

    </div>
  );
}

export default SearchBar;