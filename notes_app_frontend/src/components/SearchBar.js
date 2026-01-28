import React from "react";

/**
 * PUBLIC_INTERFACE
 * Search bar for filtering notes.
 */
export default function SearchBar({ value, onChange }) {
  return (
    <div className="searchBar" role="search">
      <label className="srOnly" htmlFor="noteSearch">
        Search notes
      </label>
      <input
        id="noteSearch"
        className="input inputSearch"
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search notes (title or text)…"
        autoComplete="off"
      />
      {value ? (
        <button
          className="btn btnGhost btnSmall"
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          title="Clear search"
        >
          Clear
        </button>
      ) : null}
    </div>
  );
}
