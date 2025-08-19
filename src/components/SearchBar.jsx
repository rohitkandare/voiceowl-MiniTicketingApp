import React from 'react'

function SearchBar({ query, onChange }) {
  return (
    <div className="search-bar">
      <input
        type="text"
        placeholder="Search tickets..."
        value={query}
        onChange={(e) => onChange(e.target.value)}
      />
    </div>
  )
}

export default SearchBar


