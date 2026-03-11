import React from "react";

function SearchBar({ city, setCity, onSearch, onDetect }) {

  const handleSubmit = (e) => {
    e.preventDefault();

    if (city.trim() !== "") {
      onSearch(city);
    }
  };

  const handleBlur = () => {
    if (city.trim() !== "") {
      onSearch(city);
    }
  };

  return (
    <form className="search" onSubmit={handleSubmit}>

      <input
        type="text"
        placeholder="Введите город"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        onBlur={handleBlur}
      />

      <button type="button" onClick={onDetect}>
        Найти меня
      </button>

    </form>
  );
}

export default SearchBar;